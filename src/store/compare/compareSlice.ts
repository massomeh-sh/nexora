import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/types/product";

const compareSlice = createSlice({
  name: "compare",
  initialState: [] as Product[],
  reducers: {
    addToCompare: (state, action: PayloadAction<Product>) => {
      const exist = state.some((p) => p._id === action.payload._id);
      if (!exist) {
        state.push(action.payload);
      }
    },
    removeFromCompare: (state, action: PayloadAction<string>) => {
      return state.filter((p) => p._id !== action.payload);
    },
  },
});

export const { addToCompare, removeFromCompare } = compareSlice.actions;

export default compareSlice.reducer;
