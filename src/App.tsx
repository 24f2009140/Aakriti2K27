import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ComicIntro } from './components/ComicIntro';
import { ContactFooter } from './components/ContactFooter';
import { CoordinatorsSection } from './components/CoordinatorsSection';
import { DatesSection } from './components/DatesSection';
import { EventsSection } from './components/EventsSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { hackathonConfig } from './config/hackathonConfig';
import { siteConfig } from './config/siteConfig';
import { AuthProvider } from './context/AuthContext';
import { HackathonRegisterPage } from './pages/HackathonRegisterPage';

function isHackathonRoute(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return normalized === hackathonConfig.routePath;
}

function shouldShowIntroInitially(): boolean {
  if (typeof window !== 'undefined' && isHackathonRoute(window.location.pathname)) {
    return false;
  }
  try {
    return sessionStorage.getItem(siteConfig.intro.sessionStorageKey) !== '1';
  } catch {
    return true;
  }
}

export function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/',
  );
  const [showIntro, setShowIntro] = useState<boolean>(shouldShowIntroInitially);
  const [introRunId, setIntroRunId] = useState<number>(0);

  const onHackathonPage = isHackathonRoute(pathname);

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
    try {
      sessionStorage.setItem(siteConfig.intro.sessionStorageKey, '1');
    } catch {
      // ignore storage errors
    }
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    if (isHackathonRoute(window.location.pathname)) {
      window.history.pushState({}, '', '/');
      setPathname('/');
    }
    setIntroRunId((id) => id + 1);
    setShowIntro(true);
  }, []);

  return (
    <AuthProvider>
      {showIntro && !onHackathonPage && (
        <ComicIntro key={introRunId} onComplete={handleIntroComplete} />
      )}

      <Navbar
        currentPath={pathname}
        onNavigate={navigate}
      />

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

      <ContactFooter onReplayIntro={handleReplayIntro} />
    </AuthProvider>
  );
}

export default App;
