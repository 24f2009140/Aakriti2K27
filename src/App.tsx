import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ComicIntro } from './components/ComicIntro';
import { ContactFooter } from './components/ContactFooter';
import { CoordinatorsSection } from './components/CoordinatorsSection';
import { DatesSection } from './components/DatesSection';
import { EventsSection } from './components/EventsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { siteConfig } from './config/siteConfig';

function shouldShowIntroInitially(): boolean {
  try {
    return sessionStorage.getItem(siteConfig.intro.sessionStorageKey) !== '1';
  } catch {
    return true;
  }
}

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(shouldShowIntroInitially);
  const [introRunId, setIntroRunId] = useState<number>(0);

  const handleIntroComplete = useCallback(() => {
    try {
      sessionStorage.setItem(siteConfig.intro.sessionStorageKey, '1');
    } catch {
      // ignore storage errors
    }
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setIntroRunId((id) => id + 1);
    setShowIntro(true);
  }, []);

  return (
    <>
      {showIntro && (
        <ComicIntro key={introRunId} onComplete={handleIntroComplete} />
      )}

      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <DatesSection />
        <EventsSection />
        <CoordinatorsSection />
      </main>

      <ContactFooter onReplayIntro={handleReplayIntro} />
    </>
  );
}

export default App;
