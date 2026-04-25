import { products } from "@/app/products";
import PageContainer from "@/components/layout/containers/PageContainer";
import ProductsPagination from "@/components/pages/products/ProductsPagination";
import SectionContainer from "@/components/layout/containers/SectionContainer";
import CategoriesBar from "@/components/pages/products/CategoriesBar";
import ToolBar from "@/components/pages/products/ToolBar";
import ProductsContainer from "@/components/common/custom/ProductsContainer";

function page() {
  return (
    <PageContainer>
      <SectionContainer extraClassName="pt-12" backgroundColor="white">
        <div className="w-full gap-4 lg:gap-8 flex flex-col md:flex-row">
          <CategoriesBar />
          <div className="w-full flex flex-col gap-4">
            <ToolBar />
            <ProductsContainer products={products} />
            <ProductsPagination items={products} />
          </div>
        </div>
      </SectionContainer>
    </PageContainer>
  );
}

export default page;
