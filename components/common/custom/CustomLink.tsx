"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function CustomLink({
  variant = "default",
  href,
  name,
  extraClassName,
  icon,
  iconPlacement = "end",
}: {
  variant?: "default" | "secondary" | "link" | "outline";
  href: string;
  name: string;
  extraClassName?: string;
  icon?: React.ReactNode;
  iconPlacement?: string;
}) {
  const pathname = usePathname();
  const getClassName = () => {
    let className = "";
    if (variant === "default") {
      className = `bg-primary text-primary-foreground shadow-xs hover:bg-primary/90`;
    } else if (variant === "secondary") {
      className = `border-1 border-black  hover:bg-black/5 shadow-xs`;
    } else if (variant === "outline") {
      className = `border-1 border-primary  hover:bg-primary/20 shadow-xs`;
    } else if (variant === "link") {
      className = `hover:transition delay-50 duration-300 ease-in-out hover:scale-110 ${pathname === href ? `text-primary` : ""}`;
    } else {
      className = `bg-primary text-primary-foreground shadow-xs hover:bg-primary/90`;
    }

    return (
      className +
      ` rounded-md inline-flex items-center justify-center p-3 whitespace-nowrap text-[14px] sm:text-base transition-all ${extraClassName}`
    );
  };
  const className = getClassName();

  return (
    <Link className={className} href={href}>
      {iconPlacement === "start" && icon}
      {name}
      {iconPlacement === "end" && icon}
    </Link>
  );
}
