import Image from "next/image";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../shadcn/Form";
import { Control, FieldValues, Path } from "react-hook-form";
import { useRef, useState } from "react";
import { Input } from "../shadcn/Input";

type InputImagesProps<TFieldValues extends FieldValues> = React.ComponentProps<"input"> & {
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  label: string;
  imagePreviews?: string[];
};

export default function FormImagesInput<TFieldValues extends FieldValues>({
  control,
  name,
  label,

  ...props
}: InputImagesProps<TFieldValues>) {
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleClick = () => {
    fileInputRef.current?.click(); // Trigger file input click
  };

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {/* Previews */}
          {imagePreviews && imagePreviews.length > 0 && (
            <div className="flex flex-row gap-2 overflow-x-auto mb-2">
              {imagePreviews.map((src, index) => (
                <Image key={index} src={src} width={80} height={80} alt={`Preview ${index}`} className="w-16 h-16 object-cover border rounded-md" />
              ))}
            </div>
          )}
          <FormLabel className="font-semibold">{label}</FormLabel>
          <FormControl>
            <div>
              {/* Hidden file input */}
              <Input
                id={label}
                ref={(e) => {
                  field.ref(e);
                  fileInputRef.current = e;
                }}
                className="hidden"
                type="file"
                onChange={(e) => {
                  const files = e.target.files;
                  if (!files) return;

                  // Notify react-hook-form about the change
                  field.onChange(files);

                  // Filter only image files
                  const validImages = Array.from(files).filter((file) => file.type.startsWith("image/"));

                  // Create preview URLs for valid images
                  const previewUrls = validImages.map((file) => URL.createObjectURL(file));

                  setImagePreviews(previewUrls);
                }}
                multiple={props.multiple}
                accept={props.accept}
              />

              {/* Styled custom trigger */}
              <div
                onClick={handleClick}
                className="cursor-pointer border border-dashed border-gray-400 rounded-md p-4 flex flex-col items-center justify-center hover:bg-gray-100 transition"
              >
                <span className="icon-[ion--images-outline] w-[83px] h-[83px]"></span>
                <p className="text-sm text-gray-600">Click to upload images</p>
              </div>
            </div>
          </FormControl>

          <FormMessage />
        </FormItem>
      )}
    />
  );
}
