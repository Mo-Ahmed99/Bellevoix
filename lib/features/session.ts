import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";

// Define a type for the slice state
interface SessionState {
  modal: string | null;
  system: {
    message: string;
    status: string;
  } | null;

  csrfToken: string | null;
}

// Define the initial state using that type
const initialState: SessionState = {
  modal: null,
  system: null,
  csrfToken: null,
};

export const sessionSlice = createSlice({
  name: "session",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    openModal: (state, action: PayloadAction<string>) => {
      state.modal = action.payload;
    },
    closeModal: (state) => {
      state.modal = null;
    },
    setSystem: (state, action: PayloadAction<{ message: string; status: string }>) => {
      state.system = action.payload;
    },
    setCSRF: (state, action: PayloadAction<string>) => {
      state.csrfToken = action.payload;
    },
  },
});

export const { openModal, closeModal, setSystem, setCSRF } = sessionSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectModal = (state: RootState) => state.session.modal;
export const selectSystem = (state: RootState) => state.session.system;
export const selectCSRF = (state: RootState) => state.session.csrfToken;
export default sessionSlice.reducer;
