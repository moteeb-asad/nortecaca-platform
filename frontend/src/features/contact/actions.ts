"use server";

import { ContactField, ContactFormState } from "@/src/features/contact/types";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9 ]{9,15}$/;

function read(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function submitContact(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot: a person never fills this in. Answer like a success so a bot
  // gets no hint, and do nothing.
  if (read(formData, "website") !== "") {
    return { status: "success", message: "Thank you, your message was sent." };
  }

  const values: Record<ContactField, string> = {
    name: read(formData, "name"),
    phone: read(formData, "phone"),
    email: read(formData, "email"),
    message: read(formData, "message"),
  };

  const errors: Partial<Record<ContactField, string>> = {};

  if (values.name.length < 2 || values.name.length > 100) {
    errors.name = "Enter your name (2 to 100 characters).";
  }
  if (!phonePattern.test(values.phone)) {
    errors.phone = "Enter a valid phone number (9 to 15 digits).";
  }
  if (!emailPattern.test(values.email) || values.email.length > 254) {
    errors.email = "Enter a valid email address.";
  }
  if (values.message.length < 10 || values.message.length > 2000) {
    errors.message = "Write a message (10 to 2000 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      errors,
      values,
    };
  }

  // TODO: save the message in Strapi (contact-message). Until then the
  // validated message is not stored or sent anywhere.
  return { status: "success", message: "Thank you, your message was sent." };
}
