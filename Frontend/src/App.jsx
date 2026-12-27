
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

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  // LOGOUT
  // Keep this above fetchCart and fetchOrders.
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setCart([]);
    setOrders([]);
  };

  // FETCH CART FROM DATABASE
  const fetchCart = async (token) => {
    try {
      const response = await fetch(`${API}/api/cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401) {
        handleLogout();
        return;
      }

      if (response.ok && data.success) {
        setCart(
          data.items ||
          data.cart?.items ||
          (Array.isArray(data.cart) ? data.cart : [])
        );
      } else {
        console.error("Fetch cart error:", data.message);
      }
    } catch (error) {
      console.error("Fetch cart error:", error);
    }
  };

  // FETCH ORDERS FROM DATABASE
  const fetchOrders = async (token) => {
    try {
      const response = await fetch(`${API}/api/orders/my-orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.status === 401) {
        handleLogout();
        return;
      }

      if (response.ok && data.success) {
        setOrders(data.orders || []);
      } else {
        console.error("Fetch orders error:", data.message);
      }
    } catch (error) {
      console.error("Fetch orders error:", error);
    }
  };

  // LOAD CART AND ORDERS AFTER APP STARTS
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) return;

    const loadUserData = async () => {
      await Promise.all([
        fetchCart(token),
        fetchOrders(token),
      ]);
    };

    loadUserData();
  }, []);

  // LOGIN
  const handleLogin = (token) => {
    localStorage.setItem("token", token);
    setIsLoggedIn(true);

    fetchCart(token);
    fetchOrders(token);
  };

  // ADD TO CART
  const addToCart = async (product, category) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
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
        handleLogout();
        return;
      }

      if (response.ok && data.success) {
        await fetchCart(token);
      } else {
        alert(data.message || "Unable to add item to cart.");
      }
    } catch (error) {
      console.error("Add to cart error:", error);
    }
  };

  // UPDATE QUANTITY
  const updateQuantity = async (itemId, quantity) => {
    const token = localStorage.getItem("token");

    if (!token) return;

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
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        handleLogout();
        return;
      }

      if (response.ok && data.success) {
        await fetchCart(token);
      } else {
        alert(data.message || "Unable to update quantity.");
      }
    } catch (error) {
      console.error("Update quantity error:", error);
    }
  };

  // INCREASE QUANTITY
  const increaseQuantity = (itemId, quantity) => {
    updateQuantity(itemId, quantity + 1);
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (itemId, quantity) => {
    if (quantity <= 1) {
      removeFromCart(itemId);
      return;
    }

    updateQuantity(itemId, quantity - 1);
  };

  // REMOVE ITEM FROM CART
  const removeFromCart = async (itemId) => {
    const token = localStorage.getItem("token");

    if (!token) return;

    try {
      const response = await fetch(
        `${API}/api/cart/remove/${encodeURIComponent(itemId)}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.status === 401) {
        handleLogout();
        return;
      }

      if (response.ok && data.success) {
        await fetchCart(token);
      } else {
        alert(data.message || "Unable to remove item.");
      }
    } catch (error) {
      console.error("Remove cart item error:", error);
    }
  };

  // AFTER SUCCESSFUL ORDER
  const handleOrderSuccess = async () => {
    const token = localStorage.getItem("token");

    // Empty cart immediately in frontend.
    setCart([]);

    if (token) {
      // Refresh orders and cart from database.
      await Promise.all([
        fetchOrders(token),
        fetchCart(token),
      ]);
    }
  };

  const cartCount = cart.reduce(
    (total, item) => total + (item.quantity || 0),
    0
  );

  return (
    <>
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

        <Route
          path="/checkout"
          element={
            <Checkout
              cart={cart}
              onOrderSuccess={handleOrderSuccess}
            />
          }
        />
      </Routes>
    </>
  );
}

export default App;
