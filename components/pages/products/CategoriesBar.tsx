"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

export default function SideBar() {
  const pathname = usePathname();
  const categories = [
    { name: "Special Offer", path: "/products/special-offer" },
    { name: "Wall Paints", path: "/products/wall-paints" },
    { name: "Ship Modeling", path: "/products/ship-modeling" },
    { name: "Accessories", path: "/products/accessories" },
  ];
  return (
    <div className="flex overflow-x-auto flex-row gap-2 md:flex-col md:gap-0">
      {categories.map((category, index) => (
        <Link
          className={`text-nowrap py-2 px-4 md:pl-4 md:pr-12 max-md:border-1 min-md:border-l-1 rounded-xl md:rounded-none ${
            pathname.includes(category.path) ? "bg-primary/20 text-primary border-primary font-semibold" : "text-black/50"
          }`}
          href={category.path}
          key={index}
        >
          {category.name}
        </Link>
      ))}
    </div>
  );
}
