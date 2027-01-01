import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { hackathonConfig } from '../config/hackathonConfig';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  currentPath: string;
  onNavigate: (to: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState<string>('#home');
  const isHackathonActive =
    (currentPath.replace(/\/+$/, '') || '/') === hackathonConfig.routePath;

  // Scroll-spy active section highlight on the main landing route
  useEffect(() => {
    if (isHackathonActive) return;

    const sectionIds = siteConfig.navigation
      .map((item) => item.href)
      .filter((href) => href.startsWith('#'))
      .map((href) => href.slice(1));

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // At the bottom of the page, always highlight the final section (#contact)
      if (docHeight > 0 && scrollBottom >= docHeight - 40) {
        const last = sectionIds[sectionIds.length - 1];
        if (last) {
          setActiveHash(`#${last}`);
          return;
        }
      }

      const marker = 160;
      let current = sectionIds[0] ?? 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) {
          current = id;
        }
      }
      setActiveHash(`#${current}`);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isHackathonActive]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    to: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    if (to.startsWith('#')) {
      setActiveHash(to);
    }
    onNavigate(to);
  };

  return (
    <header className="cyber-topbar">
      <a
        href="/"
        onClick={(e) => handleNavClick(e, '/')}
        className="brand-pill"
        aria-label={`${siteConfig.fullTitle} Home`}
      >
        <span className="status-dot" aria-hidden="true" />
        <span>
          {siteConfig.hostName} &bull; UCEM // {siteConfig.festName}
        </span>
      </a>

      <nav aria-label="Primary Navigation" className="topbar-nav">
        {siteConfig.navigation.map((item) => {
          const isActive = !isHackathonActive && activeHash === item.href;
          return (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              aria-current={isActive ? 'location' : undefined}
              className={`topbar-link ${isActive ? 'topbar-link--active' : ''}`}
            >
              {item.label}
            </a>
          );
        })}

        <a
          href={hackathonConfig.routePath}
          onClick={(e) => handleNavClick(e, hackathonConfig.routePath)}
          aria-current={isHackathonActive ? 'page' : undefined}
          className={`topbar-link nav-link--hackathon ${isHackathonActive ? 'nav-link--hackathon-active' : ''}`}
        >
          {hackathonConfig.navLabel}
        </a>
      </nav>

      <div className="topbar-actions">
        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="mobile-drawer" aria-label="Mobile Navigation">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
            >
              &gt; {item.label}
            </a>
          ))}

          <a
            href={hackathonConfig.routePath}
            onClick={(e) => handleNavClick(e, hackathonConfig.routePath)}
            aria-current={isHackathonActive ? 'page' : undefined}
            style={{ color: 'var(--yellow)' }}
          >
            &gt; {hackathonConfig.navLabel}
          </a>
        </nav>
      )}
    </header>
  );
}
