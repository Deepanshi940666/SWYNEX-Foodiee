// import React from "react";
import "../component/Indian.css";
// import { useCart } from "../context/CartContext";

const indianDishes = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    description: "Creamy tomato gravy with soft paneer cubes.",
    price: 220,
    image:
      "https://i.pinimg.com/736x/01/ee/f7/01eef76a2ce448dfeae5ce3a6f1127ad.jpg",
  },
  {
    id: 2,
    name: "Veg Biryani",
    description: "Aromatic basmati rice cooked with fresh vegetables.",
    price: 180,
    image:
      "https://i.pinimg.com/736x/a9/59/c9/a959c9d5f125055f3cd794d814c75c8d.jpg",
  },
  {
    id: 3,
    name: "Masala Dosa",
    description: "Crispy dosa served with potato masala and chutney.",
    price: 120,
    image:
      "https://i.pinimg.com/736x/2f/e8/d5/2fe8d58a682366fb88e7fc1d3ffdafaa.jpg",
  },
  {
    id: 4,
    name: "Chole Bhature",
    description: "Spicy chickpeas served with fluffy bhature.",
    price: 160,
    image:
      "https://i.pinimg.com/736x/4a/9e/8d/4a9e8d72f5a2527ed1ef9a05f6d4ab11.jpg",
  },
  {
    id: 5,
    name: "Shahi Paneer",
    description: "Rich and delicious paneer in creamy gravy.",
    price: 240,
    image:
      "https://i.pinimg.com/736x/b1/3c/1a/b13c1a06e761addd432056f80afe350c.jpg",
  },
  {
    id: 6,
    name: "Dal Makhani",
    description: "Slow-cooked black lentils with buttery flavours.",
    price: 190,
    image:
      "https://i.pinimg.com/736x/74/09/6e/74096e7539b245ca4f90bc1de69436de.jpg",
  },
];

function Indian({ addToCart }) {
  // const handleAddToCart = (dish) => {
  //   console.log("Added to cart:", dish.name);
  // };

  return (
    <div className="IndianPage">
      <section className="IndianHeader">
        <p>EXPLORE INDIAN CUISINE</p>
        <h1>Authentic Indian Flavours</h1>
        <span>
          From traditional favourites to delicious classics, discover food made
          to satisfy your cravings.
        </span>
      </section>

      <section className="IndianMenu">
        <div className="IndianMenuTop">
          <h2>Popular Indian Dishes</h2>
          <span>{indianDishes.length} dishes</span>
        </div>

        <div className="IndianGrid">
          {indianDishes.map((dish) => (
            <div className="IndianCard" key={dish.id}>
              <div className="IndianDishImage">
                <img src={dish.image} alt={dish.name} />
              </div>

              <div className="IndianDishInfo">
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>

                <div className="IndianDishBottom">
                  <strong>₹{dish.price}</strong>

                  <button onClick={() => addToCart(dish, "Indian")}>
                    ADD +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Indian;
