import { SchoolHeader } from "@/components/school/SchoolHeader";
import { HeroSection } from "@/components/school/HeroSection";
import { FreedomsSection } from "@/components/school/FreedomsSection";
import { StatsSection } from "@/components/school/StatsSection";
import { ProgramsSection } from "@/components/school/ProgramsSection";
import { AdvantagesSection } from "@/components/school/AdvantagesSection";
import { CTASection } from "@/components/school/CTASection";
import { HowToJoinSection } from "@/components/school/HowToJoinSection";
import { SchoolFooter } from "@/components/school/SchoolFooter";
import { AboutSection } from "@/components/school/AboutSection";
import { NewsSection } from "@/components/school/NewsSection";
import { EventsSection } from "@/components/school/EventsSection";
import { NewsAltSection } from "@/components/school/NewsAltSection";
import { EventsAltSection } from "@/components/school/EventsAltSection";
import { ContactsSection } from "@/components/school/ContactsSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SchoolHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <StatsSection />
        <NewsSection />
        <EventsSection />
        <ContactsSection />

        <FreedomsSection />
        <ProgramsSection />
        <NewsAltSection />
        <EventsAltSection />
        <AdvantagesSection />
        <HowToJoinSection />
        <CTASection />
      </main>
      <SchoolFooter />
    </div>
  );
};

export default Index;
