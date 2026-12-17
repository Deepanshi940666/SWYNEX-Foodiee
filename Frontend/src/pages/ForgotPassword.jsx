import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "../component/Login.css";

const API = "http://localhost:3000/api/auth";

const post = async (path, body) => {
  const res = await fetch(`${API}/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
};

function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [resetToken, setResetToken] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // loading और error एक ही जगह संभालने के लिए
  const run = async (action) => {
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      await action();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const sendOtp = async () => {
    const data = await post("forgot-password", { email });
    setOtp("");
    setSuccess(data.message);
    setStep(2);
  };

  const verifyOtp = async () => {
    const data = await post("verify-otp", { email, otp });
    setResetToken(data.resetToken);
    setSuccess("OTP verified successfully!");
    setStep(3);
  };

  const resetPassword = async () => {
    if (newPassword.length < 8) {
      throw new Error("Password must contain at least 8 characters!");
    }
    await post("reset-password", {
      resetToken,
      password: newPassword,
      confirmPassword,
    });
    setSuccess("Password updated! Redirecting to login...");
    setTimeout(() => navigate("/login"), 1500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) run(sendOtp);
    else if (step === 2) run(verifyOtp);
    else run(resetPassword);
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

        {step === 1 && (
          <>
            <p className="LoginSub">Apna registered email daalo, hum OTP bhejenge.</p>
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="submitbtn" disabled={loading}>
              {loading ? "Please wait..." : "Send OTP"}
            </button>
          </>
        )}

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
            <button type="submit" className="submitbtn" disabled={loading}>
              {loading ? "Please wait..." : "Verify OTP"}
            </button>
            <button type="button" className="LinkBtn" onClick={() => run(sendOtp)} disabled={loading}>
              Resend OTP
            </button>
          </>
        )}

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
              <button type="button" className="EyeButton" onClick={() => setShowPassword(!showPassword)}>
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
            <button type="submit" className="submitbtn" disabled={loading}>
              {loading ? "Please wait..." : "Update Password"}
            </button>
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