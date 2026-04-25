"use client";
import React, { useEffect, useState } from "react";
import { Product } from "@/interfaces/Product";
import { useAppDispatch } from "@/lib/hooks";
import { useSelector } from "react-redux";
import { addToCart, decrementQuantity, incrementQuantity, removeFromCart } from "@/lib/features/user";
import CartControl from "./CartControl";
import { RootState } from "@/lib/store";
import { getProductFromCart, getProductIndex } from "@/utils/cart";
import QuantityControl from "./QuantityControl";

export default function BuyAction({ className, cartIcon, product }: { className: string; cartIcon: boolean; product: Product }) {
  // ** Context (optimized against unnecessary renders, cart used before)
  const inCartIndex = useSelector((state: RootState) => getProductIndex(state.user.cart, product));
  const productInCart = useSelector((state: RootState) => getProductFromCart(state.user.cart, product));

  const dispatch = useAppDispatch();

  // ** State
  const [quantity, setQuantity] = useState(1);

  // ** Handlers
  const handleIncrement = () => {
    if (inCartIndex > -1) {
      dispatch(incrementQuantity(inCartIndex));
    } else {
      if (quantity < 5) {
        setQuantity((prev) => prev + 1);
      }
    }
  };
  const handleDecrement = () => {
    if (inCartIndex > -1) {
      dispatch(decrementQuantity(inCartIndex));
    } else {
      if (quantity > 0) {
        setQuantity((prev) => prev - 1);
      }
    }
  };
  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
  };
  const handleRemoveFromCart = () => {
    dispatch(removeFromCart(inCartIndex));
  };

  useEffect(() => {
    if (productInCart) {
      setQuantity(productInCart?.quantity);
    } else {
      setQuantity(1);
    }
  }, [productInCart]);

  return (
    <div className={className}>
      <QuantityControl quantity={quantity} handleIncrement={handleIncrement} handleDecrement={handleDecrement}></QuantityControl>
      <CartControl inCartIndex={inCartIndex} cartIcon={cartIcon} handleAddToCart={handleAddToCart} handleRemoveFromCart={handleRemoveFromCart} />
    </div>
  );
}
