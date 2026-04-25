import React from "react";
import TermsLink from "@/components/layout/footer/components/TermsLink";
import PrivacyLink from "@/components/layout/footer/components/PrivacyLink";
import SocialIcons from "./components/SocialIcons";
import Contact from "./components/Contact";
import Slogan from "@/components/common/custom/Slogan";

export default function Footer() {
  return (
    <div className="w-full flex flex-row justify-center bg-black text-orange font-playfair text-sm sm:text-base">
      <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-0 lg:justify-between max-w-[1440px] p-2 h-[250px] sm:h-[300px]">
        <div className="flex flex-col lg:flex-row w-full lg:w-fit items-center gap-6 lg:gap-16">
          <SocialIcons />
          <Slogan />
        </div>
        <div className="flex flex-row items-center gap-6 lg:gap-16">
          <Contact />
          <div className="flex flex-col">
            <TermsLink />
            <PrivacyLink />
          </div>
        </div>
      </div>
    </div>
  );
}
