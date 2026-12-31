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
import { hackathonConfig } from './config/hackathonConfig';
import { siteConfig } from './config/siteConfig';
import { AuthProvider } from './context/AuthContext';
import { HackathonRegisterPage } from './pages/HackathonRegisterPage';

function isHackathonRoute(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === hackathonConfig.routePath;
}

export function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const onHackathonPage = isHackathonRoute(pathname);
  const [showIntro, setShowIntro] = useState<boolean>(() =>
    typeof window !== 'undefined' ? !isHackathonRoute(window.location.pathname) : true,
  );

  useEffect(() => {
    try {
      sessionStorage.removeItem(siteConfig.intro.sessionStorageKey);
    } catch {
      // ignore storage errors
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (to.startsWith('#')) {
      if (isHackathonRoute(window.location.pathname)) {
        window.history.pushState({}, '', `/${to}`);
        setPathname('/');
        window.setTimeout(() => {
          document.querySelector(to)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else {
        document.querySelector(to)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPathname(to);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <AuthProvider>
      {/* Global CRT Scanlines & Sweep (upstream Techno design) */}
      <div className="crt-overlay" aria-hidden="true" />
      <div className="crt-sweep" aria-hidden="true" />
      <CursorSpotlight />
      <ScrollProgressBar />

      {showIntro && !onHackathonPage && (
        <ComicIntro onComplete={handleIntroComplete} />
      )}

      <Navbar currentPath={pathname} onNavigate={navigate} />

      <main>
        {onHackathonPage ? (
          <HackathonRegisterPage onNavigateHome={() => navigate('/')} />
        ) : (
          <>
            <HeroSection />
            <AboutSection />
            <DatesSection />
            <EventsSection />
            <CoordinatorsSection />
          </>
        )}
      </main>

      <ContactFooter />
    </AuthProvider>
  );
}

export default App;
