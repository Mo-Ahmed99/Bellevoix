"use client";
import React from "react";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "../shadcn/Form";
import { Control, FieldValues, Path } from "react-hook-form";
import { Input } from "../shadcn/Input";

type InputTextProps<T extends FieldValues> = React.ComponentProps<"input"> & {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  description?: string;
  icon?: React.ReactNode;
  iconPlacement?: "start" | "end";
};

export default function FormTextInput<T extends FieldValues>({
  control,
  name,
  label,
  description,
  placeholder,
  type,
  icon,
  iconPlacement,
}: InputTextProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel className="font-semibold">{label}</FormLabel>}
          <FormControl>
            <Input id={label} type={type} placeholder={placeholder} icon={icon} iconPlacement={iconPlacement} {...field} />
          </FormControl>
          <FormMessage />
          {description && <FormDescription>{description}</FormDescription>}
        </FormItem>
      )}
    />
  );
}
