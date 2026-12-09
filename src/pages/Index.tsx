import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProcessSection from "@/components/ProcessSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import PublicationsCertifications from "@/components/PublicationsCertifications";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => (
  <>
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-signal focus:px-4 focus:py-2 focus:text-ink"
    >
      Skip to content
    </a>
    <Navbar />
    <main id="main">
      <HeroSection />
      <AboutSection />
      <ProcessSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <PublicationsCertifications />
      <ContactSection />
    </main>
    <Footer />
  </>
);

export default Index;
