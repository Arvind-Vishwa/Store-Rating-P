const bcrypt = require("bcryptjs");
const {
  findUserByEmail,
  findUserById,
  createUser,
  getAllUsers,
  getUserDetails,
  countUsers,
} = require("../models/userModel");
const {
  createStore,
  findStoreByEmail,
  findStoreByOwnerId,
  getAllStoresForAdmin,
  countStores,
} = require("../models/storeModel");
const { countRatings } = require("../models/ratingModel");
const {
  validateName,
  validateEmail,
  validateAddress,
  validatePassword,
  validateRole,
  collectErrors,
} = require("../utils/validate");

// GET /api/admin/dashboard
const getDashboard = async (req, res) => {
  try {
    const totalUsers = await countUsers();
    const totalStores = await countStores();
    const totalRatings = await countRatings();

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/admin/users  (add USER, ADMIN or OWNER)
const addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;

    const errors = collectErrors({
      name: validateName(name),
      email: validateEmail(email),
      address: validateAddress(address),
      password: validatePassword(password),
      role: validateRole(role),
    });
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validation failed", errors });
    }

    const cleanEmail = email.trim().toLowerCase();
    const existingUser = await findUserByEmail(cleanEmail);
    if (existingUser) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = await createUser(
      name.trim(),
      cleanEmail,
      hashedPassword,
      address.trim(),
      role
    );

    const user = await findUserById(userId);
    res.status(201).json({ message: "User added successfully", user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/admin/users?name=&email=&address=&role=&sortBy=&order=
const getUsers = async (req, res) => {
  try {
    const { name, email, address, role, sortBy, order } = req.query;

    const users = await getAllUsers({ name, email, address, role }, sortBy, order);
    res.json({ users });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/admin/users/:id
const getUserById = async (req, res) => {
  try {
    const user = await getUserDetails(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Rating is only shown for store owners
    if (user.role !== "OWNER") {
      delete user.store_name;
      delete user.rating;
    }

    res.json({ user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/admin/stores
const addStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    const errors = collectErrors({
      name: validateName(name),
      email: validateEmail(email),
      address: validateAddress(address),
    });
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validation failed", errors });
    }

    const cleanEmail = email.trim().toLowerCase();
    const existingStore = await findStoreByEmail(cleanEmail);
    if (existingStore) {
      return res.status(409).json({ message: "Store email is already registered" });
    }

    // Owner is optional, but if given it must be a valid OWNER without a store
    if (ownerId) {
      const owner = await findUserById(ownerId);
      if (!owner) {
        return res.status(404).json({ message: "Owner not found" });
      }
      if (owner.role !== "OWNER") {
        return res.status(400).json({ message: "Selected user is not a store owner" });
      }
      const ownerStore = await findStoreByOwnerId(ownerId);
      if (ownerStore) {
        return res.status(409).json({ message: "This owner already has a store" });
      }
    }

    const storeId = await createStore(
      name.trim(),
      cleanEmail,
      address.trim(),
      ownerId || null
    );

    res.status(201).json({ message: "Store added successfully", storeId });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/admin/stores?name=&email=&address=&sortBy=&order=
const getStores = async (req, res) => {
  try {
    const { name, email, address, sortBy, order } = req.query;

    const stores = await getAllStoresForAdmin({ name, email, address }, sortBy, order);
    res.json({ stores });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getDashboard,
  addUser,
  getUsers,
  getUserById,
  addStore,
  getStores,
};