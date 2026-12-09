import FormField, {
  fieldInputClasses,
} from "@/src/components/ui/form/FormField";
import { TextAreaFieldProps } from "@/src/types/form";

export default function TextAreaField({
  name,
  label,
  rows = 5,
  placeholder,
  required,
  error,
  defaultValue,
  maxLength,
  className,
}: TextAreaFieldProps) {
  return (
    <FormField id={name} label={label} error={error} className={className}>
      <textarea
        id={name}
        name={name}
        rows={rows}
        placeholder={placeholder}
        required={required}
        defaultValue={defaultValue}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={fieldInputClasses}
      />
    </FormField>
  );
}
