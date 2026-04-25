import SectionContainer from "@/components/layout/containers/SectionContainer";
import React from "react";
import { products } from "@/app/products";
import ProductsContainer from "@/components/common/custom/ProductsContainer";

export default function ItemsOnSale() {
  return (
    <SectionContainer backgroundColor="white">
      <h1>Items On Sale</h1>
      <ProductsContainer products={products} />
    </SectionContainer>
  );
}
