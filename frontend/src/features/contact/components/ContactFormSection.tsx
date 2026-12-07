import ContactForm from "@/src/features/contact/components/ContactForm";

export default function ContactFormSection() {
  return (
    <section className="mb-[70px] mt-[50px]">
      <div className="mx-auto w-full max-w-[628px] px-5 sm:px-0">
        <h2 className="mb-10 text-center text-[35px] font-semibold text-brand">
          Contact
        </h2>
        <p className="mb-10 text-center text-base leading-[1.5]">
          For any question, send us a message through the form below. We
          promise to reply within 24 hours.
        </p>
        <div className="max-md:px-[10px]">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
