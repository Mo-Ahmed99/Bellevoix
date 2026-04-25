import CustomLink from "@/components/common/custom/CustomLink";
import LoginButton from "@/components/common/custom/LoginButton";
import React from "react";

function DesktopLinks() {
  const links = [
    { name: "HOME", iconclassName: "icon-[mynaui--home] w-[20px] h-[20px]", href: "/" },
    {
      name: "BUY ART",
      iconclassName: "icon-[tabler--heart] w-[20px] h-[20px]",
      href: "/products/special-offer",
    },
    { name: "CUSTOMIZE", iconclassName: "icon-[streamline-freehand--design-tool-brush-ruler] w-[20px] h-[20px]", href: "/customize" },
  ];
  return (
    <div className="hidden md:flex flex-row items-center md:gap-8">
      {links.map((link, index) => (
        <CustomLink
          key={index}
          icon={<span className={link.iconclassName}></span>}
          iconPlacement="start"
          variant="link"
          extraClassName="flex flex-row items-start gap-1 text-sm md:text-base"
          href={link.href}
          name={link.name}
        />
      ))}
      <LoginButton />
    </div>
  );
}

export default DesktopLinks;
