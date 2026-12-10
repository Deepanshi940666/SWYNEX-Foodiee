
import { Link } from "react-router-dom";
import "../component/Welcome.css";
import { useState, useEffect } from "react";

import Indian from "../assets/WelcomeImages/Indian.png";
import Italian from "../assets/WelcomeImages/Italian.png";
import Fruit from "../assets/WelcomeImages/Healthy.png";
import cake from "../assets/WelcomeImages/cake.png";

// Carousel slides
const slides = [
  {
    category: "Indian",
    image: Indian,
    heading: "Every Craving Has A Place Here.",
    description:
      "Discover delicious Indian flavours, from traditional thalis to your favourite comfort food.",
    background: "#F4F482",
  },
  {
    category: "Italian",
    image: Italian,
    heading: "A Little Taste Of Italy.",
    description:
      "Enjoy delicious pasta, cheesy pizzas and authentic Italian flavours made to delight.",
    background: "#F4AFAB",
  },
  {
    category: "Healthy",
    image: Fruit,
    heading: "Fresh Choices, Happy You.",
    description:
      "Explore fresh salads, nutritious meals and wholesome goodness in every bite.",
    background: "#AB87FF",
  },
  {
    category: "Desserts",
    image: cake,
    heading: "Save Room For Something Sweet.",
    description:
      "Treat yourself to delightful desserts, rich chocolate and irresistible sweet cravings.",
    background: "#FAA381",
  },
];

const Welcome = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  // Automatic carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="Welcome">

      {/* Navbar */}
      {/* <Nav /> */}

      {/* Hero Section */}
      <section
        className="Hero"
        style={{
          backgroundColor: slides[activeSlide].background,
        }}
      >

        {/* Left Side - Content */}
        <div className="HeroContent">

          <span className="Tagline">
            GOOD FOOD. GOOD MOOD.
          </span>

          <h1 key={`heading-${activeSlide}`}>
            {slides[activeSlide].heading}
          </h1>

          <p key={`description-${activeSlide}`}>
            {slides[activeSlide].description}
          </p>

          <div className="AllBtn">

            <Link to="/menu" className="ExploreBtn">
              Explore Menu
            </Link>

            <Link to="/signup" className="GetStartedBtn">
              Get Started
            </Link>

          </div>
        </div>

        {/* Right Side - Food Visual */}
        <div className="HeroVisual">

          {/* Main Food Image */}
          <div className="FoodImage">

            <img
              key={activeSlide}
              src={slides[activeSlide].image}
              alt={slides[activeSlide].category}
            />

          </div>

          {/* Food Category Thumbnails */}
          <div className="FoodCategories">

            {slides.map((slide, index) => (
              <button
                key={slide.category}
                className={`Category ${
                  activeSlide === index ? "active" : ""
                }`}
                onClick={() => setActiveSlide(index)}
                aria-label={`Show ${slide.category} food`}
                aria-pressed={activeSlide === index}
              >
                <img
                  src={slide.image}
                  alt=""
                />
              </button>
            ))}

          </div>
        </div>

      </section>
    </div>
  );
};

export default Welcome;
