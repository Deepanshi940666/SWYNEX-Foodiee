
const express = require("express");
const router = express.Router();

const {
  getMyOrders,
  updateDeliveryStatus,
} = require("../controllers/deliveryPartnerController");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

// All routes require Delivery Partner login
router.use(authMiddleware);
router.use(authorizeRoles("deliveryPartner"));

// Get assigned orders
router.get("/my-orders", getMyOrders);

// Update assigned order status
router.patch("/orders/:orderId/status", updateDeliveryStatus);

module.exports = router;
