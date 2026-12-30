import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ComicIntro } from './components/ComicIntro';
import { ContactFooter } from './components/ContactFooter';
import { CoordinatorsSection } from './components/CoordinatorsSection';
import { DatesSection } from './components/DatesSection';
import { EventsSection } from './components/EventsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { CursorSpotlight, ScrollProgressBar } from './components/ScrollFX';
import { siteConfig } from './config/siteConfig';

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(true);

  useEffect(() => {
    try {
      sessionStorage.removeItem(siteConfig.intro.sessionStorageKey);
    } catch {
      // ignore storage errors
    }
    window.scrollTo(0, 0);
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      {/* Global CRT Scanlines & Sweep (from first design) */}
      <div className="crt-overlay" aria-hidden="true" />
      <div className="crt-sweep" aria-hidden="true" />
      <CursorSpotlight />
      <ScrollProgressBar />

      {showIntro && <ComicIntro onComplete={handleIntroComplete} />}

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <DatesSection />
        <EventsSection />
        <CoordinatorsSection />
      </main>

      <ContactFooter />
    </>
  );
}

export default App;
