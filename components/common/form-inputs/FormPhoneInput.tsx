"use client";
import React from "react";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "../shadcn/Form";
import { Control, FieldValues, Path } from "react-hook-form";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import { cn } from "@/utils/cn";

type InputTextProps<T extends FieldValues> = React.ComponentProps<"input"> & {
  control: Control<T>;
  name: Path<T>;
  label: string;
  description?: string;
};

const Input = React.forwardRef<HTMLInputElement>(({ ...props }, ref) => {
  return (
    <input
      {...props}
      ref={ref}
      className={cn(
        "text-[12px] min-[425px]:text-[14px] sm:text-base file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30  flex h-9 w-full min-w-0 rounded-md  bg-transparent px-2 py-1  shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive"
      )}
    />
  );
});
Input.displayName = "Input";

export default function FormPhoneInput<T extends FieldValues>({ control, name, label, description, placeholder }: InputTextProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel className="font-semibold">{label}</FormLabel>}
          <FormControl>
            <div
              className={cn(
                "flex h-9 items-center rounded-md border border-input bg-white pl-2 text-sm ring-offset-background focus-within:ring-1 focus-within:ring-ring focus-within:ring-offset-2"
              )}
            >
              <PhoneInput inputComponent={Input} defaultCountry="EG" placeholder={placeholder} {...field} />
            </div>
          </FormControl>
          <FormMessage />
          {description && <FormDescription>{description}</FormDescription>}
        </FormItem>
      )}
    />
  );
}
