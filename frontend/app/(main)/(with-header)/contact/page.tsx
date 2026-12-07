import PageBanner from "@/src/components/ui/PageBanner";
import ContactFormSection from "@/src/features/contact/components/ContactFormSection";
import ContactInfoSection from "@/src/features/contact/components/ContactInfoSection";
import ContactSection from "@/src/features/home/components/ContactSection";

export default function ContactPage() {
  return (
    <>
      <PageBanner
        imageSrc="/assets/images/contact-banner.png"
        imageAlt="Contact us"
        title={<> Contact Us</>}
      />
      <ContactFormSection />
      <ContactInfoSection />
      <ContactSection />
    </>
  );
}
