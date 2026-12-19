// import React from 'react'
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
import Italian  from "./pages/Italian"
import Healthy  from "./pages/Healthy"
import Desserts  from "./pages/Desserts"
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import SeasonalSpecial from "./pages/SeasonalSpecial";
const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  const handleLogin = (token) => {
    localStorage.setItem("token", token);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <div>
      <Nav isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Welcome onLogin={handleLogin} />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/indian" element={<Indian />} />
        <Route path="/categories/italian" element={<Italian />} />
        <Route path="/categories/healthy" element={<Healthy />} />
        <Route path="/categories/desserts" element={<Desserts />} />
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/orders" element={<Orders />}/>
        <Route path="/wishlist" element={<Wishlist />}/>
        <Route path="/seasonal-specials" element={<SeasonalSpecial/>}/>
      </Routes>
    </div>
  );
};

export default App;
