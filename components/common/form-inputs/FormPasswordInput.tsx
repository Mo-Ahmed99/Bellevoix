"use client";
import React, { useState } from "react";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../shadcn/Form";
import { Input } from "@/components/common/shadcn/Input";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { Control, FieldValues, Path } from "react-hook-form";

type InputPasswordProps<T extends FieldValues> = React.ComponentProps<"input"> & {
  control: Control<T>;
  name: Path<T>;
  label: string;
};

export default function FormPasswordInput<T extends FieldValues>({ control, name, label, placeholder }: InputPasswordProps<T>) {
  const [passwordFieldType, setPasswordFieldType] = useState("password");

  const showPassword = () => {
    setPasswordFieldType("text");
  };

  const hidePassword = () => {
    setPasswordFieldType("password");
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="font-semibold">{label}</FormLabel>
          <FormControl>
            <Input
              id={label}
              type={passwordFieldType}
              placeholder={placeholder}
              icon={
                passwordFieldType === "password" ? (
                  <EyeOffIcon className="cursor-pointer" onClick={showPassword} />
                ) : (
                  <EyeIcon className="cursor-pointer" onClick={hidePassword} />
                )
              }
              iconPlacement="end"
              {...field}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
