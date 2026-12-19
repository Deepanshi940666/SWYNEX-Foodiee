
import { useState } from "react";
import { Link } from "react-router-dom";
import "../component/Healthy.css";

const healthyDishes = [
  {
    id: 1,
    name: "Avocado Veggie Salad",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
    description: "Fresh greens, avocado, cucumber and a light dressing.",
  },
  {
    id: 2,
    name: "Quinoa Power Bowl",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=600",
    description: "Nutritious quinoa with fresh vegetables and herbs.",
  },
  {
    id: 3,
    name: "Grilled Veggie Sandwich",
    price: 179,
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    description: "Whole wheat bread loaded with grilled vegetables.",
  },
  {
    id: 4,
    name: "Fresh Fruit Bowl",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=600",
    description: "A refreshing mix of seasonal fruits.",
  },
  {
    id: 5,
    name: "Veggie Buddha Bowl",
    price: 229,
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600",
    description: "A balanced bowl of vegetables, grains and goodness.",
  },
  {
    id: 6,
    name: "Berry Smoothie",
    price: 159,
    image:
      "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=600",
    description: "A creamy blend of berries and natural goodness.",
  },
];

function Healthy() {
  const [addedItems, setAddedItems] = useState({});

  const handleAdd = (id) => {
    setAddedItems((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  return (
    <div className="HealthyPage">
      <section className="HealthyHeader">
        <p className="HealthyTag">EAT FRESH. FEEL GOOD.</p>
        <h1>Fresh Choices, Happy You.</h1>
        <p>
          Nourish your body with fresh ingredients and delicious healthy
          meals.
        </p>
      </section>

      <section className="HealthyMenu">
        <div className="HealthySectionTitle">
          <span>MADE WITH GOODNESS</span>
          <h2>Healthy Favourites</h2>
          <p>Fresh, wholesome and full of flavour.</p>
        </div>

        <div className="HealthyGrid">
          {healthyDishes.map((item) => (
            <div className="HealthyCard" key={item.id}>
              <div className="HealthyDishImage">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="HealthyDishInfo">
                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div className="HealthyDishBottom">
                  <span>₹{item.price}</span>

                  <button onClick={() => handleAdd(item.id)}>
                    {addedItems[item.id]
                      ? `ADDED (${addedItems[item.id]})`
                      : "ADD +"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="HealthyBottom">
        <h2>Good Food, Better You.</h2>
        <p>Explore more delicious flavours at FoodieHub.</p>
        <Link to="/categories/indian">Explore Indian Cuisine</Link>
      </section>
    </div>
  );
}

export default Healthy;
