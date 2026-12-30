import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { useI18n } from "@/i18n/I18nProvider";
import { useSeo } from "@/seo/useSeo";

const Index = () => {
  const { locale } = useI18n();
  const { pathname, hash, state } = useLocation();
  useSeo(locale);

  // After switching language, keep the visitor on the same section.
  useEffect(() => {
    const place = (state as { place?: { id: string | null; offset: number } } | null)?.place;
    if (place && !hash) {
      const section = place.id ? document.getElementById(place.id) : null;
      const top = section ? window.scrollY + section.getBoundingClientRect().top - place.offset : place.offset;
      window.scrollTo({ top, behavior: "instant" });
      return;
    }
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    const el = document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
  }, [pathname, hash, state]);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
