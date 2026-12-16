const express = require("express")
const { signup, login } = require("../controllers/authController")
const { forgotPassword, resetPassword } = require("../controllers/passwordController")

const router = express.Router()
router.post("/signup", signup)
router.post("/forgot-password", forgotPassword)
router.post("/reset-password/:token", resetPassword)
router.post("/login", login)


module.exports = router;