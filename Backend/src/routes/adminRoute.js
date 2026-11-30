const express = require("express");
const router = express.Router();
const {
  getDashboard,
  addUser,
  getUsers,
  getUserById,
  addStore,
  getStores,
} = require("../controllers/adminController");
const { verifyToken, allowRoles } = require("../middleware/authMiddleware");

// All routes below: must be logged in AND must be ADMIN
router.use(verifyToken, allowRoles("ADMIN"));

router.get("/dashboard", getDashboard);

router.post("/users", addUser);
router.get("/users", getUsers);
router.get("/users/:id", getUserById);

router.post("/stores", addStore);
router.get("/stores", getStores);

module.exports = router;