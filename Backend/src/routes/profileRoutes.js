const express = require("express");
const router = express.Router();

// Middleware
const authMiddleware = require("../middleware/authMiddleware");

// Controllers
const {
  getProfile,
  updateProfile,
} = require("../controllers/profileController");

// ===================================
// GET LOGGED-IN USER PROFILE
// ===================================
router.get("/", authMiddleware, getProfile);

// ===================================
// UPDATE LOGGED-IN USER PROFILE
// ===================================
router.put("/", authMiddleware, updateProfile);

module.exports = router;