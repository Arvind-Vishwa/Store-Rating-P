const db = require("../config/db");

// Check if a user already rated a store
const findRating = async (userId, storeId) => {
  const [rows] = await db.query(
    "SELECT * FROM ratings WHERE user_id = ? AND store_id = ?",
    [userId, storeId]
  );
  return rows[0];
};

// Submit a new rating
const addRating = async (userId, storeId, rating) => {
  await db.query(
    "INSERT INTO ratings (user_id, store_id, rating) VALUES (?, ?, ?)",
    [userId, storeId, rating]
  );
};

// Modify an existing rating
const updateRating = async (userId, storeId, rating) => {
  await db.query(
    "UPDATE ratings SET rating = ? WHERE user_id = ? AND store_id = ?",
    [rating, userId, storeId]
  );
};

// Average rating of one store (store owner dashboard)
const getStoreAverage = async (storeId) => {
  const [rows] = await db.query(
    `SELECT ROUND(AVG(rating), 1) AS average_rating,
            COUNT(*) AS total_ratings
     FROM ratings
     WHERE store_id = ?`,
    [storeId]
  );
  return rows[0];
};

// Users who rated a store (store owner dashboard)
const getRatersByStore = async (storeId, sortBy, order) => {
  const sortColumns = {
    name: "u.name",
    email: "u.email",
    rating: "r.rating",
    date: "r.updated_at",
  };
  const sortColumn = sortColumns[sortBy] || "r.updated_at";
  const sortOrder = order === "asc" ? "ASC" : "DESC";

  const [rows] = await db.query(
    `SELECT u.id, u.name, u.email, r.rating, r.updated_at
     FROM ratings r
     JOIN users u ON u.id = r.user_id
     WHERE r.store_id = ?
     ORDER BY ${sortColumn} ${sortOrder}`,
    [storeId]
  );
  return rows;
};

// Count all ratings (admin dashboard)
const countRatings = async () => {
  const [rows] = await db.query("SELECT COUNT(*) AS total FROM ratings");
  return rows[0].total;
};

module.exports = {
  findRating,
  addRating,
  updateRating,
  getStoreAverage,
  getRatersByStore,
  countRatings,
};