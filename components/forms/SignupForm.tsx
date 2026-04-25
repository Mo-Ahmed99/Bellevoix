"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/common/shadcn/Form";
import { signupFormSchema, SignupFormSchema } from "@/utils/forms-schema";
import FormTextInput from "@/components/common/form-inputs/FormTextInput";
// import FormPasswordInput from "@/components/forms/components/FormPasswordInput";
import FormPhoneInput from "../common/form-inputs/FormPhoneInput";
import { useAppDispatch } from "@/lib/hooks";
import { openModal, selectCSRF, setSystem } from "@/lib/features/session";
import { Button } from "../common/shadcn/Button";
import { useSelector } from "react-redux";

export default function SignupForm() {
  // ** Hooks
  const dispatch = useAppDispatch();
  const csrfToken = useSelector(selectCSRF);
  console.log(csrfToken);

  const form = useForm<SignupFormSchema>({
    resolver: zodResolver(signupFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      country: "",
    },
  });

  async function onSubmit(values: SignupFormSchema) {
    console.log(values);

    setTimeout(() => {
      dispatch(
        setSystem({
          message: `A verification link has been sent to your email. 
          Please open your email and follow the link to verify your account`,
          status: "success",
        })
      );
      dispatch(openModal("system-message"));
    }, 2000);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={`w-full flex flex-col gap-3 mt-2`}>
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2 items-start">
            <FormTextInput control={form.control} name="firstName" label="First Name" placeholder="John" />
            <FormTextInput control={form.control} name="lastName" label="Last Name" placeholder="Smith" />
          </div>
          <div className="grid grid-cols-2 gap-2 items-start">
            <FormTextInput control={form.control} name="email" label="Email" placeholder="elon@tesla.com" />
            <FormPhoneInput control={form.control} name="phone" label="Phone" placeholder="phone number" />
          </div>
          <div className="grid grid-cols-1">
            <FormTextInput control={form.control} name="address" placeholder="" label="Address" description="Street Address" />
          </div>
          <div className="grid grid-cols-3 gap-2 items-start">
            <FormTextInput control={form.control} name="city" label="City" placeholder="" />
            <FormTextInput control={form.control} name="state" label="State" placeholder="" />
            <FormTextInput control={form.control} name="country" label="country" placeholder="" />
          </div>
        </div>

        <Button type="submit">
          SIGNUP <span className="icon-[mdi-light--arrow-right] w-[20px] h-[20px]"></span>
        </Button>
      </form>
    </Form>
  );
}
