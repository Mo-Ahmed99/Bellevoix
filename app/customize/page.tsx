import PageContainer from "@/components/layout/containers/PageContainer";
import SectionContainer from "@/components/layout/containers/SectionContainer";
import Wrapper from "@/components/pages/customize/Wrapper";

export default function Home() {
  return (
    <PageContainer>
      <SectionContainer backgroundColor="white">
        <Wrapper />
      </SectionContainer>
    </PageContainer>
  );
}
