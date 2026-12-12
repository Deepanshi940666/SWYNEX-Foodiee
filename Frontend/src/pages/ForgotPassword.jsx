import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "../component/Login.css";

function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  // 6 digit random OTP banata hai (demo ke liye)
  const createOtp = () => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    console.log("Demo OTP:", code); // backend aane par email se jayega
  };

  // STEP 1: email -> OTP bhejo
  const handleSendOtp = () => {
    createOtp();
    setError("");
    setSuccess(`OTP ${email} par bhej diya gaya hai.`);
    setStep(2);
  };

  // STEP 2: OTP check karo
  const handleVerifyOtp = () => {
    if (otp.length !== 6) {
      setError("Please enter the 6 digit OTP!");
      return;
    }
    if (otp !== generatedOtp) {
      setError("Invalid OTP! Please try again.");
      return;
    }
    setError("");
    setSuccess("OTP verified successfully!");
    setStep(3);
  };

  // STEP 3: naya password
  const handleResetPassword = () => {
    if (newPassword.length < 8) {
      setError("Password must contain at least 8 characters!");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    setError("");
    setSuccess("Password updated! Redirecting to login...");
    setTimeout(() => navigate("/login"), 1500);
  };

  const handleResend = () => {
    createOtp();
    setOtp("");
    setError("");
    setSuccess("Naya OTP bhej diya gaya hai.");
  };

  // Form submit hone par current step ka function chalega
  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) handleSendOtp();
    else if (step === 2) handleVerifyOtp();
    else handleResetPassword();
  };

  return (
    <div className="LoginPage">
      <form className="Details" onSubmit={handleSubmit}>
        <h1 className="LoginBrand">🍓 FoodieHub</h1>
        <h2>
          {step === 1 && "Forgot Password?"}
          {step === 2 && "Enter OTP"}
          {step === 3 && "Set New Password"}
        </h2>

        {/* ---------- STEP 1 ---------- */}
        {step === 1 && (
          <>
            <p className="LoginSub">
              Apna registered email daalo, hum OTP bhejenge.
            </p>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="submitbtn">Send OTP</button>
          </>
        )}

        {/* ---------- STEP 2 ---------- */}
        {step === 2 && (
          <>
            <input
              type="text"
              className="OtpInput"
              placeholder="000000"
              inputMode="numeric"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              required
            />
            <button type="submit" className="submitbtn">Verify OTP</button>
            <button type="button" className="LinkBtn" onClick={handleResend}>
              Resend OTP
            </button>
          </>
        )}

        {/* ---------- STEP 3 ---------- */}
        {step === 3 && (
          <>
            <div className="PasswordBox">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="EyeButton"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Confirm New Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button type="submit" className="submitbtn">Update Password</button>
          </>
        )}

        {error && <p className="ErrorMsg">{error}</p>}
        {success && !error && <p className="SuccessMsg">{success}</p>}

        <p className="SwitchText">
          <Link to="/login">← Back to Login</Link>
        </p>
      </form>
    </div>
  );
}

export default ForgotPassword;