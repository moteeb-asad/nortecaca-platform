import Hero from "@/src/features/home/components/Hero";
import PartnerCtaSection from "@/src/features/shared/components/PartnerCtaSection";
import AboutSection from "@/src/features/home/components/AboutSection";

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <PartnerCtaSection />
    </>
  );
}
