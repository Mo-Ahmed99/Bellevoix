"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import FormImagesInput from "@/components/common/form-inputs/FormImagesInput";
import { useEffect, useState } from "react";
import { inspirationImagesFormSchema, InspirationImagesFormSchema } from "@/utils/forms-schema";
import { CustomizedProduct } from "@/interfaces/Product";
import { Form } from "@/components/common/shadcn/Form";
import { Button } from "../common/shadcn/Button";

type InspirationFormProps = {
  product: CustomizedProduct | null;
  setProduct: React.Dispatch<React.SetStateAction<CustomizedProduct | null>>;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
  formAnimation: string;
  setFormAnimation: React.Dispatch<React.SetStateAction<string>>;
};

export default function InspirationForm({ product, setProduct, setCurrentStep, formAnimation, setFormAnimation }: InspirationFormProps) {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const form = useForm<InspirationImagesFormSchema>({
    resolver: zodResolver(inspirationImagesFormSchema),
    defaultValues: {
      inspirationImages: undefined,
    },
  });
  const watchFiles = form.watch("inspirationImages");

  async function onSubmit() {
    const links = await handleUpload();

    if (product) setProduct({ ...product, inspirationImages: links });
    setCurrentStep(0);
    setFormAnimation("slide-out-form");
  }

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;

    const formData = new FormData();
    selectedFiles.forEach((file) => formData.append("files", file)); // "files" should match backend field name

    return ["link1", "link2"];
  };

  useEffect(() => {
    if (!watchFiles || watchFiles.length === 0) return;
    setSelectedFiles(Array.from(watchFiles));
  }, [watchFiles]);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={`w-full flex flex-col gap-4 ${formAnimation}`}>
        <FormImagesInput
          control={form.control}
          name="inspirationImages"
          label="Share images that inspires your styles"
          accept="image/jpeg,image/png,image/webp"
          multiple={true}
        />
        <Button type="submit">
          NEXT <span className="icon-[mdi-light--arrow-right] w-[20px] h-[20px]"></span>
        </Button>
      </form>
    </Form>
  );
}
