
import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  orders: [],
  status: "idle",
  error: null
};

const orderSlice = createSlice({
  name: "orders",
  initialState,

  reducers: {
    // Place a new order
    placeOrder: {
      reducer: (state, action) => {
        state.orders.unshift(action.payload);
        state.status = "succeeded";
        state.error = null;
      },

      prepare(orderData) {
        return {
          payload: {
            id: nanoid(),
            date: new Date().toISOString(),
            status: "Confirmed",
            ...orderData
          }
        };
      }
    },

    // Clear order history
    clearOrders: (state) => {
      state.orders = [];
    }
  }
});

export const { placeOrder, clearOrders } = orderSlice.actions;

export default orderSlice.reducer;
