const express = require("express");
const router = express.Router();
const { getStores, submitRating, modifyRating } = require("../controllers/userController");
const { verifyToken, allowRoles } = require("../middleware/authMiddleware");


router.use(verifyToken, allowRoles("USER"));

router.get("/", getStores);
router.post("/:id/rating", submitRating);
router.put("/:id/rating", modifyRating);

module.exports = router;