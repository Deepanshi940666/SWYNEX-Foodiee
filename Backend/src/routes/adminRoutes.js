
const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  createDeliveryPartner,
  getDeliveryPartners,
} = require("../controllers/adminController");

const router = express.Router();

// Only Admin can create delivery partners
router.post(
  "/delivery-partners",
  authMiddleware,
  authorizeRoles("admin"),
  createDeliveryPartner
);

// Only Admin can view delivery partners
router.get(
  "/delivery-partners",
  authMiddleware,
  authorizeRoles("admin"),
  getDeliveryPartners
);

module.exports = router;
