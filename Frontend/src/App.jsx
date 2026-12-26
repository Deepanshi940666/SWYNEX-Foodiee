import { useState } from "react";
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

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  const handleLogin = (token) => {
    localStorage.setItem("token", token);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setCart([]);
  };

  // Add item to cart

  const addToCart = (product, category) => {
    const uniqueId = `${category}-${product.id}`;

    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.uniqueId === uniqueId);

      if (existingItem) {
        return prevCart.map((item) =>
          item.uniqueId === uniqueId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [
        ...prevCart,
        {
          ...product,
          uniqueId,
          category,
          quantity: 1,
        },
      ];
    });
  };

  // Increase quantity
  const increaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  // Remove item
  const removeFromCart = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Calculate cart count
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Confirm order
  const placeOrder = () => {
    if (cart.length === 0) return;

    const newOrder = {
      id: Date.now(),
      items: [...cart],
      total: cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      ),
      date: new Date().toLocaleString(),
      status: "Out for Delivery",
      paymentMethod: "Cash on Delivery",
    };

    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    setCart([]);

    return true;
  };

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
              placeOrder={placeOrder}
            />
          }
        />

        <Route path="/reviews" element={<Reviews />} />
        <Route path="/support" element={<HelpSupport />} />
      </Routes>
    </div>
  );
};

export default App;

