import "../component/SeasonalSpecial.css";


const seasonalItems = [
  {
    id: 1,
    name: "Gajar Ka Halwa",
    category: "Winter Dessert",
    price: 149,
    image: "https://i.pinimg.com/1200x/56/e1/4f/56e14fb6508dfad81acb9b6bc23b2107.jpg",
    description: "Rich and warm carrot pudding topped with crunchy dry fruits."
  },
  {
    id: 2,
    name: "Creamy Carrot Soup",
    category: "Warm Soups",
    price: 129,
    image: "https://i.pinimg.com/1200x/12/51/0a/12510ad19cc7cdbc71388ab884d808b7.jpg",
    description: "A comforting bowl of creamy soup with fresh winter carrots."
  },
  {
    id: 3,
    name: "Methi Pakora",
    category: "Winter Snacks",
    price: 119,
    image: "https://i.pinimg.com/736x/48/19/b3/4819b30279a18f598fca9e3e8eb1111c.jpg",
    description: "Crispy golden fritters made with fresh seasonal fenugreek."
  },
  {
    id: 4,
    name: "Shakarkandi Chaat",
    category: "Street Food",
    price: 99,
    image: "https://i.pinimg.com/736x/20/75/be/2075be9dc182f88536a9b51c18a67cd0.jpg",
    description: "Sweet roasted potatoes tossed with tangy Indian spices."
  },
  {
    id: 5,
    name: "Makke Ki Roti & Sarson Ka Saag",
    category: "Traditional Winter Meal",
    price: 199,
    image: "https://i.pinimg.com/1200x/27/c7/41/27c7418049a6e2e429c0cb31d0779552.jpg",
    description: "Authentic Punjabi mustard greens served with warm makke ki roti and white butter."
  },
  {
    id: 6,
    name: "Til Gud Ladoo",
    category: "Festive Sweets",
    price: 89,
    image: "https://i.pinimg.com/736x/a8/af/ff/a8afff983a45fb9c7c2b0cf8fee251f6.jpg",
    description: "Traditional sesame and jaggery sweets made for winter."
  }
];


function SeasonalSpecial() {
  return (
    <div className="SeasonalPage">
      <div className="SeasonalHero">
        <span>FRESH FROM THE SEASON</span>
        <h1>
          A Taste of <span>Every Season.</span>
        </h1>
        <p>
          Discover something special with our handpicked seasonal
          favourites, made to brighten your day.
        </p>
      </div>

      <div className="SeasonalContainer">
        <div className="SeasonalHeading">
          <div>
            <span>LIMITED TIME COLLECTION</span>
            <h2>Seasonal <span>Specials</span></h2>
          </div>
          <p>Fresh flavours, happy moments.</p>
        </div>

        <div className="SeasonalGrid">
          {seasonalItems.map((item) => (
            <div className="SeasonalCard" key={item.id}>
              <div className="SeasonalImage">
                <img src={item.image} alt={item.name} />
                <span className="SeasonalTag">SEASONAL PICK</span>
              </div>

              <div className="SeasonalInfo">
                <span className="SeasonalCategory">
                  {item.category}
                </span>

                <h3>{item.name}</h3>
                <p>{item.description}</p>

                <div className="SeasonalBottom">
                  <span className="SeasonalPrice">
                    ₹{item.price}
                  </span>

                  <button className="SeasonalAddBtn">
                    + Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SeasonalSpecial;
