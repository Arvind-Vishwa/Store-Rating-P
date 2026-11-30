const db = require("../config/db");

// Find a user by email (includes password - used for login)
const findUserByEmail = async (email) => {
  const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

// Find a user by id (without password - safe to send to frontend)
const findUserById = async (id) => {
  const [rows] = await db.query(
    "SELECT id, name, email, address, role FROM users WHERE id = ?",
    [id]
  );
  return rows[0];
};

// Find a user by id (with password - used for password update)
const findUserWithPassword = async (id) => {
  const [rows] = await db.query("SELECT * FROM users WHERE id = ?", [id]);
  return rows[0];
};

// Create a new user and return the new id
const createUser = async (name, email, password, address, role) => {
  const [result] = await db.query(
    "INSERT INTO users (name, email, password, address, role) VALUES (?, ?, ?, ?, ?)",
    [name, email, password, address, role]
  );
  return result.insertId;
};

// Update password
const updateUserPassword = async (id, hashedPassword) => {
  await db.query("UPDATE users SET password = ? WHERE id = ?", [hashedPassword, id]);
};

// Get all users with filters and sorting (admin)
const getAllUsers = async (filters, sortBy, order) => {
  let sql = "SELECT id, name, email, address, role FROM users WHERE 1=1";
  const values = [];

  if (filters.name) {
    sql += " AND name LIKE ?";
    values.push(`%${filters.name}%`);
  }
  if (filters.email) {
    sql += " AND email LIKE ?";
    values.push(`%${filters.email}%`);
  }
  if (filters.address) {
    sql += " AND address LIKE ?";
    values.push(`%${filters.address}%`);
  }
  if (filters.role) {
    sql += " AND role = ?";
    values.push(filters.role);
  }

  // Only allow sorting by these columns (safety)
  const allowedSort = ["name", "email", "address", "role"];
  const sortColumn = allowedSort.includes(sortBy) ? sortBy : "name";
  const sortOrder = order === "desc" ? "DESC" : "ASC";
  sql += ` ORDER BY ${sortColumn} ${sortOrder}`;

  const [rows] = await db.query(sql, values);
  return rows;
};

// Get one user's details. If user is a store owner, also get store rating.
const getUserDetails = async (id) => {
  const [rows] = await db.query(
    `SELECT u.id, u.name, u.email, u.address, u.role,
            s.name AS store_name,
            ROUND(AVG(r.rating), 1) AS rating
     FROM users u
     LEFT JOIN stores s  ON s.owner_id = u.id
     LEFT JOIN ratings r ON r.store_id = s.id
     WHERE u.id = ?
     GROUP BY u.id, s.id`,
    [id]
  );
  return rows[0];
};

// Count all users (admin dashboard)
const countUsers = async () => {
  const [rows] = await db.query("SELECT COUNT(*) AS total FROM users");
  return rows[0].total;
};

module.exports = {
  findUserByEmail,
  findUserById,
  findUserWithPassword,
  createUser,
  updateUserPassword,
  getAllUsers,
  getUserDetails,
  countUsers,
};