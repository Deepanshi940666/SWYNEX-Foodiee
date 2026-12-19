
import { useState } from "react";
import { Link } from "react-router-dom";
import "../component/Wishlist.css";

const initialWishlist = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    category: "Indian",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600",
  },
  {
    id: 2,
    name: "Margherita Pizza",
    category: "Italian",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600",
  },
  {
    id: 3,
    name: "Avocado Veggie Salad",
    category: "Healthy",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600",
  },
  {
    id: 4,
    name: "Chocolate Brownie",
    category: "Desserts",
    price: 129,
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
  },
];

function Wishlist() {
  const [wishlist, setWishlist] = useState(initialWishlist);
  const [addedItems, setAddedItems] = useState([]);

  const handleRemove = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
    setAddedItems((prev) => prev.filter((itemId) => itemId !== id));
  };

  const handleAddToCart = (id) => {
    setAddedItems((prev) =>
      prev.includes(id) ? prev : [...prev, id]
    );
  };

  return (
    <div className="WishlistPage">
      <div className="WishlistContainer">
        <div className="WishlistHeading">
          <span>YOUR FAVOURITES</span>
          <h1>My Wishlist <span>♥</span></h1>
          <p>All the delicious things you've saved in one place.</p>
        </div>

        {wishlist.length > 0 ? (
          <div className="WishlistGrid">
            {wishlist.map((item) => (
              <div className="WishlistCard" key={item.id}>
                <button
                  className="WishlistRemove"
                  onClick={() => handleRemove(item.id)}
                  aria-label={`Remove ${item.name} from wishlist`}
                >
                  ×
                </button>

                <div className="WishlistImage">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="WishlistInfo">
                  <span className="WishlistCategory">
                    {item.category}
                  </span>

                  <h3>{item.name}</h3>

                  <div className="WishlistBottom">
                    <span className="WishlistPrice">₹{item.price}</span>

                    <button
                      className="WishlistAddBtn"
                      onClick={() => handleAddToCart(item.id)}
                    >
                      {addedItems.includes(item.id)
                        ? "ADDED ✓"
                        : "ADD TO CART +"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="WishlistEmpty">
            <div className="WishlistEmptyIcon">♡</div>
            <h2>Your wishlist is feeling lonely!</h2>
            <p>Save your favourite dishes and find them here anytime.</p>
            <Link to="/menu">Explore Menu</Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default Wishlist;
