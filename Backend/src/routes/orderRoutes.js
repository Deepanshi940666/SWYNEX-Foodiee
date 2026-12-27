const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const { placeOrder, getMyOrders } = require("../controllers/orderController");

// Place a new order
router.post("/place", authMiddleware, placeOrder);

// Get logged-in user's orders
router.get("/my-orders", authMiddleware, getMyOrders);

module.exports = router;
