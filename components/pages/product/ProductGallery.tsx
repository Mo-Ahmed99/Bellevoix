"use client";
import { Product } from "@/interfaces/Product";
import Image from "next/image";
import React, { useState } from "react";

const Gallery = ({
  product,
  selected,
  setSelected,
}: {
  product: Product;
  selected: number;
  setSelected: React.Dispatch<React.SetStateAction<number>>;
}) => {
  return (
    <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-y-auto lg:overflow-x-none h-fit lg:h-[500px] gap-2">
      {product.gallery.map((item, index) => (
        <div
          key={index}
          onClick={() => {
            setSelected(index);
          }}
          className={`shrink-0 w-[110px] h-[82px] px-4 flex flex-row justify-center items-center rounded-sm border-1 ${
            index === selected ? "border-primary" : ""
          } hover:border-primary cursor-pointer`}
        >
          <Image className="w-auto h-full border-1 rounded-sm" src={item} alt={product.name}></Image>
        </div>
      ))}
    </div>
  );
};

const ProductImage = ({ product, selected }: { product: Product; selected: number }) => {
  return (
    <div className="border-1 w-full lg:w-[500px] lg:h-[500px] flex flex-row justify-center items-center rounded-md">
      <Image className="h-full" src={product.gallery[selected]} alt={product.name}></Image>
    </div>
  );
};
export default function ProductGallery({ product }: { product: Product }) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="w-full lg:w-fit flex flex-col lg:flex-row justify-center lg:justify-start gap-4">
      <Gallery product={product} selected={selected} setSelected={setSelected} />
      <ProductImage selected={selected} product={product} />
    </div>
  );
}
