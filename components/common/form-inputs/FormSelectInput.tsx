"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/common/shadcn/Select";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../shadcn/Form";
import { Control, FieldValues, Path } from "react-hook-form";

type FormSelectInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  placeholder: string;
  selectItems: { label: string; value: string }[];
};

export default function FormSelectInput<T extends FieldValues>({ control, name, label, placeholder, selectItems }: FormSelectInputProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel className="font-semibold">{label}</FormLabel>}
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <FormControl>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {selectItems.map((item, index) => (
                <SelectItem key={index} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
