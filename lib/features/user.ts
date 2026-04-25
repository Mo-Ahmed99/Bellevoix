import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { Cart, CartProduct } from "@/interfaces/Cart";
import { getCartFromStorage, updateStorageCart } from "@/utils/local-storage";

// Define a type for the slice state
interface UserState {
  id: string | null;
  length: number | null;
  cart: Cart | null;
}

// Define the initial state using that type
const initialState: UserState = {
  id: null,
  length: 0,
  cart: null,
};

export const userSlice = createSlice({
  name: "user",
  // `createSlice` will infer the state type from the `initialState` argument
  initialState,
  reducers: {
    updateLength: (state, action: PayloadAction<number>) => {
      state.length = action.payload;
    },
    updateUserInfo: (state, action: PayloadAction<UserState>) => {
      state = { ...action.payload };
    },
    createCart: (state) => {
      const cart = {
        items: [],
      };
      state.cart = cart;
      updateStorageCart(cart);
    },
    cloneCart: (state) => {
      const cart = getCartFromStorage();
      state.cart = cart;
    },
    addToCart: (state, action: PayloadAction<CartProduct>) => {
      const cart = { ...(state.cart as Cart) };
      const items = [...(state.cart as Cart).items];
      items.push(action.payload);
      cart.items = items;
      state.cart = cart;
      updateStorageCart(cart);
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      const cart = { ...(state.cart as Cart) };
      const items = [...(state.cart as Cart).items];
      items.splice(action.payload, 1);
      cart.items = items;
      state.cart = cart;
      updateStorageCart(cart);
    },
    incrementQuantity: (state, action: PayloadAction<number>) => {
      const cart = { ...(state.cart as Cart) };
      const index = action.payload;
      const items = [...(state.cart as Cart).items];
      const product = items[index];
      items[index] = { ...product, quantity: product.quantity < 5 ? product.quantity + 1 : product.quantity };
      cart.items = items;
      state.cart = cart;
      updateStorageCart(cart);
    },
    decrementQuantity: (state, action: PayloadAction<number>) => {
      const cart = { ...(state.cart as Cart) };
      const index = action.payload;
      const items = [...(state.cart as Cart).items];
      const product = items[index];
      items[index] = { ...product, quantity: product.quantity > 1 ? product.quantity - 1 : product.quantity };
      cart.items = items;
      state.cart = cart;
      updateStorageCart(cart);
    },
  },
});

export const { cloneCart, updateUserInfo, createCart, incrementQuantity, decrementQuantity, addToCart, removeFromCart } = userSlice.actions;

// Other code such as selectors can use the imported `RootState` type
export const selectCart = (state: RootState) => state.user.cart;
export const selectLen = (state: RootState) => state.user.length;

export default userSlice.reducer;
