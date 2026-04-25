import * as React from "react";

import { cn } from "@/utils/cn";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  iconPlacement?: "start" | "end";
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, icon, iconPlacement = "", type, ...props }, ref) => {
  return (
    <div
      className={cn(
        "flex h-9 items-center rounded-md border border-input bg-white px-1 text-sm ring-offset-background focus-within:ring-1 focus-within:ring-ring focus-within:ring-offset-2",
        className
      )}
    >
      {iconPlacement === "start" && icon}
      <input
        {...props}
        type={type}
        ref={ref}
        className={cn(
          "text-[12px] min-[425px]:text-[14px] sm:text-base file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30  flex h-9 w-full min-w-0 rounded-md  bg-transparent px-2 py-1  shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
          className
        )}
      />
      {iconPlacement === "end" && icon}
    </div>
  );
});
Input.displayName = "Input";

export { Input };
