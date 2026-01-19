import { HowVidhaanWorksSection } from "./sections/HowVidhaanWorksSection";
import { ContactUsSection } from "./sections/ContactUsSection";
import { FooterSection } from "./sections/FooterSection";
import { HeroSection } from "./sections/HeroSection";
import { WordsOfTrustSection } from "./sections/WordsOfTrustSection";
import { ServicesSection } from "./sections/ServicesSection";
import { TestimonialsSection } from "./sections/FAQSection";
import { WhyUsSection } from "./sections/WhyUsSection";

export const MainHomepage = (): JSX.Element => {
  return (
    <main className="flex flex-col w-full">
      <HeroSection />
      <WhyUsSection />
      <ServicesSection />
      <HowVidhaanWorksSection />
      <WordsOfTrustSection />
      <TestimonialsSection />
      <ContactUsSection />
      <FooterSection />
    </main>
  );
};
