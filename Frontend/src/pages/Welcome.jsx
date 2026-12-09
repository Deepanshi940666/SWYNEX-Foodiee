// import React from 'react'
// import Nav from "../component/Nav";
import { Link } from "react-router-dom";

const Welcome = () => {
  return (
    <div className="Welcome">
      {/* Navbar */}
      {/* <Nav /> */}

      {/* remaining Welcome elements section*/}

      <section className="Hero">
        {/* Left Side - Content */}
        <div className="HeroContent">
          <span className="Tagline">GOOD FOOD. GOOD MOOD.</span>
          <h1>Every Craving Has A Place Here.</h1>
          <p>
            From comforting classics to exciting new flavours, discover
            delicious food made to satisfy every craving.
          </p>
          <div className="AllBtn">
            <button>
              <Link to="/menu" className="ExploreBtn">
                Explore Menu
              </Link>
            </button>
            <button>
              <Link to="/signup" className="GetStartedBtn">
                Get Started
              </Link>
            </button>
          </div>
        </div>

        {/* Right Side - Food Visual */}
        <div className="HeroVisual">
          {/* Main Food Image */}

          <div className="FoodImage">
            <img src="/images/indian.png" alt="Indian Thali" />
          </div>

          {/* Food Category Thumbnails */}
          <div className="FoodCategories">
            <button className="Category">Indian</button>

            <button className="Category">Italian</button>

            <button className="Category">Healthy</button>

            <button className="Category">Desserts</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Welcome;
