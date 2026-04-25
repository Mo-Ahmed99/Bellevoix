"use client";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/common/shadcn/Dialog";
import { closeModal, openModal, selectModal } from "@/lib/features/session";
import { useAppDispatch } from "@/lib/hooks";
import { useSelector } from "react-redux";
import SignupForm from "../forms/SignupForm";
import { Button } from "../common/shadcn/Button";
import Logo from "../common/custom/Logo";

export default function Signup() {
  // ** Context
  const currentModal = useSelector(selectModal);
  const dispatch = useAppDispatch();

  return (
    <Dialog
      open={currentModal === "signup"}
      onOpenChange={() => {
        dispatch(closeModal());
      }}
    >
      <DialogContent className="min-w-[300px]">
        <DialogHeader>
          <DialogTitle className="flex flex-col items-center gap-3">
            <Logo />
            Create New Account
          </DialogTitle>
        </DialogHeader>
        <SignupForm />
        <DialogFooter className="flex flex-col justify-center items-center">
          <div className="w-full flex flex-row justify-center items-center gap-1">
            <span className="text-[14px] min-[400px]:text-[16px] font-semibold">Already have an account?</span>
            <Button
              onClick={() => {
                dispatch(openModal("login"));
              }}
              className="!px-0"
              size="sm"
              variant="link"
            >
              Login
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
