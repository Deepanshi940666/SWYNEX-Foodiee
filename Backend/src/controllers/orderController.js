const Order = require("../models/order");
const Cart = require("../models/cart");
const User = require("../models/user");

// PLACE ORDER
const placeOrder = async (req, res) => {
  try {
    const { addressIndex } = req.body;

    // 1. Find logged-in user
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 2. Check profile completion
    if (!user.profileCompleted) {
      return res.status(403).json({
        success: false,
        profileIncomplete: true,
        message: "Please complete your profile before placing your first order",
      });
    }

    // 3. Validate selected address index
    if (
      !Number.isInteger(addressIndex) ||
      addressIndex < 0 ||
      addressIndex >= user.addresses.length
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid delivery address",
      });
    }

    const selectedAddress = user.addresses[addressIndex];

    // 4. Fetch user's cart
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty",
      });
    }

    // 5. Calculate subtotal on backend
    const subtotal = cart.items.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );

    // 6. Create order
    const order = await Order.create({
      user: req.user.id,
      items: cart.items.map((item) => ({
        itemId: item.itemId,
        name: item.name,
        price: item.price,
        image: item.image,
        category: item.category,
        quantity: item.quantity,
      })),
      deliveryAddress: {
        houseNumber: selectedAddress.houseNumber,
        street: selectedAddress.street,
        area: selectedAddress.area,
        city: selectedAddress.city,
        state: selectedAddress.state,
        pincode: selectedAddress.pincode,
        landmark: selectedAddress.landmark || "",
      },
      subtotal,
      totalAmount: subtotal,
      paymentMethod: "COD",
      paymentStatus: "Pending",
      orderStatus: "Pending",
    });

    // 7. Clear cart after successful order
    cart.items = [];
    await cart.save();

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.log("Place order error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to place order",
    });
  }
};

// GET MY ORDERS
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      orders,
    });
  } catch (error) {
    console.log("Get orders error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch orders",
    });
  }
};

module.exports = {
  placeOrder,
  getMyOrders,
};
