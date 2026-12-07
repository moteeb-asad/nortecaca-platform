import FormField from "@/src/components/ui/form/FormField";
import { PhoneFieldProps } from "@/src/types/form";

export default function PhoneField({
  name,
  label,
  prefix = "+351",
  placeholder,
  required,
  error,
  defaultValue,
  maxLength,
  className,
}: PhoneFieldProps) {
  return (
    <FormField id={name} label={label} error={error} className={className}>
      {/* One bordered box holds the prefix and the number. */}
      <div className="flex items-center rounded-md border border-[#4F4F4F] bg-white focus-within:border-brand has-[[aria-invalid=true]]:border-accent">
        <span className="px-3 text-base text-[#212529]">{prefix}</span>
        <input
          id={name}
          name={name}
          type="tel"
          inputMode="tel"
          placeholder={placeholder}
          required={required}
          defaultValue={defaultValue}
          maxLength={maxLength}
          autoComplete="tel-national"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          className="w-full rounded-md bg-transparent py-1.5 pr-3 text-base text-[#212529] placeholder:text-[#4F4F4F]/20 focus:outline-none"
        />
      </div>
    </FormField>
  );
}
