import { FormFieldProps } from "@/src/types/form";
import { cn } from "@/src/lib/cn";

// Label, input slot and error text. Every field component builds on this, so
// the layout and the error style live in one place.
export default function FormField({
  id,
  label,
  error,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("flex flex-col", className)}>
      <label htmlFor={id} className="mb-2 text-base text-[#212529]">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-accent">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const fieldInputClasses =
  "w-full rounded-md border border-[#4F4F4F] bg-white px-3 py-1.5 text-base text-[#212529] placeholder:text-[#4F4F4F]/20 focus:border-brand focus:outline-none aria-[invalid=true]:border-accent";
