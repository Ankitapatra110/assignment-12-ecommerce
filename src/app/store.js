
import { configureStore } from "@reduxjs/toolkit";

import productReducer from "../features/products/productSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import orderReducer from "../features/orders/orderSlice";

import { loggerMiddleware } from "../utils/middleware";

// Create Redux Store
export const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: orderReducer
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware)
});

// Save Cart and Orders to localStorage
store.subscribe(() => {
  const state = store.getState();

  localStorage.setItem(
    "cart",
    JSON.stringify(state.cart.items)
  );

  localStorage.setItem(
    "orders",
    JSON.stringify(state.orders.orders)
  );
});
