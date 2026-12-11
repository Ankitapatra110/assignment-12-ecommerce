
import { useDispatch, useSelector } from "react-redux";

import {
  removeFromCart,
  updateQuantity,
  selectSubtotal,
  selectDiscountAmount,
  selectTaxAmount,
  selectFinalTotal,
  clearCart
} from "../features/cart/cartSlice";

import { Link } from "react-router-dom";

function Cart() {
  const dispatch = useDispatch();

  const items = useSelector((state) => state.cart.items);

  const subtotal = useSelector(selectSubtotal);
  const discount = useSelector(selectDiscountAmount);
  const tax = useSelector(selectTaxAmount);
  const total = useSelector(selectFinalTotal);

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {items.length === 0 ? (
        <div>
          <h2>Your cart is empty!</h2>
          <Link to="/">Continue Shopping</Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {items.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} />

                <div>
                  <h3>{item.title}</h3>

                  <p>
                    ₹{(item.price * 85).toFixed(2)}
                  </p>

                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity - 1
                          })
                        )
                      }
                      disabled={item.quantity === 1}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: item.quantity + 1
                          })
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() =>
                      dispatch(removeFromCart(item.id))
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <p>Subtotal: ₹{(subtotal * 85).toFixed(2)}</p>

            <p>Discount (10%): -₹{(discount * 85).toFixed(2)}</p>

            <p>Tax (5%): ₹{(tax * 85).toFixed(2)}</p>

            <h2>
              Total: ₹{(total * 85).toFixed(2)}
            </h2>

            <button onClick={() => dispatch(clearCart())}>
              Clear Cart
            </button>

            <Link to="/checkout">
              <button>Proceed to Checkout</button>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
