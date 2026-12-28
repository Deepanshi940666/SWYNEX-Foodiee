
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");

const User = require("../models/user");
const Order = require("../models/order");

// ===================================
// GET ALL ORDERS
// ===================================

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email contactNumber")
      .populate(
        "deliveryPartner",
        "name email contactNumber"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalOrders: orders.length,
      orders,
    });

  } catch (error) {
    console.log("Get all orders error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


// ===================================
// UPDATE ORDER STATUS
// ===================================

const updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;
    const { orderId } = req.params;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
    ];

    if (!mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order ID",
      });
    }

    if (!allowedStatuses.includes(orderStatus)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (
      order.orderStatus === "Delivered" ||
      order.orderStatus === "Cancelled"
    ) {
      return res.status(400).json({
        success: false,
        message: "This order is already completed or cancelled",
      });
    }

    if (
      orderStatus === "Out for Delivery" &&
      !order.deliveryPartner
    ) {
      return res.status(400).json({
        success: false,
        message: "Assign a delivery partner first",
      });
    }

    order.orderStatus = orderStatus;

    order.statusHistory.push({
      status: orderStatus,
      updatedAt: new Date(),
    });

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });

  } catch (error) {
    console.log("Update order status error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


// ===================================
// CREATE DELIVERY PARTNER
// ===================================

const createDeliveryPartner = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      contactNumber,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const partner = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      contactNumber: contactNumber || "",
      role: "deliveryPartner",
    });

    return res.status(201).json({
      success: true,
      message: "Delivery Partner created successfully",

      partner: {
        id: partner._id,
        name: partner.name,
        email: partner.email,
        contactNumber: partner.contactNumber,
        role: partner.role,
      },
    });

  } catch (error) {
    console.log("Create delivery partner error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


// ===================================
// GET ALL DELIVERY PARTNERS
// ===================================

const getDeliveryPartners = async (req, res) => {
  try {
    const partners = await User.find({
      role: "deliveryPartner",
    }).select("-password -resetPasswordToken -resetPasswordExpire");

    return res.status(200).json({
      success: true,
      totalPartners: partners.length,
      partners,
    });

  } catch (error) {
    console.log("Get delivery partners error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


// ===================================
// ASSIGN DELIVERY PARTNER
// ===================================

const assignDeliveryPartner = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { deliveryPartnerId } = req.body;

    if (
      !mongoose.Types.ObjectId.isValid(orderId) ||
      !mongoose.Types.ObjectId.isValid(deliveryPartnerId)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid order or delivery partner ID",
      });
    }

    const order = await Order.findById(orderId);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    if (
      order.orderStatus === "Delivered" ||
      order.orderStatus === "Cancelled"
    ) {
      return res.status(400).json({
        success: false,
        message: "Cannot assign partner to completed or cancelled order",
      });
    }

    const partner = await User.findOne({
      _id: deliveryPartnerId,
      role: "deliveryPartner",
    });

    if (!partner) {
      return res.status(404).json({
        success: false,
        message: "Delivery Partner not found",
      });
    }

    order.deliveryPartner = partner._id;

    await order.save();

    const updatedOrder = await Order.findById(orderId)
      .populate("user", "name email contactNumber")
      .populate(
        "deliveryPartner",
        "name email contactNumber"
      );

    return res.status(200).json({
      success: true,
      message: "Delivery Partner assigned successfully",
      order: updatedOrder,
    });

  } catch (error) {
    console.log("Assign delivery partner error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


module.exports = {
  getAllOrders,
  updateOrderStatus,
  createDeliveryPartner,
  getDeliveryPartners,
  assignDeliveryPartner,
};
