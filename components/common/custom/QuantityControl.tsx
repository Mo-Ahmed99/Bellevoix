"use client";

import { Button } from "../shadcn/Button";

export default function QuantityControl({
  quantity,
  handleIncrement,
  handleDecrement,
}: {
  quantity: number;
  handleIncrement: () => void;
  handleDecrement: () => void;
}) {
  return (
    <div>
      <div className="flex flex-row items-center gap-2">
        <Button className="p-2 md:!p-3 lg:!p-4" onClick={handleDecrement} variant="outline">
          -
        </Button>
        <span className="text-sm sm:text-base">{quantity}</span>
        <Button className="p-2 md:!p-3 lg:!p-4" onClick={handleIncrement} variant="outline">
          +
        </Button>
      </div>
    </div>
  );
}
