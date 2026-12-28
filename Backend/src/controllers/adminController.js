
const bcrypt = require("bcryptjs");
const User = require("../models/user");

// CREATE DELIVERY PARTNER
const createDeliveryPartner = async (req, res) => {
  try {
    const { name, email, password, contactNumber } = req.body;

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

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


// GET ALL DELIVERY PARTNERS
const getDeliveryPartners = async (req, res) => {
  try {
    const partners = await User.find({
      role: "deliveryPartner",
    }).select("-password -resetPasswordToken -resetPasswordExpire");

    return res.status(200).json({
      success: true,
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

module.exports = {
  createDeliveryPartner,
  getDeliveryPartners,
};
