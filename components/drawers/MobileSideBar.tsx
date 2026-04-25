"use client";
import { Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle } from "@/components/common/shadcn/Drawer";
import { useSelector } from "react-redux";
import { closeModal, selectModal } from "@/lib/features/session";
import { useAppDispatch } from "@/lib/hooks";
import { Separator } from "@/components/common/shadcn/Separator";
import MobileLinks from "../layout/sidebar/MobileLinks";
import SocialIcons from "../layout/footer/components/SocialIcons";
import PrivacyLink from "../layout/footer/components/PrivacyLink";
import TermsLink from "../layout/footer/components/TermsLink";
import Slogan from "../common/custom/Slogan";
import Logo from "../common/custom/Logo";

export default function MobileSideBar() {
  const openModal = useSelector(selectModal);
  const dispatch = useAppDispatch();

  const handleClose = () => {
    dispatch(closeModal());
  };
  return (
    <Drawer onOpenChange={handleClose} open={openModal === "mobile-menu"} direction="left">
      <DrawerContent className="md:hidden !w-3/4">
        <DrawerHeader className="flex flex-row justify-between ">
          <DrawerTitle>
            <Logo />
          </DrawerTitle>
          <DrawerClose onClick={handleClose} className="absolute top-6 right-3">
            <span className="icon-[material-symbols-light--close-rounded] text-primary w-[40px] h-[40px]"></span>
          </DrawerClose>
        </DrawerHeader>
        <Separator />
        <div className="w-full flex flex-col justify-between flex-1 items-start">
          <MobileLinks />

          <div className="w-full flex flex-col">
            <div className="flex flex-row justify-center py-4">
              <div className="w-full flex flex-col justify-center items-center">
                <TermsLink className="text-sm font-medium font-playfair underline" />
                <PrivacyLink className="text-sm font-medium font-playfair underline" />
              </div>
            </div>
            <Separator />

            <div className="flex flex-col items-center justify-center py-4 gap-3">
              <span className="text-lg font-bold font-playfair">FOLLOW US</span>
              <SocialIcons />
            </div>
          </div>
        </div>

        <Separator />
        <DrawerFooter className="font-playfair font-bold text-black">
          <Slogan />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
