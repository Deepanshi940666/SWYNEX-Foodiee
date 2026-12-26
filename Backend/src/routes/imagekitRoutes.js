const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getImageKitAuth,
} = require("../controllers/imagekitController");

router.get("/auth", authMiddleware, getImageKitAuth);

module.exports = router;