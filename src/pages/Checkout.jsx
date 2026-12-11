
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  selectFinalTotal,
  clearCart
} from "../features/cart/cartSlice";

import { placeOrder } from "../features/orders/orderSlice";

function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const items = useSelector((state) => state.cart.items);
  const user = useSelector((state) => state.auth.user);
  const total = useSelector(selectFinalTotal);

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  const [error, setError] = useState("");

  const handleCheckout = (e) => {
    e.preventDefault();

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!address.trim() || !phone.trim()) {
      setError("Please fill all delivery details.");
      return;
    }

    dispatch(
      placeOrder({
        customer: user?.name,
        email: user?.email,
        address,
        phone,
        items: [...items],
        total: total * 85
      })
    );

    dispatch(clearCart());

    navigate("/order-success");
  };

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <form onSubmit={handleCheckout}>
        {error && <p className="error">{error}</p>}

        <label>Delivery Address</label>

        <textarea
          placeholder="Enter your full address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />

        <label>Phone Number</label>

        <input
          type="tel"
          placeholder="Enter phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <h2>Order Total: ₹{(total * 85).toFixed(2)}</h2>

        <button type="submit">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;
