const express = require("express");
const router = express.Router();

const { register, login, getProfile } = require("../controllers/authController");
const verifyToken = require("../middleware/authMiddleware");

// Register
router.post("/register", register);

// Login
router.post("/login", login);

// Get logged in user profile
router.get("/me", verifyToken, getProfile);

module.exports = router;