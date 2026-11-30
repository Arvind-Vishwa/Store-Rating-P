const jwt = require("jsonwebtoken");
const { findUserById } = require("../models/userModel");

// 1. Check if the user is logged in (has a valid token)
const verifyToken = async (req, res, next) => {
  try {
    // Token comes in header like: "Authorization: Bearer abc123..."
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Please login first" });
    }

    const token = authHeader.split(" ")[1];

    // Check the token is real and not expired
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Get the latest user data from database
    const user = await findUserById(decoded.id);
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    // Save user in request so controllers can use it
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token, please login again" });
  }
};

// 2. Check if the user has the right role
// Usage: allowRoles("ADMIN") or allowRoles("USER", "OWNER")
const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "You are not allowed to access this" });
    }
    next();
  };
};

module.exports = { verifyToken, allowRoles };