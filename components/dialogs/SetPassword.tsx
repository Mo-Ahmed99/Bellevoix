"use client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/common/shadcn/Dialog";
import { closeModal, openModal, selectModal } from "@/lib/features/session";
import { useAppDispatch } from "@/lib/hooks";
import { useSelector } from "react-redux";
import Logo from "../common/custom/Logo";
import SetPasswordForm from "../forms/SetPasswordForm";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

export const SetPassword = () => {
  // ** Hooks
  const dispatch = useAppDispatch();
  const currentModal = useSelector(selectModal);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const dialog = searchParams.get("dialog") ?? "";
  const userId = searchParams.get("userId") ?? "";
  const code = searchParams.get("code") ?? false;

  console.log(userId);
  console.log(code);

  useEffect(() => {
    if (dialog === "set-password") dispatch(openModal(dialog));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Dialog
      open={currentModal === "set-password"}
      onOpenChange={() => {
        dispatch(closeModal());
        router.replace(pathname);
      }}
    >
      <DialogContent className="min-w-[300px]">
        <DialogHeader>
          <DialogTitle className="flex flex-col items-center gap-3">
            <Logo />
            Set Your Password
          </DialogTitle>
        </DialogHeader>
        <SetPasswordForm />
      </DialogContent>
    </Dialog>
  );
};

export default function SetPasswordSuspended() {
  return (
    <Suspense fallback={null}>
      <SetPassword />
    </Suspense>
  );
}
