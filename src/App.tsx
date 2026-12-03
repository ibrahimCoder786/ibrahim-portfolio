import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import CapabilitiesSection from "./components/CapabilitiesSection";
import ResumeSection from "./components/ResumeSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#09090B] text-[#F4F4F5] bg-architectural-grid">
      <div
        aria-hidden="true"
        className="noise-overlay pointer-events-none fixed inset-0 z-0"
      />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <ProjectsSection />
          <ExperienceSection />
          <CapabilitiesSection />
          <ResumeSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
