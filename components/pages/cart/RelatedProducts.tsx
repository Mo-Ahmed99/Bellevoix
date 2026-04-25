"use client";

import { products } from "@/app/products";
import ProductCard from "@/components/common/custom/ProductCard";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/common/shadcn/Carousel";

export default function RelatedProducts() {
  return (
    <div className="w-full flex flex-col items-start gap-8">
      <h1 className="">Related Products</h1>
      <Carousel className="w-full flex flex-row justify-center items-center gap-1 sm:gap-2 !p-0 !m-0">
        <CarouselPrevious variant="default" />
        <CarouselContent className="!m-0 !p-0">
          {products.map((product, index) => (
            <CarouselItem className="basis-2/3 min-[400px]:basis-1/2 md:basis-1/3 lg:basis-1/4 mx-1 !pl-0" key={index}>
              <ProductCard product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNext variant="default" />
      </Carousel>
    </div>
  );
}
