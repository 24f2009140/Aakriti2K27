import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ComicIntro } from './components/ComicIntro';
import { ContactFooter } from './components/ContactFooter';
import { CoordinatorsSection } from './components/CoordinatorsSection';
import { FaqSection } from './components/FaqSection';
import { FestivalProgram } from './components/FestivalProgram';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { CursorSpotlight, ScrollProgressBar, ScrollToTopButton } from './components/ScrollFX';
import { SponsorsMarquee } from './components/SponsorsMarquee';
import { hackathonConfig } from './config/hackathonConfig';
import { AuthProvider } from './context/AuthContext';
import { findProgramEvent } from './data/festivalProgram';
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
  const [showIntro, setShowIntro] = useState(() => {
    if (typeof window === 'undefined' || isHackathonRoute(window.location.pathname)) return false;
    if (findProgramEvent(new URLSearchParams(window.location.search).get('event'))) return false;
    return true;
  });
  const introOpen = showIntro && !onHackathonPage;
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const introWasOpen = useRef(false);

  useEffect(() => {
    if (introOpen) {
      introWasOpen.current = true;
    } else if (introWasOpen.current) {
      introWasOpen.current = false;
      heroTitleRef.current?.focus({ preventScroll: true });
    }
  }, [introOpen]);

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

      {introOpen && (
        <ComicIntro onComplete={handleIntroComplete} heroTitleRef={heroTitleRef} />
      )}

      <div inert={introOpen}>
        <Navbar currentPath={pathname} onNavigate={navigate} />

        <main>
          {onHackathonPage ? (
            <HackathonRegisterPage onNavigateHome={() => navigate('/')} />
          ) : (
            <>
              <HeroSection
                titleRef={heroTitleRef}
                onNavigateHackathon={() => navigate(hackathonConfig.routePath)}
              />
              <SponsorsMarquee />
              <AboutSection />
              <FestivalProgram />
              <CoordinatorsSection />
              <FaqSection />
            </>
          )}
        </main>

        <ContactFooter />
        <ScrollToTopButton />
      </div>
    </AuthProvider>
  );
}

export default App;
