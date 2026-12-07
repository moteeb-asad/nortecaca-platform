"use client";

import { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { getButtonClasses } from "@/src/components/ui/Button";
import { cn } from "@/src/lib/cn";

// Submit button. It disables itself while the form's action is running.
export default function FormButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        getButtonClasses(),
        "cursor-pointer disabled:cursor-not-allowed disabled:opacity-60",
        className,
      )}
    >
      {pending ? "Sending..." : children}
    </button>
  );
}
