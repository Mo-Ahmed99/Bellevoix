import PageContainer from "@/components/layout/containers/PageContainer";

import SectionContainer from "@/components/layout/containers/SectionContainer";
import ProductDetails from "@/components/pages/product/ProductDetails";
import ProductGallery from "@/components/pages/product/ProductGallery";

import home_banner_1 from "@/public/assets/home_banner_1.png";

function page() {
  const product = {
    id: 1,
    slug: "",
    category: "Wall Paintings",
    name: "Pink Rose",
    description: "Test description for rendering in website",
    image: home_banner_1,
    gallery: [home_banner_1, home_banner_1, home_banner_1, home_banner_1, home_banner_1, home_banner_1, home_banner_1],
    price: 699,
    discountedPrice: 499,
    percentage: 0.2,
  };

  return (
    <PageContainer>
      <SectionContainer extraClassName="flex flex-col lg:flex-row items-start pt-12" backgroundColor="white">
        <ProductGallery product={product} />
        <ProductDetails product={product} />
      </SectionContainer>
    </PageContainer>
  );
}

export default page;
