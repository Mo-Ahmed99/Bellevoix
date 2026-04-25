import { Separator } from "@/components/common/shadcn/Separator";
import { Product } from "@/interfaces/Product";
import React from "react";

export default function ProductDescription({ product }: { product: Product }) {
  return (
    <div className="flex flex-col border-1 rounded-sm">
      <div className="px-4 py-2">
        <span className="text-black/50 font-semibold text-lg">Description</span>
      </div>
      <Separator />
      <div className="px-4 py-2">
        <span className="text-black text-base">{product.description}</span>
      </div>
    </div>
  );
}
