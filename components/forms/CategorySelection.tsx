"use client";
import { z } from "zod";
import FormSelectInput from "@/components/common/form-inputs/FormSelectInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CustomizedProduct } from "@/interfaces/Product";
import { Form } from "@/components/common/shadcn/Form";
import { Button } from "../common/shadcn/Button";

const formSchema = z.object({
  category: z.enum(["wall-paints", "ship-modeling", "accessories"], { required_error: "Please select one category" }),
});

export default function CategorySelection({
  product,
  setProduct,
  formAnimation,
  setFormAnimation,
  setCurrentStep,
}: {
  product: CustomizedProduct | null;
  setProduct: React.Dispatch<React.SetStateAction<CustomizedProduct | null>>;
  formAnimation: string;
  setFormAnimation: React.Dispatch<React.SetStateAction<string>>;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
}) {
  const categories = [
    {
      label: "Wall Paints",
      value: "wall-paints",
    },
    {
      label: "Ship Modeling",
      value: "ship-modeling",
    },
    {
      label: "Accessories",
      value: "accessories",
    },
  ];

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    if (product) setProduct({ ...product, category: values?.category });
    else setProduct({ category: values?.category, features: {} });
    setCurrentStep((prev) => prev + 1);
    setFormAnimation("slide-in-form");
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={`w-full flex flex-col gap-4 ${formAnimation}`}>
        <FormSelectInput control={form.control} name="category" placeholder="Select Category" selectItems={categories} />
        <Button type="submit">
          NEXT <span className="icon-[mdi-light--arrow-right] w-[20px] h-[20px]"></span>
        </Button>
      </form>
    </Form>
  );
}
