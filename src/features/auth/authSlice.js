
import { createSlice } from "@reduxjs/toolkit";

const savedUser = localStorage.getItem("user");

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  isAuthenticated: savedUser ? true : false,
  status: "idle",
  error: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    // Login
    login: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.status = "succeeded";
      state.error = null;

      localStorage.setItem(
        "user",
        JSON.stringify(action.payload)
      );
    },

    // Logout
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.status = "idle";

      localStorage.removeItem("user");
    }
  }
});

export const { login, logout } = authSlice.actions;

export default authSlice.reducer;
