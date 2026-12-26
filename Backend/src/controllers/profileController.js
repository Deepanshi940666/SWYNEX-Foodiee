
const User = require("../models/user");

// GET PROFILE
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


// UPDATE PROFILE
const updateProfile = async (req, res) => {
  try {
    const { name, contactNumber, addresses } = req.body;

    // Validate name
    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Valid name is required",
      });
    }

    // Validate contact number
    if (
      typeof contactNumber !== "string" ||
      !/^\d{10}$/.test(contactNumber.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid 10-digit contact number",
      });
    }

    // Validate addresses
    if (!Array.isArray(addresses) || addresses.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one address is required",
      });
    }

    for (const address of addresses) {
      if (!address || typeof address !== "object" || Array.isArray(address)) {
        return res.status(400).json({
          success: false,
          message: "Invalid address",
        });
      }

      const requiredFields = [
        "houseNumber",
        "street",
        "area",
        "city",
        "state",
        "pincode",
      ];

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

      if (!/^\d{6}$/.test(address.pincode.trim())) {
        return res.status(400).json({
          success: false,
          message: "Invalid PIN code",
        });
      }
    }

    // Find logged-in user
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Update only allowed fields
    user.name = name.trim();
    user.contactNumber = contactNumber.trim();

    user.addresses = addresses.map((address) => ({
      houseNumber: address.houseNumber.trim(),
      street: address.street.trim(),
      area: address.area.trim(),
      city: address.city.trim(),
      state: address.state.trim(),
      pincode: address.pincode.trim(),
      landmark: address.landmark?.trim() || "",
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

module.exports = {
  getProfile,
  updateProfile,
};
