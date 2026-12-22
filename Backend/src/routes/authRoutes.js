const express = require("express")
const { signup, login } = require("../controllers/authController")
const { forgotPassword, verifyOtp, resetPassword } = require("../controllers/passwordController")

const router = express.Router()
router.post("/signup", signup)
router.post("/login", login)
router.post("/forgot-password", forgotPassword)   // 1. OTP bhejna
router.post("/verify-otp", verifyOtp)             // 2. OTP check karna
router.post("/reset-password", resetPassword)     // 3. naya password save karna


module.exports = router;