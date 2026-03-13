import { SchoolHeader } from "@/components/school/SchoolHeader";
import { HeroSection } from "@/components/school/HeroSection";
import { FreedomsSection } from "@/components/school/FreedomsSection";
import { StatsSection } from "@/components/school/StatsSection";
import { ProgramsSection } from "@/components/school/ProgramsSection";
import { AdvantagesSection } from "@/components/school/AdvantagesSection";
import { CTASection } from "@/components/school/CTASection";
import { HowToJoinSection } from "@/components/school/HowToJoinSection";
import { SchoolFooter } from "@/components/school/SchoolFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SchoolHeader />
      <main>
        <HeroSection />
        <FreedomsSection />
        <StatsSection />
        <ProgramsSection />
        <AdvantagesSection />
        <HowToJoinSection />
        <CTASection />
      </main>
      <SchoolFooter />
    </div>
  );
};

export default Index;
