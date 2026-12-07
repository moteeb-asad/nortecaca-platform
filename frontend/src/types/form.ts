import { ReactNode } from "react";

export type FormFieldProps = {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
  className?: string;
};

type BaseFieldProps = {
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  error?: string;
  defaultValue?: string;
  maxLength?: number;
  className?: string;
};

export type TextFieldProps = BaseFieldProps & {
  type?: "text" | "email" | "number";
  autoComplete?: string;
};

export type PhoneFieldProps = BaseFieldProps & {
  // Country prefix shown in front of the number. The number is submitted alone.
  prefix?: string;
};

export type TextAreaFieldProps = BaseFieldProps & {
  rows?: number;
};

export type FormStatusProps = {
  status: "success" | "error";
  message: string;
};
