// import React from 'react'
import {  Routes, Route } from "react-router-dom";
import Nav from "./component/Nav";
import SignUp from "./pages/SignUp";
import Welcome from "./pages/Welcome";

const App = () => {
  return (
    <div>
      <Nav />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </div>
  );
};

export default App;
