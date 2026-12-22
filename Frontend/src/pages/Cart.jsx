
import { useNavigate } from "react-router-dom";
import "../components/Cart.css";

const Cart = ({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  placeOrder,
}) => {
  const navigate = useNavigate();

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryFee = cart.length > 0 ? 40 : 0;
  const grandTotal = subtotal + deliveryFee;

  const handlePlaceOrder = () => {
    const confirmed = window.confirm(
      "Are you sure you want to confirm your order?"
    );

    if (confirmed) {
      placeOrder();
      alert("Your order has been placed successfully!");
      navigate("/orders");
    }
  };

  return (
    <div className="cart-page">
      <div className="cart-heading">
        <h1>My Cart</h1>
        <p>Review your delicious choices before ordering!</p>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <h2>Your Cart is Empty!</h2>
          <p>Looks like you haven't added anything yet.</p>

          <button onClick={() => navigate("/categories")}>
            Explore Menu
          </button>
        </div>
      ) : (
        <div className="cart-container">

          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>

                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-image"
                />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>

                  <div className="quantity-control">
                    <button onClick={() => decreaseQuantity(item.id)}>
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.id)}>
                      +
                    </button>
                  </div>
                </div>

                <div className="cart-item-right">
                  <h3>₹{item.price * item.quantity}</h3>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>

              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>

            <div className="summary-row total-row">
              <span>Total</span>
              <span>₹{grandTotal}</span>
            </div>

            <div className="payment-info">
              <p>Payment Method</p>
              <strong>Cash on Delivery</strong>
            </div>

            <button
              className="checkout-btn"
              onClick={handlePlaceOrder}
            >
              Confirm Order
            </button>

            <button
              className="continue-btn"
              onClick={() => navigate("/categories")}
            >
              Continue Shopping
            </button>
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;
