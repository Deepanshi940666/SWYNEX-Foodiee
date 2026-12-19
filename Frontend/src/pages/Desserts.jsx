
import { useState } from "react";
import { Link } from "react-router-dom";
import "../component/Desserts.css";

const dessertItems = [
  {
    id: 1,
    name: "Chocolate Brownie",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
    description: "Rich chocolate brownie with a soft, fudgy centre.",
  },
  {
    id: 2,
    name: "Strawberry Cheesecake",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600",
    description: "Creamy cheesecake topped with fresh strawberries.",
  },
  {
    id: 3,
    name: "Chocolate Cupcake",
    price: 99,
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=600",
    description: "A soft chocolate cupcake with creamy frosting.",
  },
  {
    id: 4,
    name: "Vanilla Ice Cream",
    price: 89,
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
    description: "Classic vanilla ice cream, smooth and refreshing.",
  },
  {
    id: 5,
    name: "Chocolate Waffles",
    price: 179,
    image:
      "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600",
    description: "Golden waffles topped with chocolate sauce.",
  },
  {
    id: 6,
    name: "Red Velvet Cake",
    price: 159,
    image:
      "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=600",
    description: "Soft red velvet layers with cream cheese frosting.",
  },
];

function Desserts() {
  const [addedItems, setAddedItems] = useState({});

  const handleAdd = (id) => {
    setAddedItems((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  return (
    <div className="DessertsPage">
      <section className="DessertsHeader">
        <p className="DessertsTag">A LITTLE BIT OF HAPPINESS</p>
        <h1>Save Room For Something Sweet.</h1>
        <p>
          Because every meal deserves a sweet and delicious ending.
        </p>
      </section>

      <section className="DessertsMenu">
        <div className="DessertsSectionTitle">
          <span>MADE FOR YOUR SWEET TOOTH</span>
          <h2>Dessert Favourites</h2>
          <p>Sweet treats that make every moment special.</p>
        </div>

        <div className="DessertsGrid">
          {dessertItems.map((item) => (
            <div className="DessertsCard" key={item.id}>
              <div className="DessertsDishImage">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="DessertsDishInfo">
                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div className="DessertsDishBottom">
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

      <section className="DessertsBottom">
        <h2>Life Is Short, Eat Dessert First!</h2>
        <p>Discover more delicious food at FoodieHub.</p>
        <Link to="/categories/indian">Explore Indian Cuisine</Link>
      </section>
    </div>
  );
}

export default Desserts;
