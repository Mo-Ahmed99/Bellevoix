"use client";
import { Button } from "@/components/common/shadcn/Button";
import { openModal } from "@/lib/features/session";
import { useAppDispatch } from "@/lib/hooks";

type LoginButtonProps = React.ComponentProps<typeof Button>;

export default function LoginButton({ children = "LOG IN", ...props }: LoginButtonProps) {
  const dispatch = useAppDispatch();

  return (
    <Button onClick={() => dispatch(openModal("login"))} {...props}>
      {children}
    </Button>
  );
}
