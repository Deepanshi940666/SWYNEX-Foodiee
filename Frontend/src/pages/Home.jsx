
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../component/Home.css";

import Seasonal from "../assets/WelcomeImages/Seasonal.png";

const categories = [
  {
    name: "Indian",
    image: "https://i.pinimg.com/736x/5a/7f/f4/5a7ff440adf3bcfe5dd27efcc26f4ff7.jpg",
    description: "Rich flavours & traditional delights",
  },
  {
    name: "Italian",
    image: "https://i.pinimg.com/1200x/ef/3a/43/ef3a437e2d45bf192498ded31c0aee66.jpg",
    description: "Pasta, pizza & more",
  },
  {
    name: "Healthy",
    image: "https://i.pinimg.com/1200x/e2/df/47/e2df47129bae1eddef0560f3382e65df.jpg",
    description: "Fresh and nutritious meals",
  },
  {
    name: "Desserts",
    image: "https://i.pinimg.com/1200x/16/e4/dc/16e4dc837c0b961dc0de6272340f89fc.jpg",
    description: "Sweet moments, every time",
  },
];

const popularItems = [
  {
    name: "Paneer Specials",
    category: "Indian",
    image: "https://mealpractice.b-cdn.net/226441756365950976/paneer-tikka-masala-with-cumin-infused-brown-rice-and-charred-bell-pepper-salad-bquZb8rOLs.webp",
    price: "Explore menu",
  },
  {
    name: "Italian Delights",
    category: "Italian",
    image: "https://images.unsplash.com/photo-1676300184847-4ee4030409c0?auto=format&fit=crop&w=800&q=80",
    price: "Explore menu",
  },
  {
    name: "Healthy Bowls",
    category: "Healthy",
    image: "https://www.tastingtable.com/img/gallery/say-goodbye-to-soggy-salads-this-tomato-prep-trick-keeps-those-greens-crisp/intro-1752598070.jpg",
    price: "Explore menu",
  },
  {
    name: "Sweet Treats",
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1625580832911-2bf3375bbefc?auto=format&fit=crop&w=800&q=80",
    price: "Explore menu",
  },
];

const Home = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(`/menu?search=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <div className="HomePage">

      <section className="HomeTop">

        <div className="HomeGreeting">
          <span className="WelcomeLabel">GOOD FOOD. GOOD MOOD.</span>
          <h1>What are you craving today?</h1>
          <p>Discover something delicious and make your day special.</p>
        </div>

        <form className="HomeSearch" onSubmit={handleSearch}>
          <span className="SearchIcon">⌕</span>

          <input
            type="text"
            placeholder="Search for dishes, cuisines..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">Search</button>
        </form>

      </section>

      <section className="HomeHero">

        <div className="HomeHeroContent">
          <span className="HeroBadge">YOUR FOOD JOURNEY STARTS HERE</span>

          <h2>
            Good Food, 
            <br/>
            <span> Great Moments.</span>
          </h2>

          <p>
            From your favourite comfort food to exciting new flavours,
            discover meals that make every moment delicious.
          </p>

          <Link to="/menu" className="HomeExploreBtn">
            Explore Menu <span>→</span>
          </Link>
        </div>

        <div className="HomeHeroVisual">
          <div className="HeroImageCircle">
            <img
              src="https://i.pinimg.com/736x/7d/70/9e/7d709e587224ad10c33bf797de256216.jpg"
              alt="Delicious Indian food"
            />
          </div>

          <div className="HeroFloatingCard">
            <span>✿</span>
            <div>
              <strong>Made for your cravings</strong>
              <small>Something delicious awaits!</small>
            </div>
          </div>
        </div>

      </section>

      <section className="HomeCategories">

        <div className="HomeSectionHeading">
          <div>
            <span className="SectionLabel">EXPLORE YOUR TASTE</span>
            <h2>Browse Categories</h2>
            <p>Find your favourite flavours in every category.</p>
          </div>

          <Link to="/menu" className="ViewAll">
            View All →
          </Link>
        </div>

        <div className="CategoryGrid">

          {categories.map((category) => (
            <Link
              to={`/categories/${category.name.toLowerCase()}`}
              className="HomeCategoryCard"
              key={category.name}
            >
              <div className="HomeCategoryImage">
                <img src={category.image} alt={category.name} />
              </div>

              <div className="HomeCategoryInfo">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <span>Explore →</span>
              </div>
            </Link>
          ))}

        </div>
      </section>

      <section className="SeasonalSection">

        <div className="SeasonalContent">
          <span className="SectionLabel">A LITTLE SOMETHING SPECIAL</span>

          <h2>
            Celebrate Every Season
            <br />
            With Something Delicious.
          </h2>

          <p>
            Discover exclusive seasonal treats, refreshing flavours
            and special dishes made for the moment.
          </p>

          <Link to="/seasonal-specials" className="SeasonalBtn">
            Explore Specials →
          </Link>
        </div>

        <div className="SeasonalVisual">
          <img src={Seasonal} alt="Seasonal sweet treats" />
          <span className="SeasonalDecoration">✿</span>
        </div>

      </section>

      <section className="PopularSection">

        <div className="HomeSectionHeading">
          <div>
            <span className="SectionLabel">SOMETHING DELICIOUS</span>
            <h2>Popular Picks</h2>
            <p>Explore delicious options from our favourite cuisines.</p>
          </div>

          <Link to="/menu" className="ViewAll">
            View Menu →
          </Link>
        </div>

        <div className="PopularGrid">

          {popularItems.map((item) => (
            <Link
              to={`/categories/${item.category.toLowerCase()}`}
              className="PopularCard"
              key={item.name}
            >
              <div className="PopularImage">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="PopularInfo">
                <span>{item.category}</span>
                <h3>{item.name}</h3>
                <p>{item.price} →</p>
              </div>
            </Link>
          ))}

        </div>

      </section>

      <section className="HomeBottom">
        <h2>Hungry? Let's make it delicious!</h2>
        <p>Your next favourite meal is just a click away.</p>

        <Link to="/categories" className="BottomExploreBtn">
          Order Something Yummy →
        </Link>
      </section>

    </div>
  );
};

export default Home;
