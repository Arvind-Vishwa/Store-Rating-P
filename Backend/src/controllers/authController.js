const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");
const {
  findUserByEmail,
  findUserById,
  findUserWithPassword,
  createUser,
  updateUserPassword,
} = require("../models/userModel");
const {
  validateName,
  validateEmail,
  validateAddress,
  validatePassword,
  collectErrors,
} = require("../utils/validate");

// POST /api/auth/signup  (normal users only)
const signup = async (req, res) => {
  try {
    const { name, email, address, password } = req.body;

    // 1. Validate all fields
    const errors = collectErrors({
      name: validateName(name),
      email: validateEmail(email),
      address: validateAddress(address),
      password: validatePassword(password),
    });
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({ message: "Validation failed", errors });
    }

    // 2. Check email is not already used
    const cleanEmail = email.trim().toLowerCase();
    const existingUser = await findUserByEmail(cleanEmail);
    if (existingUser) {
      return res.status(409).json({ message: "Email is already registered" });
    }

    // 3. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Save user with role USER
    const userId = await createUser(
      name.trim(),
      cleanEmail,
      hashedPassword,
      address.trim(),
      "USER"
    );

    // 5. Send back token + user (so they are logged in right away)
    const user = await findUserById(userId);
    const token = generateToken(user);

    res.status(201).json({ message: "Signup successful", token, user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/auth/login  (all roles)
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // 1. Find user by email
    const user = await findUserByEmail(email.trim().toLowerCase());
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 2. Compare password with saved hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // 3. Create token
    const token = generateToken(user);

    // 4. Remove password before sending user
    delete user.password;

    res.json({ message: "Login successful", token, user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/auth/me  (logged in)
const getMe = async (req, res) => {
  // req.user was set by verifyToken middleware
  res.json({ user: req.user });
};

// PUT /api/auth/password  (logged in)
const updatePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword) {
      return res.status(400).json({ message: "Current password is required" });
    }

    // 1. Validate new password with the same rules
    const passwordError = validatePassword(newPassword);
    if (passwordError) {
      return res.status(400).json({
        message: "Validation failed",
        errors: { newPassword: passwordError },
      });
    }

    // 2. Check current password is correct
    const user = await findUserWithPassword(req.user.id);
    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Current password is incorrect" });
    }

    // 3. Save new hashed password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await updateUserPassword(req.user.id, hashedPassword);

    res.json({ message: "Password updated successfully" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { signup, login, getMe, updatePassword };