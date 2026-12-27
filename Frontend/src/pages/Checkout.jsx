
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../component/Checkout.css";

const API = "http://localhost:3000";

function Checkout() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [cart, setCart] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [addressIndex, setAddressIndex] = useState(0);

  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");

  // Fetch profile and cart
  useEffect(() => {
    let isMounted = true;

    const fetchCheckoutData = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [profileResponse, cartResponse] = await Promise.all([
          fetch(`${API}/api/profile`, { headers }),
          fetch(`${API}/api/cart`, { headers }),
        ]);

        const profileData = await profileResponse.json();
        const cartData = await cartResponse.json();

        if (
          profileResponse.status === 401 ||
          cartResponse.status === 401
        ) {
          localStorage.removeItem("token");
          navigate("/login");
          return;
        }

        if (!profileResponse.ok || !profileData.success) {
          throw new Error(
            profileData.message || "Unable to fetch profile"
          );
        }

        if (!cartResponse.ok || !cartData.success) {
          throw new Error(
            cartData.message || "Unable to fetch cart"
          );
        }

        const user = profileData.user;
        const fetchedCart = cartData.items || [];

        if (!isMounted) return;

        setProfile(user);
        setCart(fetchedCart);

        // Calculate subtotal from actual cart items
        const calculatedSubtotal = fetchedCart.reduce(
          (total, item) =>
            total + item.price * item.quantity,
          0
        );

        setSubtotal(calculatedSubtotal);

        // Validate address
        const validAddress = (address) => {
          return (
            address &&
            ["houseNumber", "street", "area", "city", "state"].every(
              (field) =>
                typeof address[field] === "string" &&
                address[field].trim() !== ""
            ) &&
            typeof address.pincode === "string" &&
            /^\d{6}$/.test(address.pincode.trim())
          );
        };

        // Validate profile
        const profileIsComplete =
          user.profileCompleted === true &&
          typeof user.name === "string" &&
          user.name.trim() !== "" &&
          typeof user.contactNumber === "string" &&
          /^\d{10}$/.test(user.contactNumber) &&
          Array.isArray(user.addresses) &&
          user.addresses.length > 0 &&
          user.addresses.every(validAddress);

        if (!profileIsComplete) {
          alert(
            "Please complete your profile before placing an order."
          );

          navigate("/profile");
          return;
        }

      } catch (err) {
        if (isMounted) {
          setError(err.message || "Something went wrong");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchCheckoutData();

    return () => {
      isMounted = false;
    };
  }, [navigate]);

  // Place COD order
  const handlePlaceOrder = async () => {
    if (placingOrder) return;

    if (!cart.length) {
      setError("Your cart is empty.");
      return;
    }

    if (!profile || !profile.addresses?.[addressIndex]) {
      setError("Please select a valid delivery address.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to place this COD order?"
    );

    if (!confirmed) return;

    try {
      setPlacingOrder(true);
      setError("");

      const response = await fetch(`${API}/api/orders/place`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          addressIndex,
        }),
      });

      const data = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }

      if (response.status === 403 && data.profileIncomplete) {
        alert("Please complete your profile before ordering.");
        navigate("/profile");
        return;
      }

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to place order"
        );
      }

      // Backend clears cart after successful order placement
      setCart([]);
      setSubtotal(0);

      alert("Your order has been placed successfully!");

      navigate("/orders");

    } catch (err) {
      setError(err.message || "Unable to place order");
    } finally {
      setPlacingOrder(false);
    }
  };

  // Loading
  if (loading) {
    return (
      <div className="checkout-message">
        Loading checkout...
      </div>
    );
  }

  // Error
  if (error && !profile) {
    return (
      <div className="checkout-message">
        <p>{error}</p>

        <button onClick={() => navigate("/cart")}>
          Back to Cart
        </button>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="checkout-container">
      <h1>Checkout</h1>

      <p className="checkout-subtitle">
        Review your order before confirming.
      </p>

      {/* Delivery Address */}
      <section className="checkout-section">
        <h2>Delivery Address</h2>

        <select
          value={addressIndex}
          onChange={(e) =>
            setAddressIndex(Number(e.target.value))
          }
        >
          {profile.addresses.map((address, index) => (
            <option key={index} value={index}>
              {address.houseNumber}, {address.area},{" "}
              {address.city}
            </option>
          ))}
        </select>

        <div className="selected-address">
          <p>
            <strong>{profile.name}</strong>
          </p>

          <p>{profile.contactNumber}</p>

          <p>
            {profile.addresses[addressIndex]?.houseNumber},{" "}
            {profile.addresses[addressIndex]?.street},{" "}
            {profile.addresses[addressIndex]?.area}
          </p>

          <p>
            {profile.addresses[addressIndex]?.city},{" "}
            {profile.addresses[addressIndex]?.state} -{" "}
            {profile.addresses[addressIndex]?.pincode}
          </p>
        </div>

        <button
          className="edit-profile-btn"
          onClick={() => navigate("/profile")}
        >
          Edit Profile / Address
        </button>
      </section>

      {/* Order Summary */}
      <section className="checkout-section">
        <h2>Order Summary</h2>

        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          cart.map((item) => (
            <div
              className="checkout-item"
              key={item.itemId}
            >
              <div>
                <h3>{item.name}</h3>
                <p>Quantity: {item.quantity}</p>
              </div>

              <strong>
                ₹{item.price * item.quantity}
              </strong>
            </div>
          ))
        )}

        <div className="checkout-total">
          <span>Total Items</span>

          <strong>
            {cart.reduce(
              (total, item) => total + item.quantity,
              0
            )}
          </strong>
        </div>

        <div className="checkout-total">
          <span>Subtotal</span>
          <strong>₹{subtotal}</strong>
        </div>

        <div className="checkout-total">
          <span>Total Amount</span>
          <strong>₹{subtotal}</strong>
        </div>
      </section>

      {/* Payment */}
      <section className="checkout-section">
        <h2>Payment Method</h2>

        <div className="cod-option">
          <span>Cash on Delivery (COD)</span>
          <span>✓</span>
        </div>
      </section>

      {/* Error Message */}
      {error && (
        <p className="checkout-error">
          {error}
        </p>
      )}

      {/* Place Order */}
      <button
        className="place-order-btn"
        onClick={handlePlaceOrder}
        disabled={placingOrder || cart.length === 0}
      >
        {placingOrder
          ? "Placing Order..."
          : `Place Order · ₹${subtotal}`}
      </button>

      {/* Back to Cart */}
      <button
        className="back-cart-btn"
        onClick={() => navigate("/cart")}
      >
        Back to Cart
      </button>
    </div>
  );
}

export default Checkout;
