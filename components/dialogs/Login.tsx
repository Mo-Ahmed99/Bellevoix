"use client";
import { Button } from "@/components/common/shadcn/Button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/common/shadcn/Dialog";
import LoginForm from "@/components/forms/LoginForm";
import { closeModal, openModal, selectModal } from "@/lib/features/session";
import { useAppDispatch } from "@/lib/hooks";
import { useSelector } from "react-redux";
import Logo from "../common/custom/Logo";

export default function Login() {
  // ** Context
  const currentModal = useSelector(selectModal);
  const dispatch = useAppDispatch();

  return (
    <Dialog
      open={currentModal === "login"}
      onOpenChange={() => {
        dispatch(closeModal());
      }}
    >
      <DialogContent className="min-w-[300px]">
        <DialogHeader>
          <DialogTitle className="flex flex-col items-center gap-3">
            <Logo />
            Welcome Back
          </DialogTitle>
        </DialogHeader>
        <LoginForm />
        <DialogFooter className="flex flex-col justify-center items-center">
          <div className="w-full flex flex-row justify-center items-center gap-1">
            <span className="text-[14px] min-[400px]:text-[16px] font-semibold">Don&apos;t have an account?</span>
            <Button
              onClick={() => {
                dispatch(openModal("signup"));
              }}
              className="!px-0"
              size="sm"
              variant="link"
            >
              Create account
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
