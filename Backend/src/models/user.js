
const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema(
  {
    houseNumber: {
      type: String,
      trim: true,
    },
    street: {
      type: String,
      trim: true,
    },
    area: {
      type: String,
      trim: true,
    },
    city: {
      type: String,
      trim: true,
    },
    state: {
      type: String,
      trim: true,
    },
    pincode: {
      type: String,
      trim: true,
    },
    landmark: {
      type: String,
      trim: true,
    },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    // Basic Account Details
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    contactNumber: {
      type: String,
      trim: true,
      default: "",
    },

    // Profile Picture
    profilePicture: {
      type: String,
      default: "",
    },

    // Saved Delivery Addresses
    addresses: {
      type: [addressSchema],
      default: [],
    },

    // Profile Completion Status
    profileCompleted: {
      type: Boolean,
      default: false,
    },

    // User Role
    role: {
      type: String,
      enum: ["customer", "admin", "deliveryPartner"],
      default: "customer",
    },

    // Password Reset
    resetPasswordToken: String,
    resetPasswordExpire: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
