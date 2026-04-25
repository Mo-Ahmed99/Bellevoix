import PageContainer from "@/components/layout/containers/PageContainer";
import SectionContainer from "@/components/layout/containers/SectionContainer";
import AvailablePaymentMethods from "@/components/pages/cart/AvailablePaymentMethods";
import MyCart from "@/components/pages/cart/MyCart";
import OrderSummary from "@/components/pages/cart/OrderSummary";
import RelatedProducts from "@/components/pages/cart/RelatedProducts";

function page() {
  return (
    <PageContainer>
      <SectionContainer extraClassName="pt-12" backgroundColor="white">
        <div className="w-full flex flex-col lg:flex-row gap-12 justify-between">
          <MyCart />
          <div className="flex flex-col gap-8 items-start flex-1 lg:min-w-[400px] w-full">
            <OrderSummary />
            <AvailablePaymentMethods />
          </div>
        </div>
      </SectionContainer>
      <SectionContainer extraClassName="pt-12" backgroundColor="sugar">
        <RelatedProducts />
      </SectionContainer>
    </PageContainer>
  );
}

export default page;
