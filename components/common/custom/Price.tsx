import { Product } from "@/interfaces/Product";
import React from "react";
import { Badge } from "../shadcn/Badge";

function Price({ product }: { product: Product }) {
  const { price, discountedPrice, percentage } = product;

  return (
    <div className="flex flex-row gap-1 items-center text-[14px] min-[500px]:text-[16px]">
      <span className={`${discountedPrice ? "line-through" : ""}`}>{price}</span>
      {discountedPrice && <span className="text-red-400 font-semibold">{discountedPrice}</span>}
      <span>EGP</span>
      {percentage && <Badge className="bg-red-400 p-1">{percentage * 100}%</Badge>}
    </div>
  );
}

export default Price;
