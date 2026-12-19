
import { useState } from "react";
import { Link } from "react-router-dom";
import "../component/Italian.css";

const italianDishes = [
  {
    id: 1,
    name: "Margherita Pizza",
    description: "Classic pizza topped with mozzarella, fresh basil and tomato sauce.",
    price: 249,
    image: "https://i.pinimg.com/736x/4b/9a/51/4b9a517b9eb56c03d674390ae1f8179e.jpg",
  },
  {
    id: 2,
    name: "Veggie Supreme Pizza",
    description: "Loaded with fresh vegetables, olives, cheese and Italian herbs.",
    price: 299,
    image: "https://i.pinimg.com/736x/66/8f/64/668f642b01af6e7ffa3f1ef333a018a3.jpg",
  },
  {
    id: 3,
    name: "Creamy Alfredo Pasta",
    description: "Rich and creamy white sauce pasta with herbs and parmesan.",
    price: 229,
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Arrabbiata Pasta",
    description: "Italian pasta tossed in a spicy tomato and garlic sauce.",
    price: 219,
    image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Cheesy Garlic Bread",
    description: "Freshly baked bread with garlic butter, herbs and melted cheese.",
    price: 149,
    image: "https://i.pinimg.com/736x/0c/15/0f/0c150f757a9754b2a9806f5e9beabd62.jpg",
  },
  {
    id: 6,
    name: "Classic Bruschetta",
    description: "Toasted Italian bread topped with fresh tomatoes, basil and olive oil.",
    price: 179,
    image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=800&q=80",
  },
];

const Italian = () => {
  const [addedItems, setAddedItems] = useState({});

  const handleAdd = (id) => {
    setAddedItems((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  return (
    <div className="ItalianPage">

      <section className="ItalianHeader">
        <div className="ItalianHeaderContent">
          <span className="ItalianLabel">CIAO, FOOD LOVERS!</span>

          <h1>
            A Little Taste
            <br />
            <span>Of Italy.</span>
          </h1>

          <p>
            From cheesy pizzas to creamy pastas, discover the
            beautiful flavours of Italian cuisine.
          </p>

          <Link to="/menu" className="ItalianExploreBtn">
            Explore Full Menu →
          </Link>
        </div>

        <div className="ItalianHeaderImage">
          <img
            src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=80"
            alt="Italian pasta"
          />
        </div>
      </section>

      <section className="ItalianDishes">

        <div className="ItalianSectionHeading">
          <span>MADE WITH LOVE</span>
          <h2>Italian Favourites</h2>
          <p>
            Explore our delicious collection of Italian classics.
          </p>
        </div>

        <div className="ItalianGrid">

          {italianDishes.map((dish) => (
            <div className="ItalianCard" key={dish.id}>

              <div className="ItalianDishImage">
                <img src={dish.image} alt={dish.name} />
              </div>

              <div className="ItalianDishInfo">
                <h3>{dish.name}</h3>

                <p>{dish.description}</p>

                <div className="ItalianDishBottom">
                  <strong>₹{dish.price}</strong>

                  <button
                    type="button"
                    onClick={() => handleAdd(dish.id)}
                  >
                    {addedItems[dish.id]
                      ? `ADDED (${addedItems[dish.id]})`
                      : "ADD +"}
                  </button>
                </div>
              </div>

            </div>
          ))}

        </div>
      </section>

      <section className="ItalianBottom">
        <span>BUON APPETITO!</span>
        <h2>Good Food, Italian Mood.</h2>
        <p>Every bite brings a little taste of Italy to your day.</p>

        <Link to="/categories/desserts">
          Explore Desserts →
        </Link>
      </section>

    </div>
  );
};

export default Italian;
