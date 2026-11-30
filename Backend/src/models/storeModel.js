const db = require("../config/db");

// Create a new store
const createStore = async (name, email, address, ownerId) => {
  const [result] = await db.query(
    "INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)",
    [name, email, address, ownerId]
  );
  return result.insertId;
};

const findStoreById = async (id) => {
  const [rows] = await db.query("SELECT * FROM stores WHERE id = ?", [id]);
  return rows[0];
};

const findStoreByEmail = async (email) => {
  const [rows] = await db.query("SELECT * FROM stores WHERE email = ?", [email]);
  return rows[0];
};

// Find the store that belongs to an owner
const findStoreByOwnerId = async (ownerId) => {
  const [rows] = await db.query("SELECT * FROM stores WHERE owner_id = ?", [ownerId]);
  return rows[0];
};

// Admin: all stores with average rating, filters and sorting
const getAllStoresForAdmin = async (filters, sortBy, order) => {
  let sql = `
    SELECT s.id, s.name, s.email, s.address,
           u.name AS owner_name,
           ROUND(AVG(r.rating), 1) AS rating
    FROM stores s
    LEFT JOIN users u   ON u.id = s.owner_id
    LEFT JOIN ratings r ON r.store_id = s.id
    WHERE 1=1`;
  const values = [];

  if (filters.name) {
    sql += " AND s.name LIKE ?";
    values.push(`%${filters.name}%`);
  }
  if (filters.email) {
    sql += " AND s.email LIKE ?";
    values.push(`%${filters.email}%`);
  }
  if (filters.address) {
    sql += " AND s.address LIKE ?";
    values.push(`%${filters.address}%`);
  }

  sql += " GROUP BY s.id, u.name";

  // Map frontend names to real SQL columns
  const sortColumns = {
    name: "s.name",
    email: "s.email",
    address: "s.address",
    rating: "rating",
  };
  const sortColumn = sortColumns[sortBy] || "s.name";
  const sortOrder = order === "desc" ? "DESC" : "ASC";
  sql += ` ORDER BY ${sortColumn} ${sortOrder}`;

  const [rows] = await db.query(sql, values);
  return rows;
};

// Normal user: all stores with overall rating + this user's own rating
const getAllStoresForUser = async (userId, filters, sortBy, order) => {
  let sql = `
    SELECT s.id, s.name, s.address,
           ROUND(AVG(r.rating), 1) AS overall_rating,
           ur.rating AS my_rating
    FROM stores s
    LEFT JOIN ratings r  ON r.store_id = s.id
    LEFT JOIN ratings ur ON ur.store_id = s.id AND ur.user_id = ?
    WHERE 1=1`;
  const values = [userId];

  if (filters.name) {
    sql += " AND s.name LIKE ?";
    values.push(`%${filters.name}%`);
  }
  if (filters.address) {
    sql += " AND s.address LIKE ?";
    values.push(`%${filters.address}%`);
  }

  sql += " GROUP BY s.id, ur.rating";

  const sortColumns = {
    name: "s.name",
    address: "s.address",
    rating: "overall_rating",
  };
  const sortColumn = sortColumns[sortBy] || "s.name";
  const sortOrder = order === "desc" ? "DESC" : "ASC";
  sql += ` ORDER BY ${sortColumn} ${sortOrder}`;

  const [rows] = await db.query(sql, values);
  return rows;
};

// Count all stores (admin dashboard)
const countStores = async () => {
  const [rows] = await db.query("SELECT COUNT(*) AS total FROM stores");
  return rows[0].total;
};

module.exports = {
  createStore,
  findStoreById,
  findStoreByEmail,
  findStoreByOwnerId,
  getAllStoresForAdmin,
  getAllStoresForUser,
  countStores,
};