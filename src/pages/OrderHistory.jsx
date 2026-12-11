
import { useSelector } from "react-redux";

function OrderHistory() {
  const orders = useSelector(
    (state) => state.orders.orders
  );

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      {orders.length === 0 ? (
        <h3>You haven't placed any orders yet.</h3>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order.id}>
              <h3>Order ID: {order.id}</h3>

              <p>
                Date: {new Date(order.date).toLocaleString()}
              </p>

              <p>Customer: {order.customer}</p>

              <p>Email: {order.email}</p>

              <p>Address: {order.address}</p>

              <p>Phone: {order.phone}</p>

              <h4>Products:</h4>

              {order.items.map((item) => (
                <p key={item.id}>
                  {item.title} × {item.quantity}
                </p>
              ))}

              <h3>
                Total: ₹{order.total.toFixed(2)}
              </h3>

              <span className="order-status">
                {order.status || "Confirmed"}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default OrderHistory;
