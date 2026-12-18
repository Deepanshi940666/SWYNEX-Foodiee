import { Link } from "react-router-dom";
import "../component/Categories.css";



import Indian from "../assets/WelcomeImages/Indian.png";
import Italian from "../assets/WelcomeImages/Italian.png";
import Healthy from "../assets/WelcomeImages/Healthy.png";
import Desserts from "../assets/WelcomeImages/cake.png";

const categories = [
  {
    id: 1,
    name: "Indian",
    description: "Traditional flavours, endless cravings.",
    image: Indian,
    color: "#F4F482",
    path: "/categories/indian",
  },
  {
    id: 2,
    name: "Italian",
    description: "A little taste of Italy.",
    image: Italian,
    color: "#F4AFAB",
    path: "/categories/italian",
  },
  {
    id: 3,
    name: "Healthy",
    description: "Fresh choices for a happy you.",
    image: Healthy,
    color: "#AB87FF",
    path: "/categories/healthy",
  },
  {
    id: 4,
    name: "Desserts",
    description: "Save room for something sweet.",
    image: Desserts,
    color: "#FAA381",
    path: "/categories/desserts",
  },
];

function Categories() {
  return (
    <div className="CategoriesPage">
      <section className="CategoriesHeader">
        <p>EXPLORE YOUR CRAVINGS</p>
        <h1>Find Your Favourite Food</h1>
        <span>
          From comforting classics to sweet little treats,
          discover something delicious.
        </span>
      </section>

      <section className="CategoriesGrid">
        {categories.map((category) => (
          <Link
            to={category.path}
            className="CategoryCard"
            key={category.id}
            style={{ backgroundColor: category.color }}
          >
            <div className="CategoryInfo">
              <h2>{category.name}</h2>
              <p>{category.description}</p>
              <span className="CategoryExplore">Explore Now →</span>
            </div>

            <div className="CategoryImage">
              <img src={category.image} alt={category.name} />
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}

export default Categories;