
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

  return (
    <div className="OrdersPage">
      <div className="OrdersContainer">

        <div className="OrdersHeading">
          <span>YOUR FOOD JOURNEY</span>
          <h1>My Orders</h1>
          <p>Keep track of your delicious moments with FoodieHub.</p>
        </div>

        {orders.length === 0 ? (
          <div className="EmptyOrders">
            <h2>No orders yet!</h2>
            <p>Your delicious food journey starts here.</p>
          </div>
        ) : (
          <div className="OrdersList">
            {orders.map((order) => {
              const status = order.orderStatus || "Pending";
              const currentLevel = getStatusLevel(status);

              return (
                <div className="OrderCard" key={order._id}>

                  <div className="OrderTop">
                    <div>
                      <span className="OrderLabel">ORDER ID</span>
                      <h3>#{order._id}</h3>

                      <p>
                        {new Date(order.createdAt).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <span className={`OrderStatus ${getStatusClass(status)}`}>
                      {status}
                    </span>
                  </div>

                  <div className="OrderDivider"></div>

                  <div className="OrderItems">
                    <h4>Order Summary</h4>

                    {order.items?.map((item, index) => (
                      <div className="OrderItem" key={item.itemId || index}>
                        <span>
                          {item.name} <small>× {item.quantity}</small>
                        </span>

                        <span>
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="OrderDivider"></div>

                  <div className="OrderPayment">
                    <div>
                      <span>Payment Method</span>
                      <p>
                        {order.paymentMethod === "COD"
                          ? "Cash on Delivery"
                          : order.paymentMethod}
                      </p>
                    </div>

                    <div className="OrderTotal">
                      <span>Total Amount</span>
                      <h3>₹{order.totalAmount}</h3>
                    </div>
                  </div>

                  <div className="OrderProgress">

                    <div className="ProgressStep active">
                      <span>✓</span>
                      <p>Order Placed</p>
                    </div>

                    <div className={`ProgressLine ${currentLevel >= 1 ? "completed" : ""}`}></div>

                    <div className={`ProgressStep ${currentLevel >= 1 ? "active" : ""}`}>
                      <span>✓</span>
                      <p>Preparing</p>
                    </div>

                    <div className={`ProgressLine ${currentLevel >= 2 ? "completed" : ""}`}></div>

                    <div className={`ProgressStep ${currentLevel >= 2 ? "active" : ""}`}>
                      <span>✓</span>
                      <p>Out for Delivery</p>
                    </div>

                    <div className={`ProgressLine ${currentLevel >= 3 ? "completed" : ""}`}></div>

                    <div className={`ProgressStep ${currentLevel >= 3 ? "active" : ""}`}>
                      <span>✓</span>
                      <p>Delivered</p>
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
