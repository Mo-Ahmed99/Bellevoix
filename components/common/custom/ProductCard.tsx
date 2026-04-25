import { Product } from "@/interfaces/Product";
import Image from "next/image";
import Price from "./Price";
import Link from "next/link";
import BuyAction from "./BuyAction";

const ProductImage = ({ product, page = "" }: { product: Product; page?: string }) => {
  const { image, description } = product;
  const className = page === "cart" ? "min-w-[120px] h-[120px] rounded-l-md" : "w-full !aspect-1/1 rounded-md";
  return (
    <Link href={`/product/${product.slug}`} className="flex flex-row justify-center items-center z-2">
      <Image src={image} alt={description} className={className} width={150} height={150}></Image>
    </Link>
  );
};

const ProductTitle = ({ name }: { name: string }) => {
  return <span className="text-[15px]/5 min-[450px]:text-[18px]/6 font-bold">{name.toUpperCase()}</span>;
};

const ProductCategory = ({ category }: { category: string }) => {
  return <span className="text-primary text-[12px]/5 min-[450px]:text-[14px]/5 font-semibold">{category.toUpperCase()}</span>;
};

const ProductData = ({ product, page = "" }: { product: Product; page?: string }) => {
  const { name, category } = product;
  if (page === "cart")
    return (
      <div className="flex flex-col gap-1 sm:gap-1 w-full py-2 px-3">
        <ProductTitle name={name} />
        <ProductCategory category={category} />
        <div className="flex flex-col min-[450px]:flex-row items-start min-[450px]:items-center gap-1 justify-between">
          <Price product={product} />
          <BuyAction
            cartIcon={true}
            className="w-full min-[450px]:w-fit flex flex-row justify-between min-[450px]:justify-center gap-2"
            product={product}
          ></BuyAction>
        </div>
      </div>
    );
  return (
    <div className="flex flex-1 flex-col gap-1 md:gap-2">
      <ProductTitle name={name} />
      <ProductCategory category={category} />
      <Price product={product} />
      <BuyAction cartIcon={true} className="flex flex-row justify-between" product={product}></BuyAction>
    </div>
  );
};
export default function ProductCard({ product, page = "" }: { product: Product; page?: string }) {
  const className =
    page === "cart"
      ? "relative max-h-[140px] flex flex-row rounded-md border-2 border-primary/20"
      : "relative max-w-[300px] flex flex-col gap-4 rounded-md border-2 p-3 sm:p-4 shadow-md border-primary/20";
  return (
    <div className={className}>
      <ProductImage page={page} product={product} />
      <ProductData page={page} product={product} />
      {/* {product.discountedPrice && <Image className="absolute -top-2 -left-2 w-[25%] z-3" src={special_offer_ribon} alt="discount_ribbon"></Image>} */}
    </div>
  );
}
