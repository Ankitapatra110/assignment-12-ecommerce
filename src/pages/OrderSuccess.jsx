
import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="success-page">
      <h1>🎉 Order Placed Successfully!</h1>

      <p>Thank you for shopping with ShopEasy.</p>

      <p>Your order has been confirmed.</p>

      <Link to="/orders">
        View My Orders
      </Link>

      <br />

      <Link to="/">
        Continue Shopping
      </Link>
    </div>
  );
}

export default OrderSuccess;
