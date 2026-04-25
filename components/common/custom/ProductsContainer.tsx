import React from "react";

import ProductCard from "./ProductCard";
import { Product } from "@/interfaces/Product";

function ProductsContainer({ products, page = "" }: { products: Product[]; page?: string }) {
  const className =
    page === "cart"
      ? "w-full flex flex-col gap-2"
      : "w-full grid grid-cols-2 gap-y-8 gap-x-2 min-[500px]:grid-cols-3 min-[500px]:gap-y-4 min-[500px]:gap-x-2 lg:grid-cols-4 lg:gap-y-6 lg:gap-x-3";

  return (
    <div className={className}>
      {products.map((product) => (
        <ProductCard key={product?.id} page={page} product={product}></ProductCard>
      ))}
    </div>
  );
}

export default ProductsContainer;
