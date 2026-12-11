
import { createSlice, createSelector } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  discountPercent: 10,
  taxPercent: 5
};

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    // Add product to cart
    addToCart: (state, action) => {
      const product = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...product,
          quantity: 1
        });
      }
    },

    // Remove product from cart
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // Increase or decrease quantity
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;

      const item = state.items.find(
        (product) => product.id === id
      );

      if (item && quantity > 0) {
        item.quantity = quantity;
      }
    },

    // Clear cart
    clearCart: (state) => {
      state.items = [];
    },

    // Update discount
    setDiscount: (state, action) => {
      state.discountPercent = action.payload;
    }
  }
});

// Memoized cart calculations
const selectCartItems = (state) => state.cart.items;
const selectDiscount = (state) => state.cart.discountPercent;
const selectTax = (state) => state.cart.taxPercent;

export const selectSubtotal = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
);

export const selectDiscountAmount = createSelector(
  [selectSubtotal, selectDiscount],
  (subtotal, discount) => subtotal * discount / 100
);

export const selectTaxAmount = createSelector(
  [selectSubtotal, selectDiscount, selectTax],
  (subtotal, discount, tax) =>
    (subtotal - subtotal * discount / 100) * tax / 100
);

export const selectFinalTotal = createSelector(
  [selectSubtotal, selectDiscount, selectTax],
  (subtotal, discount, tax) => {
    const discountAmount = subtotal * discount / 100;
    const taxableAmount = subtotal - discountAmount;
    const taxAmount = taxableAmount * tax / 100;

    return taxableAmount + taxAmount;
  }
);

export const selectCartCount = createSelector(
  [selectCartItems],
  (items) =>
    items.reduce((total, item) => total + item.quantity, 0)
);

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  setDiscount
} = cartSlice.actions;

export default cartSlice.reducer;
