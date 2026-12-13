import FormField, {
  fieldInputClasses,
} from "@/src/components/ui/form/FormField";
import { TextFieldProps } from "@/src/types/form";

export default function TextField({
  name,
  label,
  type = "text",
  placeholder,
  required,
  error,
  defaultValue,
  maxLength,
  autoComplete,
  className,
}: TextFieldProps) {
  return (
    <FormField id={name} label={label} error={error} className={className}>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
        maxLength={maxLength}
        autoComplete={autoComplete}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={fieldInputClasses}
      />
    </FormField>
  );
}
