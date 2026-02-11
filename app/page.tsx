import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { HeroCollage } from "@/components/HeroCollage";
import { SiteHeader } from "@/components/SiteHeader";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { VideoBanner } from "@/components/VideoBanner";
import { WorkSection } from "@/components/WorkSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <SiteHeader />
      <main>
        <HeroCollage />
        <VideoBanner />
        <AboutSection />
        <WorkSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
    </div>
  );
}
