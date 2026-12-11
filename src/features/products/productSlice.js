
import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
  createSelector
} from "@reduxjs/toolkit";

import axios from "axios";

// 1. Create Entity Adapter
const productsAdapter = createEntityAdapter();

// 2. Fetch products from Fake Store API
export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Failed to fetch products"
      );
    }
  },
  {
    condition: (_, { getState }) =>
      getState().products.status !== "loading"
  }
);

// 3. Initial State
const initialState = productsAdapter.getInitialState({
  status: "idle",
  error: null
});

// 4. Create Product Slice
const productSlice = createSlice({
  name: "products",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Pending State
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      // Success State
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        productsAdapter.setAll(state, action.payload);
      })

      // Error State
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload || action.error.message;
      });
  }
});

// 5. Create Entity Selectors
export const {
  selectAll: selectAllProducts,
  selectById: selectProductById,
  selectIds: selectProductIds
} = productsAdapter.getSelectors(
  (state) => state.products
);

// 6. Memoized Selector for Search, Filter and Sort
export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state, filters) => filters
  ],

  (products, filters) => {
    let result = [...products];

    // Search Products
    if (filters.search) {
      result = result.filter((product) =>
        product.title
          .toLowerCase()
          .includes(filters.search.toLowerCase())
      );
    }

    // Filter by Category
    if (filters.category !== "All") {
      result = result.filter(
        (product) =>
          product.category === filters.category
      );
    }

    // Sort Products
    if (filters.sort === "low-high") {
      result.sort((a, b) => a.price - b.price);
    }

    else if (filters.sort === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    else if (filters.sort === "name") {
      result.sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    return result;
  }
);

// 7. Export Reducer
export default productSlice.reducer;
