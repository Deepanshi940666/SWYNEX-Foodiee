
const User = require("../models/user");

// GET USER PROFILE
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password -resetPasswordToken -resetPasswordExpire");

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


// UPDATE USER PROFILE
const updateProfile = async (req, res) => {
  try {
    const {
      name,
      contactNumber,
      addresses,
    } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required",
      });
    }

    if (
      !contactNumber ||
      !/^\d{10}$/.test(contactNumber.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 10-digit contact number",
      });
    }

    if (!Array.isArray(addresses) || addresses.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one delivery address is required",
      });
    }

    const address = addresses[0];

    const requiredAddressFields = [
      "houseNumber",
      "street",
      "area",
      "city",
      "state",
      "pincode",
    ];

    for (const field of requiredAddressFields) {
      if (
        !address[field] ||
        !address[field].trim()
      ) {
        return res.status(400).json({
          success: false,
          message: `${field} is required`,
        });
      }
    }

    if (!/^\d{6}$/.test(address.pincode.trim())) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 6-digit PIN code",
      });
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
    user.addresses = addresses;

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

module.exports = {
  getProfile,
  updateProfile,
};
