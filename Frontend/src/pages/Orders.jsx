
import "../component/Orders.css";

function Orders({ orders = [] }) {
  const getStatusClass = (status) => {
    if (status === "Delivered") return "Delivered";
    if (status === "Out for Delivery") return "OutForDelivery";
    return "Preparing";
  };

  const getStatusLevel = (status) => {
    if (status === "Delivered") return 3;
    if (status === "Out for Delivery") return 2;
    if (status === "Preparing") return 1;
    return 0;
  };

  const getOrderNumber = (id) => {
    if (!id) return "FH-ORDER";
    return `FH-${id.slice(-6).toUpperCase()}`;
  };

  const getAddress = (order) => {
    return order.deliveryAddress || order.address || null;
  };

  return (
    <div className="OrdersPage">
      <div className="OrdersContainer">

        {/* PAGE HEADING */}
        <div className="OrdersHeading">
          <span className="OrdersEyebrow">
            YOUR FOOD JOURNEY
          </span>

          <h1>My Orders<span>.</span></h1>

          <p>
            Every order brings a little happiness to your table.
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="EmptyOrders">
            <div className="EmptyOrderIcon">♡</div>

            <h2>No orders yet!</h2>

            <p>
              Your delicious food journey starts here.
            </p>
          </div>
        ) : (
          <div className="OrdersList">

            {orders.map((order) => {
              const status = order.orderStatus || "Pending";
              const currentLevel = getStatusLevel(status);
              const address = getAddress(order);

              return (
                <div className="OrderCard" key={order._id}>

                  {/* ORDER HEADER */}
                  <div className="OrderTop">

                    <div className="OrderIdentity">
                      <span className="OrderLabel">
                        YOUR ORDER
                      </span>

                      <h3>
                        {getOrderNumber(order._id)}
                      </h3>

                      <p>
                        Placed on{" "}
                        {new Date(order.createdAt).toLocaleString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )}
                      </p>
                    </div>

                    <span
                      className={`OrderStatus ${getStatusClass(status)}`}
                    >
                      <span className="StatusDot"></span>
                      {status}
                    </span>

                  </div>

                  <div className="OrderDivider"></div>

                  {/* ORDER SUMMARY */}
                  <div className="OrderItems">

                    <div className="SectionHeading">
                      <h4>Order Summary</h4>

                      <span>
                        {order.items?.length || 0} Items
                      </span>
                    </div>

                    {order.items?.map((item, index) => (
                      <div
                        className="OrderItem"
                        key={item.itemId || index}
                      >

                        <div className="OrderItemInfo">

                          {item.image || item.imageUrl ? (
                            <img
                              src={item.image || item.imageUrl}
                              alt={item.name}
                              className="OrderFoodImage"
                            />
                          ) : (
                            <div className="OrderFoodPlaceholder">
                              🍽️
                            </div>
                          )}

                          <div className="OrderFoodDetails">
                            <h5>{item.name}</h5>

                            <p>
                              Quantity: {item.quantity}
                            </p>
                          </div>

                        </div>

                        <div className="OrderItemPrice">
                          ₹{item.price * item.quantity}
                        </div>

                      </div>
                    ))}

                  </div>

                  <div className="OrderDivider"></div>

                  {/* DELIVERY ADDRESS */}
                  <div className="DeliveryAddress">

                    <div className="AddressHeading">
                      <div className="AddressIcon">
                        <span>⌖</span>
                      </div>

                      <div>
                        <h4>Delivery Address</h4>
                        <p>Your order delivery location</p>
                      </div>
                    </div>

                    {address ? (
                      <div className="AddressDetails">

                        {address.name && (
                          <h5>{address.name}</h5>
                        )}

                        {address.houseNumber && (
                          <p>{address.houseNumber}</p>
                        )}

                        <p>
                          {[
                            address.street,
                            address.area,
                          ].filter(Boolean).join(", ")}
                        </p>

                        <p>
                          {[
                            address.city,
                            address.state,
                          ].filter(Boolean).join(", ")}
                          {address.pincode
                            ? ` - ${address.pincode}`
                            : ""}
                        </p>

                        {address.landmark && (
                          <p>Landmark: {address.landmark}</p>
                        )}

                        {address.contactNumber && (
                          <p>Phone: {address.contactNumber}</p>
                        )}

                      </div>
                    ) : (
                      <p className="AddressUnavailable">
                        Delivery address is not available for this order.
                      </p>
                    )}

                  </div>

                  <div className="OrderDivider"></div>

                  {/* PAYMENT DETAILS */}
                  <div className="OrderPayment">

                    <div className="PaymentMethod">
                      <span>PAYMENT METHOD</span>

                      <p>
                        <span className="PaymentIcon">₹</span>

                        {order.paymentMethod === "COD"
                          ? "Cash on Delivery"
                          : order.paymentMethod || "Not specified"}
                      </p>
                    </div>

                    <div className="OrderTotal">
                      <span>TOTAL AMOUNT</span>

                      <h3>₹{order.totalAmount}</h3>
                    </div>

                  </div>

                  {/* ORDER TRACKING */}
                  <div className="OrderTracking">

                    <div className="TrackingHeading">
                      <h4>Order Progress</h4>
                      <span>ORDER STATUS</span>
                    </div>

                    <div className="OrderProgress">

                      <div className="ProgressStep active">
                        <span>✓</span>
                        <p>Order Placed</p>
                      </div>

                      <div
                        className={`ProgressLine ${
                          currentLevel >= 1 ? "completed" : ""
                        }`}
                      ></div>

                      <div
                        className={`ProgressStep ${
                          currentLevel >= 1 ? "active" : ""
                        }`}
                      >
                        <span>✓</span>
                        <p>Preparing</p>
                      </div>

                      <div
                        className={`ProgressLine ${
                          currentLevel >= 2 ? "completed" : ""
                        }`}
                      ></div>

                      <div
                        className={`ProgressStep ${
                          currentLevel >= 2 ? "active" : ""
                        }`}
                      >
                        <span>✓</span>
                        <p>Out for Delivery</p>
                      </div>

                      <div
                        className={`ProgressLine ${
                          currentLevel >= 3 ? "completed" : ""
                        }`}
                      ></div>

                      <div
                        className={`ProgressStep ${
                          currentLevel >= 3 ? "active" : ""
                        }`}
                      >
                        <span>✓</span>
                        <p>Delivered</p>
                      </div>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        )}

      </div>
    </div>
  );
}

export default Orders;
