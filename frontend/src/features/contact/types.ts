export type ContactField = "name" | "phone" | "email" | "message";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<ContactField, string>>;
  // Sent back so the fields keep what the visitor typed after an error.
  values?: Partial<Record<ContactField, string>>;
};
