import React from "react";
import ShoppingCart from "@/components/layout/navbar/components/ShoppingCart";
import DesktopLinks from "./components/DesktopLinks";
import MobileMenuButton from "@/components/layout/navbar/components/MobileMenuButton";
import Logo from "@/components/common/custom/Logo";

export default function NavBar() {
  return (
    <div className="w-full flex flex-row justify-center shadow-[0_2px_2px_-1px_rgba(0,0,0,0.1)] bg-sugar sticky top-0 z-2">
      <div className="w-full flex flex-row items-center justify-between max-w-[1440px] pt-4 pb-3 px-2">
        <Logo />
        <div className="flex flex-row items-center gap-4 md:gap-8">
          <DesktopLinks />
          <ShoppingCart />
          <MobileMenuButton />
        </div>
      </div>
    </div>
  );
}
