"use client";
import React from "react";
import { Button } from "../shadcn/Button";

type BuyActionProps = {
  inCartIndex: number;
  cartIcon?: boolean;
  handleAddToCart: () => void;
  handleRemoveFromCart: () => void;
};

export default function CartControl({ inCartIndex, cartIcon = true, handleAddToCart, handleRemoveFromCart }: BuyActionProps) {
  const handleClick = () => {
    if (inCartIndex > -1) handleRemoveFromCart();
    else handleAddToCart();
  };
  return (
    <Button className="p-2 md:!p-3" onClick={handleClick} variant={inCartIndex > -1 ? "destructive" : "default"}>
      {!cartIcon && <span>{inCartIndex > -1 ? "Remove From Cart" : "Add To Cart"}</span>}
      {cartIcon && (
        <span className={`${inCartIndex > -1 ? "icon-[uiw--delete]" : "icon-[iconoir--cart]"} text-[18px] sm:text-[20px] md:text-[24px]`}></span>
      )}
    </Button>
  );
}
