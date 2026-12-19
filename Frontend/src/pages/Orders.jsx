
import "../component/Orders.css";

const orders = [
  {
    id: "FH10245",
    date: "20 Dec 2026",
    items: [
      { name: "Paneer Butter Masala", quantity: 1, price: 249 },
      { name: "Butter Naan", quantity: 2, price: 80 },
    ],
    total: 329,
    payment: "Cash on Delivery",
    status: "Out for Delivery",
  },
  {
    id: "FH10238",
    date: "18 Dec 2026",
    items: [
      { name: "Margherita Pizza", quantity: 1, price: 249 },
      { name: "Chocolate Brownie", quantity: 1, price: 129 },
    ],
    total: 378,
    payment: "Online Payment",
    status: "Delivered",
  },
  {
    id: "FH10220",
    date: "15 Dec 2026",
    items: [
      { name: "Veggie Buddha Bowl", quantity: 1, price: 229 },
      { name: "Berry Smoothie", quantity: 1, price: 159 },
    ],
    total: 388,
    payment: "Online Payment",
    status: "Delivered",
  },
];

function Orders() {
  const getStatusClass = (status) => {
    if (status === "Delivered") return "Delivered";
    if (status === "Out for Delivery") return "OutForDelivery";
    return "Preparing";
  };

  return (
    <div className="OrdersPage">
      <div className="OrdersContainer">
        <div className="OrdersHeading">
          <span>YOUR FOOD JOURNEY</span>
          <h1>My Orders</h1>
          <p>Keep track of your delicious moments with FoodieHub.</p>
        </div>

        <div className="OrdersList">
          {orders.map((order) => (
            <div className="OrderCard" key={order.id}>
              <div className="OrderTop">
                <div>
                  <span className="OrderLabel">ORDER ID</span>
                  <h3>#{order.id}</h3>
                  <p>{order.date}</p>
                </div>

                <span
                  className={`OrderStatus ${getStatusClass(order.status)}`}
                >
                  {order.status}
                </span>
              </div>

              <div className="OrderDivider"></div>

              <div className="OrderItems">
                <h4>Order Summary</h4>

                {order.items.map((item, index) => (
                  <div className="OrderItem" key={index}>
                    <span>
                      {item.name} <small>× {item.quantity}</small>
                    </span>
                    <span>₹{item.price}</span>
                  </div>
                ))}
              </div>

              <div className="OrderDivider"></div>

              <div className="OrderPayment">
                <div>
                  <span>Payment Method</span>
                  <p>{order.payment}</p>
                </div>

                <div className="OrderTotal">
                  <span>Total Amount</span>
                  <h3>₹{order.total}</h3>
                </div>
              </div>

              <div className="OrderProgress">
                <div className="ProgressStep active">
                  <span>✓</span>
                  <p>Order Placed</p>
                </div>

                <div
                  className={`ProgressLine ${
                    order.status === "Preparing" ||
                    order.status === "Out for Delivery" ||
                    order.status === "Delivered"
                      ? "completed"
                      : ""
                  }`}
                ></div>

                <div
                  className={`ProgressStep ${
                    order.status === "Preparing" ||
                    order.status === "Out for Delivery" ||
                    order.status === "Delivered"
                      ? "active"
                      : ""
                  }`}
                >
                  <span>✓</span>
                  <p>Preparing</p>
                </div>

                <div
                  className={`ProgressLine ${
                    order.status === "Out for Delivery" ||
                    order.status === "Delivered"
                      ? "completed"
                      : ""
                  }`}
                ></div>

                <div
                  className={`ProgressStep ${
                    order.status === "Out for Delivery" ||
                    order.status === "Delivered"
                      ? "active"
                      : ""
                  }`}
                >
                  <span>✓</span>
                  <p>Out for Delivery</p>
                </div>

                <div
                  className={`ProgressLine ${
                    order.status === "Delivered" ? "completed" : ""
                  }`}
                ></div>

                <div
                  className={`ProgressStep ${
                    order.status === "Delivered" ? "active" : ""
                  }`}
                >
                  <span>✓</span>
                  <p>Delivered</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Orders;
