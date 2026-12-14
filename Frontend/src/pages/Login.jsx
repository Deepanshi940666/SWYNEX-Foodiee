import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import BG from "../assets/WelcomeImages/LoginPageBG.png";
import "../component/Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.length < 8) {
      setError("Password must contain at least 8 characters!");
      return;
    }

    setError("");
    setEmail("");
    setPassword("");
    setShowPassword(false);
    navigate("/home");
  };

  return (
    <div className="LoginPage">
      <div className="LoginHero">
        <div className="PlateCircle">
          <img src={BG} alt="Delicious food" />
        </div>
        <h2>Good Food. Good Mood.</h2>
        <p>Indian, Italian, Healthy and Desserts, all in one.</p>
      </div>

      <form className="Details" onSubmit={handleSubmit}>
        <h1 className="LoginBrand">FoodieHub</h1>
        <h2>Welcome Back!</h2>
        <p className="LoginSub">Delicious Food is waiting for you.</p>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <div className="PasswordBox">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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

        {error && <p className="ErrorMsg">{error}</p>}

        <Link to="/forgot-password" className="ForgotLink">
          Forgot Password?
        </Link>

        <button type="submit" className="submitbtn">
          Login
        </button>

        <p className="SwitchText">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
