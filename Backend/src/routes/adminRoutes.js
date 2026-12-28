
const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  getAllOrders,
  updateOrderStatus,
  createDeliveryPartner,
  getDeliveryPartners,
  assignDeliveryPartner,
} = require("../controllers/adminController");

// All routes below require Admin authentication
router.use(authMiddleware, authorizeRoles("admin"));

// ORDER MANAGEMENT
router.get("/orders", getAllOrders);

router.patch(
  "/orders/:orderId/status",
  updateOrderStatus
);

router.patch(
  "/orders/:orderId/assign",
  assignDeliveryPartner
);

// DELIVERY PARTNER MANAGEMENT
router.post(
  "/delivery-partners",
  createDeliveryPartner
);

router.get(
  "/delivery-partners",
  getDeliveryPartners
);

module.exports = router;
