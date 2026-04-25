"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/common/shadcn/Form";
import { Button } from "@/components/common/shadcn/Button";
import { forgetpasswordschema, ForgetPasswordSchema } from "@/utils/forms-schema";
import FormTextInput from "@/components/common/form-inputs/FormTextInput";
import { useAppDispatch } from "@/lib/hooks";
import { openModal, selectCSRF, setSystem } from "@/lib/features/session";
import { useSelector } from "react-redux";

export default function ForgetPasswordForm() {
  // ** Hooks
  const disptach = useAppDispatch();
  const csrfToken = useSelector(selectCSRF);

  console.log(csrfToken);

  const form = useForm<ForgetPasswordSchema>({
    resolver: zodResolver(forgetpasswordschema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(values: ForgetPasswordSchema) {
    console.log(values);
    disptach(setSystem({ message: "A password reset link has been sent to your email", status: "success" }));
    disptach(openModal("system-message"));
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={`w-full flex flex-col gap-3`}>
        <div className="flex flex-col gap-4">
          <FormTextInput
            control={form.control}
            name="email"
            description="Provide the email address associated with your account"
            placeholder="elon@tesla.com"
            label="Email"
          />
        </div>

        <Button type="submit">
          Reset Password <span className="icon-[mdi-light--arrow-right] w-[20px] h-[20px]"></span>
        </Button>
      </form>
    </Form>
  );
}
