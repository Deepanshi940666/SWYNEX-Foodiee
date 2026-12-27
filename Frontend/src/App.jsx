import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Nav from "./component/Nav";
import SignUp from "./pages/SignUp";
import Welcome from "./pages/Welcome";
import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import About from "./pages/About";
import Categories from "./pages/Categories";
import Indian from "./pages/Indian";
import Italian from "./pages/Italian";
import Healthy from "./pages/Healthy";
import Desserts from "./pages/Desserts";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import SeasonalSpecial from "./pages/SeasonalSpecial";
import ContactUs from "./pages/ContactUs";
import Cart from "./pages/Cart";
import Reviews from "./pages/Reviews";
import HelpSupport from "./pages/HelpSupport";
import Checkout from "./pages/Checkout";

const API = "http://localhost:3000";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  const [cart, setCart] = useState([]);
  const [orders] = useState([]);

  // Fetch cart from MongoDB
  const fetchCart = async (token) => {
    try {
      const response = await fetch(`${API}/api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("token");
        setIsLoggedIn(false);
        setCart([]);
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to fetch cart");
      }

      setCart(data.items || []);
    } catch (error) {
      console.error("Fetch cart error:", error);
    }
  };

// Fetch cart after initial app load
useEffect(() => {
  const token = localStorage.getItem("token");

  if (!token) return;

  const loadCart = async () => {
    await fetchCart(token);
  };

  loadCart();
}, []);

  // Login
  const handleLogin = (token) => {
    localStorage.setItem("token", token);
    setIsLoggedIn(true);
    fetchCart(token);
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setCart([]);
  };

  // Add item to MongoDB cart
  const addToCart = async (product, category) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first!");
      return;
    }

    try {
      const itemId = `${category.toLowerCase()}-${product.id}`;

      const response = await fetch(`${API}/api/cart/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          itemId,
          name: product.name,
          price: product.price,
          image: product.image,
          category,
          quantity: 1,
        }),
      });

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("token");
        setIsLoggedIn(false);
        setCart([]);
        throw new Error("Session expired. Please login again.");
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to add item");
      }

      setCart(data.items || []);

      alert(`${product.name} added to cart!`);
    } catch (error) {
      console.error("Add to cart error:", error);
      alert(error.message);
    }
  };

  // Update item quantity in MongoDB
  const updateQuantity = async (itemId, quantity) => {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `${API}/api/cart/update/${encodeURIComponent(itemId)}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ quantity }),
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update quantity");
      }

      setCart(data.items || []);
    } catch (error) {
      console.error("Update quantity error:", error);
      alert(error.message);
    }
  };

  // Increase quantity
  const increaseQuantity = (itemId, quantity) => {
    updateQuantity(itemId, quantity + 1);
  };

  // Decrease quantity
  const decreaseQuantity = (itemId, quantity) => {
    if (quantity === 1) {
      removeFromCart(itemId);
    } else {
      updateQuantity(itemId, quantity - 1);
    }
  };

  // Remove item from MongoDB cart
  const removeFromCart = async (itemId) => {
    const token = localStorage.getItem("token");

    try {
      const response = await fetch(
        `${API}/api/cart/remove/${encodeURIComponent(itemId)}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to remove item");
      }

      setCart(data.items || []);
    } catch (error) {
      console.error("Remove cart error:", error);
      alert(error.message);
    }
  };

  // Cart count
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Routes
  return (
    <div>
      <Nav
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        cartCount={cartCount}
      />

      <Routes>
        <Route path="/" element={<Welcome onLogin={handleLogin} />} />

        <Route path="/signup" element={<SignUp />} />

        <Route path="/login" element={<Login onLogin={handleLogin} />} />

        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/categories" element={<Categories />} />

        <Route
          path="/categories/indian"
          element={<Indian addToCart={addToCart} />}
        />

        <Route
          path="/categories/italian"
          element={<Italian addToCart={addToCart} />}
        />

        <Route
          path="/categories/healthy"
          element={<Healthy addToCart={addToCart} />}
        />

        <Route
          path="/categories/desserts"
          element={<Desserts addToCart={addToCart} />}
        />

        <Route path="/profile" element={<Profile />} />

        <Route path="/orders" element={<Orders orders={orders} />} />

        <Route path="/wishlist" element={<Wishlist />} />

        <Route
          path="/seasonal-specials"
          element={<SeasonalSpecial addToCart={addToCart} />}
        />

        <Route path="/contact" element={<ContactUs />} />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              removeFromCart={removeFromCart}
            />
          }
        />

        <Route path="/reviews" element={<Reviews />} />
        <Route path="/support" element={<HelpSupport />} />
        <Route path="/checkout" element={<Checkout cart={cart} />} />
      </Routes>
    </div>
  );
};

export default App;
