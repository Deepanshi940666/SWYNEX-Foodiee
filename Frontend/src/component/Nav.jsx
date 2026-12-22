import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Nav.css";

const Nav = ({ isLoggedIn, onLogout }) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => {
    setOpen(false);
  };

  const handleLogout = () => {
    setOpen(false);
    onLogout();
    navigate("/login");
  };

  return (
    <nav className="Navbar">
      {/* Website Logo */}
      <div className="logo">
        <Link to="/" className="LogoLink">
          Foodie<span>Hub✿</span>
        </Link>
      </div>

      {isLoggedIn ? (
        <>
          {/* Logged-in Navigation */}
          <div className="NavLinks">
            <Link to="/home" onClick={closeMenu}>
              Home
            </Link>
            <Link to="/about" onClick={closeMenu}>
              About Us
            </Link>
            <Link to="/categories" onClick={closeMenu}>
              Categories
            </Link>
            <Link to="/seasonal-specials" onClick={closeMenu}>
              Seasonal Specials
            </Link>
            <Link to="/contact" onClick={closeMenu}>
              Contact Us
            </Link>
          </div>

          {/* Profile Dropdown */}
          <div className="NavbarBtn">
            <div className="ProfileBox">
              <button
                type="button"
                className="ProfileBtn"
                onClick={() => setOpen(!open)}
              >
                Profile ▾
              </button>

              {open && (
                <div className="ProfileMenu">
                  <Link to="/profile" onClick={closeMenu}>
                    My Profile
                  </Link>

                  <Link to="/cart" onClick={closeMenu}>
                    My Cart
                  </Link>
                  <Link to="/orders" onClick={closeMenu}>
                    My Orders
                  </Link>
                  {/* <Link to="/addresses" onClick={closeMenu}>
                    Saved Addresses
                  </Link> */}
                  <Link to="/reviews" onClick={closeMenu}>
                    My Reviews & Ratings
                  </Link>
                  <Link to="/support" onClick={closeMenu}>
                    Help & Support
                  </Link>
                  {/* <Link to="/settings" onClick={closeMenu}>
                    Account Settings
                  </Link> */}
                  <button type="button" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        /* Guest Navigation */
        <div className="NavbarBtn">
          <Link to="/signup" className="Signup">
            Signup
          </Link>
          <Link to="/login" className="Login">
            Login
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Nav;
