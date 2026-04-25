"use client";
import { Button } from "@/components/common/shadcn/Button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/common/shadcn/Dialog";
import { closeModal, selectModal, selectSystem } from "@/lib/features/session";
import { useAppDispatch } from "@/lib/hooks";
import { useSelector } from "react-redux";
import Logo from "../common/custom/Logo";

export default function SystemMessage() {
  // ** Context
  const currentModal = useSelector(selectModal);
  const system = useSelector(selectSystem);
  const dispatch = useAppDispatch();

  return (
    <Dialog
      open={currentModal === "system-message"}
      onOpenChange={() => {
        dispatch(closeModal());
      }}
    >
      <DialogContent className="min-w-[300px]">
        <DialogHeader className="flex flex-col gap-4 items-center">
          <DialogTitle>
            <Logo />
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center gap-4">
          {system?.status === "success" && <span className="icon-[qlementine-icons--success-16] w-[100px] h-[100px] text-primary"></span>}
          {system?.status === "failed" && <span className="icon-[streamline-ultimate--smiley-wrong] w-[100px] h-[100px] text-primary"></span>}
          <span className="text-[16px] font-medium text-center">{system?.message}</span>
        </div>
        <DialogFooter className="flex flex-col justify-center items-center">
          <div className="w-full flex flex-row justify-center items-center gap-1">
            <Button
              className="w-full"
              onClick={() => {
                dispatch(closeModal());
              }}
              size="sm"
              variant="default"
            >
              Close
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
