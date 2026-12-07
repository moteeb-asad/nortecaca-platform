import { FormStatusProps } from "@/src/types/form";
import { cn } from "@/src/lib/cn";

export default function FormStatus({ status, message }: FormStatusProps) {
  return (
    <p
      role={status === "error" ? "alert" : "status"}
      className={cn(
        "rounded-md px-4 py-3 text-sm",
        status === "success"
          ? "bg-green-50 text-green-800"
          : "bg-accent/10 text-accent",
      )}
    >
      {message}
    </p>
  );
}
