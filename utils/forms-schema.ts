import * as z from "zod/v4";

const wallPaintsFormSchema = z.object({
  material: z.enum(["canva", "wood", "paper", "glass", "ceramic"], { error: "Please select the portrait material" }),
  size: z.enum(["30cm x 40cm", "50cm x 70cm", "100cm x 70cm", "100cm x 150cm", "200cm x 150cm"], { error: "Please select portrait size" }),
  colorsType: z.enum(["aclyric", "oil", "ecoline", "gouache", "aquarelle", "waterColors", "resin"], { error: "Please select colors type" }),
});

const inspirationImagesFormSchema = z.object({
  inspirationImages: z
    .custom<FileList>((val) => val instanceof FileList, {
      message: "Invalid input type",
    })
    .optional() // <-- makes the field optional
    .refine((fileList) => !fileList || Array.from(fileList).every((file) => ["image/jpeg", "image/png", "image/webp"].includes(file.type)), {
      message: "Only JPEG, PNG, and WEBP are allowed",
    })
    .refine((fileList) => !fileList || Array.from(fileList).every((file) => file.size <= 5_000_000), { message: "Each image must be under 5MB" }),
});

const loginFormSchema = z.object({
  email: z.email(),
  password: z.string().min(8).max(16),
});

const signupFormSchema = z.object({
  firstName: z.string().trim().nonempty({ error: "Required" }).min(2, { error: "min (2) characters" }).max(20, { error: "max (20) characters" }),
  lastName: z.string().trim().nonempty({ error: "Required" }).min(2, { error: "min (2) characters" }).max(20, { error: "max (20) characters" }),
  email: z.email().trim().toLowerCase(),
  phone: z.string().nonempty({ error: "Required" }),
  address: z.string().nonempty({ error: "Required" }).min(2, { error: "min (2) characters" }).max(100, { error: "max (100) characters" }),
  city: z.string().trim().nonempty({ error: "Required" }).min(2, { error: "min (2) characters" }).max(100, { error: "max (50) characters" }),
  state: z.string().trim().nonempty({ error: "Required" }).min(2, { error: "min (2) characters" }).max(100, { error: "max (50) characters" }),
  country: z.string().trim().nonempty({ error: "Required" }).min(2, { error: "min (2) characters" }).max(100, { error: "max (50) characters" }),
});

const forgetpasswordschema = z.object({
  email: z.email(),
});

const setPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .max(16, "Password must be less than 100 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"], // Error will be on confirmPassword field
  });

type WallPaintsFormSchema = z.infer<typeof wallPaintsFormSchema>;
type InspirationImagesFormSchema = z.infer<typeof inspirationImagesFormSchema>;
type LoginFormSchema = z.infer<typeof loginFormSchema>;
type SignupFormSchema = z.infer<typeof signupFormSchema>;
type ForgetPasswordSchema = z.infer<typeof forgetpasswordschema>;
type SetPasswordSchema = z.infer<typeof setPasswordSchema>;

export {
  wallPaintsFormSchema,
  type WallPaintsFormSchema,
  inspirationImagesFormSchema,
  type InspirationImagesFormSchema,
  loginFormSchema,
  type LoginFormSchema,
  signupFormSchema,
  type SignupFormSchema,
  forgetpasswordschema,
  type ForgetPasswordSchema,
  setPasswordSchema,
  type SetPasswordSchema,
};
