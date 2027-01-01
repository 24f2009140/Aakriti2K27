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
    const targets = siteConfig.navigation
      .map((item) => item.href)
      .filter((href) => href.startsWith('#'))
      .map((href) => document.querySelector(href))
      .filter((el): el is Element => el !== null);

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHackathonActive]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    to: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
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
