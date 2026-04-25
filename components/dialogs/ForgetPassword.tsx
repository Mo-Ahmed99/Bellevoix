"use client";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/common/shadcn/Dialog";
import { closeModal, openModal, selectModal } from "@/lib/features/session";
import { useAppDispatch } from "@/lib/hooks";
import { useSelector } from "react-redux";
import Logo from "../common/custom/Logo";
import ForgetPasswordForm from "../forms/ForgetPasswordForm";

export default function ForgetPassword() {
  // ** Context
  const currentModal = useSelector(selectModal);
  const dispatch = useAppDispatch();

  return (
    <Dialog
      open={currentModal === "forget-password"}
      onOpenChange={() => {
        dispatch(closeModal());
      }}
    >
      <DialogContent className="min-w-[300px]">
        <span
          onClick={() => {
            dispatch(openModal("login"));
          }}
          className="cursor-pointer absolute left-3 top-5 w-[30px] h-[30px] icon-[material-symbols-light--arrow-back]"
        ></span>
        <DialogHeader>
          <DialogTitle className="flex flex-col items-center gap-3">
            <Logo />
            Password Reset
          </DialogTitle>
        </DialogHeader>
        <ForgetPasswordForm />
      </DialogContent>
    </Dialog>
  );
}
