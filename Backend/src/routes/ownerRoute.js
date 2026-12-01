const express = require("express");
const router = express.Router();
const { getOwnerDashboard } = require("../controllers/ownerController");
const { verifyToken, allowRoles } = require("../middleware/authMiddleware");

// Must be logged in AND must be a store OWNER
router.use(verifyToken, allowRoles("OWNER"));

router.get("/dashboard", getOwnerDashboard);

module.exports = router;