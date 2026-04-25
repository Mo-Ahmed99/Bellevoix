import BuyAction from "@/components/common/custom/BuyAction";
import Price from "@/components/common/custom/Price";
import ProductDescription from "@/components/pages/product/ProductDescription";
import { Product } from "@/interfaces/Product";
import React from "react";

export default function ProductDetails({ product }: { product: Product }) {
  return (
    <div className="w-full flex flex-col items-start">
      <h1>{product.name}</h1>
      <div className="w-full flex flex-col gap-4 px-2">
        <Price product={product}></Price>
        <BuyAction cartIcon={false} className="flex flex-row justify-between" product={product}></BuyAction>
        <ProductDescription product={product} />
      </div>
    </div>
  );
}
