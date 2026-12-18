
// import React from "react";
import "../component/Indian.css";

const indianDishes = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    description: "Creamy tomato gravy with soft paneer cubes.",
    price: 220,
    image: "/images/paneer.jpg",
  },
  {
    id: 2,
    name: "Veg Biryani",
    description: "Aromatic basmati rice cooked with fresh vegetables.",
    price: 180,
    image: "/images/biryani.jpg",
  },
  {
    id: 3,
    name: "Masala Dosa",
    description: "Crispy dosa served with potato masala and chutney.",
    price: 120,
    image: "/images/dosa.jpg",
  },
  {
    id: 4,
    name: "Chole Bhature",
    description: "Spicy chickpeas served with fluffy bhature.",
    price: 160,
    image: "/images/chole.jpg",
  },
  {
    id: 5,
    name: "Shahi Paneer",
    description: "Rich and delicious paneer in creamy gravy.",
    price: 240,
    image: "/images/shahi-paneer.jpg",
  },
  {
    id: 6,
    name: "Dal Makhani",
    description: "Slow-cooked black lentils with buttery flavours.",
    price: 190,
    image: "/images/dal.jpg",
  },
];

function Indian() {
  const handleAddToCart = (dish) => {
    console.log("Added to cart:", dish.name);
  };

  return (
    <div className="IndianPage">
      <section className="IndianHeader">
        <p>EXPLORE INDIAN CUISINE</p>
        <h1>Authentic Indian Flavours</h1>
        <span>
          From traditional favourites to delicious classics,
          discover food made to satisfy your cravings.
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

                  <button
                    onClick={() => handleAddToCart(dish)}
                  >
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
