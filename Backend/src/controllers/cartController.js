
const Cart = require("../models/cart");

// Calculate cart totals
const calculateTotals = (items) => {
  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return {
    subtotal,
    totalItems: items.reduce(
      (total, item) => total + item.quantity,
      0
    ),
  };
};

// GET CART
const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = await Cart.create({
        user: req.user.id,
        items: [],
      });
    }

    return res.status(200).json({
      success: true,
      items: cart.items,
      ...calculateTotals(cart.items),
    });
  } catch (error) {
    console.log("Get cart error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to fetch cart",
    });
  }
};

// ADD ITEM TO CART
const addToCart = async (req, res) => {
  try {
    const { itemId, name, price, image, category, quantity } = req.body;

    if (!itemId || !name || price === undefined) {
      return res.status(400).json({
        success: false,
        message: "Item ID, name and price are required",
      });
    }

    if (
      typeof price !== "number" ||
      !Number.isFinite(price) ||
      price < 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid item price",
      });
    }

    const qty = quantity === undefined ? 1 : quantity;

    if (!Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a positive integer",
      });
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({
        user: req.user.id,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) => item.itemId === String(itemId)
    );

    if (existingItem) {
      existingItem.quantity += qty;
      existingItem.name = name;
      existingItem.price = price;
      existingItem.image = image || "";
      existingItem.category = category || "";
    } else {
      cart.items.push({
        itemId: String(itemId),
        name,
        price,
        image: image || "",
        category: category || "",
        quantity: qty,
      });
    }

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Item added to cart successfully",
      items: cart.items,
      ...calculateTotals(cart.items),
    });
  } catch (error) {
    console.log("Add to cart error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to add item to cart",
    });
  }
};

// UPDATE ITEM QUANTITY
const updateCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be at least 1",
      });
    }

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const item = cart.items.find(
      (item) => item.itemId === itemId
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart",
      });
    }

    item.quantity = quantity;

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart quantity updated",
      items: cart.items,
      ...calculateTotals(cart.items),
    });
  } catch (error) {
    console.log("Update cart error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update cart",
    });
  }
};

// REMOVE ITEM FROM CART
const removeCartItem = async (req, res) => {
  try {
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found",
      });
    }

    const itemExists = cart.items.some(
      (item) => item.itemId === itemId
    );

    if (!itemExists) {
      return res.status(404).json({
        success: false,
        message: "Item not found in cart",
      });
    }

    cart.items = cart.items.filter(
      (item) => item.itemId !== itemId
    );

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Item removed successfully",
      items: cart.items,
      ...calculateTotals(cart.items),
    });
  } catch (error) {
    console.log("Remove cart item error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to remove item",
    });
  }
};

// CLEAR CART
const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(200).json({
        success: true,
        message: "Cart is already empty",
        items: [],
        subtotal: 0,
        totalItems: 0,
      });
    }

    cart.items = [];

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
      items: [],
      subtotal: 0,
      totalItems: 0,
    });
  } catch (error) {
    console.log("Clear cart error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to clear cart",
    });
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
  clearCart,
};
