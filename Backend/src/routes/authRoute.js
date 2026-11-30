const express = require("express");
const router = express.Router();
const { signup, login, getMe, updatePassword } = require("../controllers/authController");
const { verifyToken } = require("../middleware/authMiddleware");

router.post("/signup", signup);
router.post("/login", login);
router.get("/me", verifyToken, getMe);
router.put("/password", verifyToken, updatePassword);

module.exports = router;