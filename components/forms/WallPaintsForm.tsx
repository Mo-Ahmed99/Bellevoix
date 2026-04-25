"use client";
import FormSelectInput from "@/components/common/form-inputs/FormSelectInput";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { CustomizedProduct } from "@/interfaces/Product";
import { wallPaintsFormSchema, WallPaintsFormSchema } from "@/utils/forms-schema";
import { Form } from "@/components/common/shadcn/Form";
import { Button } from "../common/shadcn/Button";

type WallPaintsFormProps = {
  product: CustomizedProduct | null;
  setProduct: React.Dispatch<React.SetStateAction<CustomizedProduct | null>>;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  formAnimation: string;
  setFormAnimation: React.Dispatch<React.SetStateAction<string>>;
};

export default function WallPaintsForm({ product, setProduct, setCurrentStep, formAnimation, setFormAnimation }: WallPaintsFormProps) {
  const form = useForm<WallPaintsFormSchema>({
    resolver: zodResolver(wallPaintsFormSchema),
  });

  function onSubmit(values: WallPaintsFormSchema) {
    if (product) {
      setProduct({ ...product, features: values });
      setCurrentStep((prev) => prev + 1);
      setFormAnimation("slide-in-form");
    } else {
      setCurrentStep((prev) => prev - 1);
      setFormAnimation("slide-out-form");
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={`w-full flex flex-col gap-4 ${formAnimation}`}>
        <FormSelectInput
          control={form.control}
          label="Select Your Preferred Material"
          name="material"
          placeholder="Material"
          selectItems={[
            { label: "Canva", value: "canva" },
            { label: "Wood", value: "wood" },
            { label: "Paper", value: "paper" },
            { label: "Glass", value: "glass" },
            { label: "Ceramic", value: "ceramic" },
          ]}
        />
        <FormSelectInput
          control={form.control}
          label="Select The Portrait Size"
          name="size"
          placeholder="Size"
          selectItems={[
            { label: "30cm x 40cm", value: "30cm x 40cm" },
            { label: "50cm x 70cm", value: "50cm x 70cm" },
            { label: "100cm x 70cm", value: "100cm x 70cm" },
            { label: "100cm x 150cm", value: "100cm x 150cm" },
            { label: "200cm x 150cm", value: "200cm x 150cm" },
          ]}
        />
        <FormSelectInput
          control={form.control}
          label="Select The Colors Type"
          name="colorsType"
          placeholder="Colors Type"
          selectItems={[
            { label: "Aclyric", value: "aclyric" },
            { label: "Oil", value: "oil" },
            { label: "Ecoline", value: "ecoline" },
            { label: "Gouache", value: "gouache" },
            { label: "Aquarelle", value: "aquarelle" },
            { label: "Water Color", value: "waterColors" },
            { label: "Resin", value: "resin" },
          ]}
        />
        <Button type="submit">
          NEXT <span className="icon-[mdi-light--arrow-right] w-[20px] h-[20px]"></span>
        </Button>
      </form>
    </Form>
  );
}
