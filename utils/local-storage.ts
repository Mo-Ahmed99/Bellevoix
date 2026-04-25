import { Cart } from "@/interfaces/Cart";

export const getCartFromStorage = () => {
  let cart = JSON.parse(localStorage.getItem("bellavoix_cart") ?? "null") as Cart | null;
  return cart;
};

export const updateStorageCart = (cart: Cart) => {
  localStorage.setItem("bellavoix_cart", JSON.stringify(cart));
};
