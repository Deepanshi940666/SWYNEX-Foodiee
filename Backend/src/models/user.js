
const mongoose = require("mongoose");

// ADDRESS SCHEMA


const addressSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      trim: true,
      default: "",
    },

    phone: {
      type: String,
      trim: true,
      default: "",
    },

    alternatePhone: {
      type: String,
      trim: true,
      default: "",
    },

    label: {
      type: String,
      enum: ["Home", "Work", "Other"],
      default: "Home",
    },

    houseNumber: {
      type: String,
      trim: true,
      default: "",
    },

    street: {
      type: String,
      trim: true,
      default: "",
    },

    area: {
      type: String,
      trim: true,
      default: "",
    },

    landmark: {
      type: String,
      trim: true,
      default: "",
    },

    city: {
      type: String,
      trim: true,
      default: "",
    },

    state: {
      type: String,
      trim: true,
      default: "",
    },

    pincode: {
      type: String,
      trim: true,
      default: "",
    },

    instructions: {
      type: String,
      trim: true,
      default: "",
    },

    isDefault: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// USER SCHEMA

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

    // Contact Details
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
    resetPasswordToken: {
      type: String,
    },

    resetPasswordExpire: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);


// EXPORT USER MODEL

module.exports = mongoose.model("User", userSchema);
