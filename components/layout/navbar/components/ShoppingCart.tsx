"use client";

import Link from "next/link";
import { selectCart } from "@/lib/features/user";
import { useSelector } from "react-redux";
import { Badge } from "@/components/common/shadcn/Badge";

export default function ShoppingCart() {
  const cart = useSelector(selectCart);

  return (
    <Link
      href="/cart"
      className="relative border-primary border-1 w-[35px] h-[35px] md:w-[40px] md:h-[40px] flex flex-row justify-center items-center rounded-full transition delay-50 duration-300 ease-in-out hover:scale-110"
    >
      <span className="icon-[iconoir--cart] h-[17px] w-[17px] md:h-[20px] md:w-[20px]"></span>
      {cart && <Badge className="bg-primary text-white rounded-full absolute -top-2 -right-2 text-[10px]  font-light">{cart?.items.length}</Badge>}
    </Link>
  );
}
