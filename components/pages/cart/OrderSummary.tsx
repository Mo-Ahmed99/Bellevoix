import { Button } from "@/components/common/shadcn/Button";
import { Separator } from "@/components/common/shadcn/Separator";
import React from "react";

export default function OrderSummary() {
  return (
    <div className="w-full flex flex-col items-start border-1 rounded-md shadow-xl">
      <div className="p-4">
        <h5>Order Summary</h5>
      </div>
      <Separator />
      <div className="p-4 w-full flex flex-col gap-4">
        <div className="w-full flex flex-row justify-between items-center gap-2">
          <span className="text-[22px] font-semibold">Subtotal</span>
          <span className="text-[18px] font-medium">500 EGP</span>
        </div>
        <div className="w-full flex flex-row justify-between items-center gap-2">
          <span className="text-[22px] font-semibold">Delivery Fees</span>
          <span className="text-[18px] font-medium">50 EGP</span>
        </div>
        <div className="w-full flex flex-row justify-between items-center gap-2">
          <span className="text-[22px] font-semibold">Total</span>
          <span className="text-[18px] font-medium">550 EGP</span>
        </div>
      </div>
      <Separator />
      <div className="flex flex-col p-4">
        <ul className="list-disc px-4">
          <li>Total price include VAT</li>
          <li className="text-red-500">Delivery fees may vary depending on your location</li>
        </ul>
      </div>
      <Separator />
      <div className="w-full p-4">
        <Button className="w-full">Go to checkout</Button>
      </div>
    </div>
  );
}
