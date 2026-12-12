import { useState } from "react";
import "../component/Signup.css";
import { Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (password.length < 8) {
      alert("Password Should be of 8 letters!");
      return;
    }

    setName("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");

    alert("Account Created Successfully!");

    navigate("/home");
    
  };

  return (
    <div className="SignupPage">
      <h1>Create Your Account</h1>

      <p>Join FoodieHub and enjoy delicious meals delivered to you!</p>

      <form className="Details" onSubmit={handleSubmit}>
        {/* Full Name */}
        <div>
          <label htmlFor="name">Full Name</label>

          <input
            type="text"
            id="name"
            placeholder="Enter your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email">Email Address</label>

          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div>
          <label htmlFor="password">Password</label>

          <div className="PasswordBox">
            <input
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="EyeButton"
              aria-label="Show password"
              onClick={() => setShowPassword(!showPassword)}
            >
              <Eye size={18} />
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label htmlFor="confirmPassword">Confirm Password</label>

          <div className="PasswordBox">
            <input
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />

            <button
              type="button"
              className="EyeButton"
              aria-label="Show confirm password"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <Eye size={18} />
            </button>
          </div>
        </div>

        <button className="submitbtn" type="submit">
          Create Account
        </button>
      </form>

      <p>
        Already have an account? <a href="/login">Login</a>
      </p>
    </div>
  );
};

export default SignUp;
