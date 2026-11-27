import { createSlice } from "@reduxjs/toolkit";
import type { UserState } from "./userTypes.ts";

const initialState: UserState = {
  _id: null,
  firstName: null,
  lastName: null,
  email: null,
  phone: null,
  addresses: [],
  isAuthenticated: false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      Object.assign(state, action.payload);
      state.isAuthenticated = true;
    },
    clearUser: () => initialState,
  },
});

export const { setUser, clearUser } = userSlice.actions;

export default userSlice.reducer;
