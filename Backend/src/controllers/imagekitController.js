const imagekit = require("../config/imagekit");

const getImageKitAuth = (req, res) => {
  try {
    const authenticationParameters =
      imagekit.helper.getAuthenticationParameters();

    return res.status(200).json({
      success: true,
      ...authenticationParameters,
    });

  } catch (error) {
    console.log("ImageKit authentication error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate upload authentication",
    });
  }
};

module.exports = { getImageKitAuth };