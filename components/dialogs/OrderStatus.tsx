"use client";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/common/shadcn/Dialog";
import { closeModal, openModal, selectModal } from "@/lib/features/session";
import { useAppDispatch } from "@/lib/hooks";
import { useSelector } from "react-redux";
import Logo from "../common/custom/Logo";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";
import CustomLink from "../common/custom/CustomLink";

export const OrderStatus = () => {
  // ** Hooks
  const dispatch = useAppDispatch();
  const currentModal = useSelector(selectModal);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const dialog = searchParams.get("dialog") ?? "";
  const orderId = searchParams.get("orderId") ?? "";
  const orderStatus = searchParams.get("status") ?? null;

  useEffect(() => {
    if (dialog === "order-status" && orderStatus) dispatch(openModal(dialog));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Dialog
      open={currentModal === "order-status"}
      onOpenChange={() => {
        dispatch(closeModal());
        router.replace(pathname);
      }}
    >
      <DialogContent className="min-w-[300px]">
        <DialogHeader className="flex flex-col gap-4 items-center mb-8">
          <DialogTitle>
            <Logo />
          </DialogTitle>
        </DialogHeader>
        {orderStatus === "success" && (
          <div className="flex flex-col items-center text-center gap-4">
            <span className="icon-[emojione-monotone--shopping-bags] w-[100px] h-[100px] text-primary"></span>
            <h5>Order placed successfully</h5>
            <p className="text-[16px]">Sit back and relax. We are preparing your order</p>
          </div>
        )}
        {orderStatus === "failed" && (
          <div className="flex flex-col items-center text-center gap-4">
            <span className="icon-[streamline-freehand--shopping-bag-sad] w-[100px] h-[100px] text-primary"></span>
            <h5>Order failed</h5>
            <p className="text-[16px]">We didn&apos;t receive your order. Please click the link below and try again</p>
          </div>
        )}
        <DialogFooter className="flex flex-col justify-center items-center">
          <div className="w-full flex flex-row justify-center items-center gap-1">
            <CustomLink
              iconPlacement="end"
              href={`account/profile/orders/${orderId}`}
              name="View order details"
              icon={<span className="icon-[mdi-light--arrow-right] w-[20px] h-[20px]"></span>}
            ></CustomLink>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default function OrderStatusSuspended() {
  return (
    <Suspense fallback={null}>
      <OrderStatus />
    </Suspense>
  );
}
