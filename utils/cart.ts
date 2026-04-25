import { Cart } from "@/interfaces/Cart";
import { Product } from "@/interfaces/Product";
import { v4 as uuidv4 } from "uuid";

export function generateCartId() {
  return uuidv4();
}

export function getProductIndex(cart: Cart | null, product: Product) {
  const index = cart ? cart.items.findIndex((item) => item.id === product.id) : -1;
  return index;
}

export function getProductFromCart(cart: Cart | null, product: Product) {
  const item = cart ? cart.items.find((item) => item.id === product.id) : null;
  return item;
}
