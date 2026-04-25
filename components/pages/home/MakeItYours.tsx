import React from "react";
import Steps from "../customize/Steps";
import Image from "next/image";
import make_it_yours from "@/public/assets/make_it_yours.png";
import SectionContainer from "@/components/layout/containers/SectionContainer";
import CustomLink from "@/components/common/custom/CustomLink";

const MakeItYoursImage = () => {
  return (
    <div className="w-[300px] self-center flex flex-col items-center gap-4">
      <Image
        className="hidden lg:flex w-full rounded-md shadow-xl border-1 border-primary"
        src={make_it_yours}
        alt="Make It Yours - Tailored Just For You!"
      ></Image>
      <CustomLink
        extraClassName="w-full"
        href="/customize"
        name="Start Customizing Now"
        variant="default"
        icon={<span className="icon-[mdi-light--arrow-right] w-[20px] h-[20px]"></span>}
      />
    </div>
  );
};
export default function MakeItYours() {
  return (
    <SectionContainer backgroundColor="sugar">
      <h1>Make It Yours - Tailored Just For You!</h1>
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-4">
        <Steps />
        <MakeItYoursImage />
      </div>
    </SectionContainer>
  );
}
