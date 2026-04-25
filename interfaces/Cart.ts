import { Product } from "./Product";

export interface CartProduct extends Product {
  quantity: number;
}

export interface Cart {
  items: CartProduct[];
}
