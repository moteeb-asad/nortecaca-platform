"use client";

import { useActionState } from "react";
import { submitContact } from "@/src/features/contact/actions";
import { ContactFormState } from "@/src/features/contact/types";
import FormButton from "@/src/components/ui/form/FormButton";
import FormStatus from "@/src/components/ui/form/FormStatus";
import Honeypot from "@/src/components/ui/form/Honeypot";
import PhoneField from "@/src/components/ui/form/PhoneField";
import TextAreaField from "@/src/components/ui/form/TextAreaField";
import TextField from "@/src/components/ui/form/TextField";

const initialState: ContactFormState = { status: "idle" };

export default function ContactForm() {
  const [state, formAction] = useActionState(submitContact, initialState);
  const { errors, values } = state;

  return (
    <form
      action={formAction}
      noValidate
      className="relative flex flex-col gap-4"
    >
      <TextField
        name="name"
        label="Name"
        placeholder="Write your first and last name"
        autoComplete="name"
        maxLength={100}
        required
        defaultValue={values?.name}
        error={errors?.name}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <PhoneField
          name="phone"
          label="Phone"
          placeholder="910 000 000"
          maxLength={15}
          required
          defaultValue={values?.phone}
          error={errors?.phone}
        />
        <TextField
          name="email"
          label="Email"
          type="email"
          placeholder="Write your email"
          autoComplete="email"
          maxLength={254}
          required
          defaultValue={values?.email}
          error={errors?.email}
        />
      </div>

      <TextAreaField
        name="message"
        label="Message"
        placeholder="Write your message here"
        maxLength={2000}
        required
        defaultValue={values?.message}
        error={errors?.message}
      />

      <Honeypot />

      {state.status !== "idle" && state.message ? (
        <FormStatus status={state.status} message={state.message} />
      ) : null}

      <FormButton className="mt-8 px-[100px] max-md:w-full max-md:self-stretch md:self-start">
        Send
      </FormButton>
    </form>
  );
}
