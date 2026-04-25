"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Form } from "@/components/common/shadcn/Form";
import { Button } from "@/components/common/shadcn/Button";
import { setPasswordSchema, SetPasswordSchema } from "@/utils/forms-schema";
import FormPasswordInput from "@/components/common/form-inputs/FormPasswordInput";
import { useAppDispatch } from "@/lib/hooks";
import { openModal, selectCSRF, setSystem } from "@/lib/features/session";
import { useSelector } from "react-redux";

export default function SetPasswordForm() {
  // ** Hooks
  const dispatch = useAppDispatch();
  const csrfToken = useSelector(selectCSRF);
  console.log(csrfToken);

  const form = useForm<SetPasswordSchema>({
    resolver: zodResolver(setPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(values: SetPasswordSchema) {
    console.log(values);
    // we should call login api and login the user
    dispatch(setSystem({ message: "Your password has been set", status: "success" }));
    dispatch(openModal("system-message"));
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className={`w-full flex flex-col gap-2`}>
        <div className="flex flex-col gap-4">
          <FormPasswordInput control={form.control} name="password" placeholder="Password" label="Password" />
          <FormPasswordInput control={form.control} name="confirmPassword" placeholder="Confirm Password" label="Confirm Password" />
        </div>

        <Button type="submit">
          Submit <span className="icon-[mdi-light--arrow-right] w-[20px] h-[20px]"></span>
        </Button>
      </form>
    </Form>
  );
}
