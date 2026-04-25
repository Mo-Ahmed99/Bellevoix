"use client";
import { openModal } from "@/lib/features/session";
import { useAppDispatch } from "@/lib/hooks";

export default function MobileMenuButton() {
  const dispatch = useAppDispatch();

  const handleClick = () => {
    dispatch(openModal("mobile-menu"));
  };
  return <span onClick={handleClick} className="icon-[material-symbols-light--menu] w-[40px] h-[40px] md:hidden"></span>;
}
