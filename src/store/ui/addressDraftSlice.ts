import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { addressDraftState, Step } from "./uiTypes";
import type { Address } from "@/types/profileTypes";

const initialState: addressDraftState = {
  step: "map",
  draft: {},
  isEditing: false,
};

const addressDraftSlice = createSlice({
  name: "addAddressDraft",
  initialState,
  reducers: {
    setStep: (state, action: PayloadAction<Step>) => {
      state.step = action.payload;
    },
    updateDraft: (state, action: PayloadAction<Partial<Address>>) => {
      Object.assign(state.draft, action.payload);
    },
    startEditing: (state, action) => {
      Object.assign(state.draft, action.payload);
      state.isEditing = true;
    },
    resetDraft: () => initialState,
  },
});

export const { setStep, updateDraft, startEditing, resetDraft } =
  addressDraftSlice.actions;

export default addressDraftSlice.reducer;
