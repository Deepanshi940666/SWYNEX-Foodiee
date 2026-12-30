const User = require("../models/user");

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select(
      "-password -resetPasswordToken -resetPasswordExpire"
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.log("Get profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ===================================
// UPDATE PROFILE
// ===================================

const updateProfile = async (req, res) => {
  try {
    const { name, contactNumber, addresses } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Valid name is required",
      });
    }

    if (
      typeof contactNumber !== "string" ||
      !/^[6-9]\d{9}$/.test(contactNumber.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 10-digit contact number",
      });
    }

    if (!Array.isArray(addresses) || addresses.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one address is required",
      });
    }

    for (const address of addresses) {
      const requiredFields = [
        "fullName",
        "phone",
        "houseNumber",
        "street",
        "area",
        "city",
        "state",
        "pincode",
      ];

      if (!address || typeof address !== "object" || Array.isArray(address)) {
        return res.status(400).json({
          success: false,
          message: "Invalid address",
        });
      }

      for (const field of requiredFields) {
        if (
          typeof address[field] !== "string" ||
          !address[field].trim()
        ) {
          return res.status(400).json({
            success: false,
            message: `${field} is required`,
          });
        }
      }

      if (!/^[6-9]\d{9}$/.test(address.phone.trim())) {
        return res.status(400).json({
          success: false,
          message: "Enter a valid address phone number",
        });
      }

      if (!/^\d{6}$/.test(address.pincode.trim())) {
        return res.status(400).json({
          success: false,
          message: "Invalid PIN code",
        });
      }

      if (
        address.alternatePhone &&
        !/^[6-9]\d{9}$/.test(address.alternatePhone.trim())
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid alternate phone number",
        });
      }
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.name = name.trim();
    user.contactNumber = contactNumber.trim();

    user.addresses = addresses.map((address, index) => ({
      fullName: address.fullName.trim(),
      phone: address.phone.trim(),
      alternatePhone: address.alternatePhone?.trim() || "",
      label: ["Home", "Work", "Other"].includes(address.label)
        ? address.label
        : "Home",

      houseNumber: address.houseNumber.trim(),
      street: address.street.trim(),
      area: address.area.trim(),
      landmark: address.landmark?.trim() || "",
      city: address.city.trim(),
      state: address.state.trim(),
      pincode: address.pincode.trim(),

      instructions: address.instructions?.trim() || "",
      isDefault: address.isDefault === true || index === 0,
    }));

    user.profileCompleted = true;

    await user.save();

    const updatedUser = await User.findById(user._id).select(
      "-password -resetPasswordToken -resetPasswordExpire"
    );

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.log("Update profile error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// ===================================
// EXPORT CONTROLLERS
// ===================================

module.exports = {
  getProfile,
  updateProfile,
};