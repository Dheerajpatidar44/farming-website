// redux/authSlice.js example
import { createSlice } from "@reduxjs/toolkit";
import { clearStoredUser, getStoredUser, persistUser } from "../utils/authStorage";

const storedUser = getStoredUser(); // reads based on current path

const initialState = {
  user: storedUser?.role === "user" ? storedUser : null,
  admin: storedUser?.role === "admin" ? storedUser : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state, action) {
      const payload = action.payload;
      persistUser(payload); // saves to correct cookie based on role
      if (payload?.role === "admin") {
        state.admin = payload; // ← admin goes to state.admin
      } else {
        state.user = payload;  // ← user goes to state.user
      }
    },
    logout(state) {
      clearStoredUser(); // clears based on current path
      if (window.location.pathname.startsWith("/admin")) {
        state.admin = null;
      } else {
        state.user = null;
      }
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
