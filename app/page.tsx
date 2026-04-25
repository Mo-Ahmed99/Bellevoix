import HomeSlider from "../components/pages/home/HomeSlider";
import HomeBanner from "../components/pages/home/HomeBanner";
import PageContainer from "../components/layout/containers/PageContainer";
import MakeItYours from "../components/pages/home/MakeItYours";
import ItemsOnSale from "../components/pages/home/ItemsOnSale";
export default function Home() {
  return (
    <PageContainer>
      <HomeBanner />
      <HomeSlider />
      <MakeItYours />
      <ItemsOnSale />
    </PageContainer>
  );
}
