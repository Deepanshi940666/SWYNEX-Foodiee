
const Order = require("../models/order");

// GET ASSIGNED ORDERS
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      deliveryPartner: req.user.id,
    }).populate("user", "name email contactNumber");

    return res.status(200).json({
      success: true,
      totalOrders: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Get delivery orders error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch assigned orders",
    });
  }
};

// UPDATE DELIVERY STATUS
const updateDeliveryStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { orderId } = req.params;

    const allowedStatuses = ["Out for Delivery", "Delivered"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid delivery status",
      });
    }

    const order = await Order.findOne({
      _id: orderId,
      deliveryPartner: req.user.id,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Assigned order not found",
      });
    }

    if (
      status === "Out for Delivery" &&
      order.orderStatus !== "Confirmed"
    ) {
      return res.status(400).json({
        success: false,
        message: "Order must be Confirmed first",
      });
    }

    if (
      status === "Delivered" &&
      order.orderStatus !== "Out for Delivery"
    ) {
      return res.status(400).json({
        success: false,
        message: "Order must be Out for Delivery first",
      });
    }

    order.orderStatus = status;

    order.statusHistory.push({
      status,
      updatedAt: new Date(),
    });

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.error("Update delivery status error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update order status",
    });
  }
};

module.exports = {
  getMyOrders,
  updateDeliveryStatus,
};
