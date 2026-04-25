import CustomLink from "@/components/common/custom/CustomLink";
import LoginButton from "@/components/common/custom/LoginButton";
import { usePathname } from "next/navigation";

function MobileLinks() {
  const links = [
    { name: "HOME", iconclassName: "icon-[mynaui--home] w-[20px] h-[20px]", href: "/" },
    {
      name: "BUY ART",
      iconclassName: "icon-[tabler--heart] w-[20px] h-[20px]",
      href: "/products/special-offer",
    },
    { name: "CUSTOMIZE", iconclassName: "icon-[streamline-freehand--design-tool-brush-ruler] w-[20px] h-[20px]", href: "/customize" },
    { name: "CART", iconclassName: "icon-[iconoir--cart] h-[20px] w-[20px]", href: "/cart" },
  ];
  const pathname = usePathname();
  return (
    <div className="w-full flex flex-col gap-6">
      <div className="w-full flex flex-col items-start">
        {links.map((link, index) => (
          <div key={index} className={pathname === link.href ? "w-full bg-primary/20 border-l-4 border-primary p-1" : "w-full p-1"}>
            <CustomLink
              icon={<span className={link.iconclassName}></span>}
              iconPlacement="start"
              variant="link"
              extraClassName="flex flex-row items-start gap-1 text-base"
              href={link.href}
              name={link.name}
            />
          </div>
        ))}
      </div>
      <div className="w-full px-2">
        <LoginButton className="w-full" variant="default" size="lg" />
      </div>
    </div>
  );
}

export default MobileLinks;
