import { products } from "@/app/products";
import ProductsContainer from "@/components/common/custom/ProductsContainer";
import { Button } from "@/components/common/shadcn/Button";

export default function MyCart() {
  return (
    <div className="flex flex-col gap-8 items-start lg:max-w-[768px] !w-full">
      <div className="w-full flex flex-row justify-between items-center">
        <h5>My Cart</h5>
        <Button size="default" variant="outline">
          Clear Cart
        </Button>
      </div>
      <div className="w-full max-h-[500px] overflow-y-auto">
        <ProductsContainer page="cart" products={products} />
      </div>
    </div>
  );
}
