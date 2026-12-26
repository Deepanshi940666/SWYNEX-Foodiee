require("dotenv").config();
const ImageKit = require("@imagekit/nodejs");

const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_API,
});

module.exports = imagekit;