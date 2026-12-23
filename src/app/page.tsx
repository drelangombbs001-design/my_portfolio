import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SignalLab from "@/components/SignalLab";
import ProjectsSection from "@/components/ProjectsSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import JourneySection from "@/components/JourneySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#05080F] text-slate-100">
      {/* Subtle fixed precision circuit grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-circuit-grid opacity-70 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_80%)]"
      />

      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <SignalLab />
        <ProjectsSection />
        <CapabilitiesSection />
        <JourneySection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
