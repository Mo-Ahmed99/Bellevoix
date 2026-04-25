"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/common/shadcn/Form";
import { Button } from "@/components/common/shadcn/Button";
import { loginFormSchema, LoginFormSchema } from "@/utils/forms-schema";
import FormTextInput from "@/components/common/form-inputs/FormTextInput";
import FormPasswordInput from "@/components/common/form-inputs/FormPasswordInput";
import { useAppDispatch } from "@/lib/hooks";
import { openModal, selectCSRF } from "@/lib/features/session";
import { useSelector } from "react-redux";

export default function LoginForm() {
  // ** Hooks
  const dispatch = useAppDispatch();
  const csrfToken = useSelector(selectCSRF);

  const form = useForm<LoginFormSchema>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: LoginFormSchema) {
    await fetch("/api/login", {
      method: "POST",
      body: JSON.stringify({ ...values, csrfToken }),
    });
  }

  const handleClick = () => {
    dispatch(openModal("forget-password"));
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={`w-full flex flex-col gap-2`}>
        <div className="flex flex-col gap-4">
          <FormTextInput control={form.control} name="email" placeholder="elon@tesla.com" label="Email" />
          <FormPasswordInput control={form.control} name="password" placeholder="Password" label="Password" />
        </div>

        <div className="flex flex-row justify-end">
          <Button onClick={handleClick} className="align-right" variant="link" size="sm">
            Forget Password?
          </Button>
        </div>

        <Button type="submit">
          LOGIN <span className="icon-[mdi-light--arrow-right] w-[20px] h-[20px]"></span>
        </Button>
      </form>
    </Form>
  );
}
