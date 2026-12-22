import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import AcousticCursor from "@/components/AcousticCursor";
import TelemetryRail from "@/components/TelemetryRail";
import KineticMarquee from "@/components/KineticMarquee";
import WaveformDivider from "@/components/WaveformDivider";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <AcousticCursor />
      <TelemetryRail />

      <main className="relative">
        <HeroSection />
        <KineticMarquee />
        <AboutSection />
        <WaveformDivider label="ACOUSTIC SIGNAL // TRANSIENT TELEMETRY" />
        <ProjectsSection />
        <WaveformDivider label="PHONONIC AUDIT // RESONANCE SPECTRUM" />
        <SkillsSection />
        <ContactSection />
      </main>
    </SmoothScrollProvider>
  );
}
