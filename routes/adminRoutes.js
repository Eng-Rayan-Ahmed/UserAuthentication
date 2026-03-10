const express = require("express");
const router = express.Router();

const verifyToken = require("../middleware/authMiddleware");
const { verifyRole } = require("../middleware/roleMiddleware");

const { getDashboardStats } = require("../controllers/adminController");

router.get("/dashboard", verifyToken, verifyRole("Admin"), getDashboardStats);

module.exports = router;