import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { assets } from '../config/assets';
import { hackathonConfig } from '../config/hackathonConfig';
import { siteConfig } from '../config/siteConfig';

interface NavbarProps {
  currentPath: string;
  onNavigate: (to: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHackathonActive =
    (currentPath.replace(/\/+$/, '') || '/') === hackathonConfig.routePath;

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    to: string,
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(to);
  };

  return (
    <header className="site-nav">
      <div className="container site-nav__inner">
        {/* Top-left AAKRITI 2K27 Logo */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          aria-label={`${siteConfig.fullTitle} Home`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.65rem',
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          <img
            src={assets.logos.aakriti}
            alt="AAKRITI 2K27 Official Logo"
            style={{
              height: '46px',
              width: 'auto',
              objectFit: 'contain',
              display: 'block',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.55rem',
              letterSpacing: '0.04em',
              lineHeight: 1,
              color: 'var(--paper-cream)',
              textTransform: 'uppercase',
            }}
          >
            {siteConfig.festName}{' '}
            <span style={{ color: 'var(--accent-yellow)' }}>{siteConfig.festYear}</span>
          </span>
        </a>

        {/* Desktop top-right comic navigation */}
        <nav aria-label="Primary Navigation" className="site-nav__links">
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="nav-link"
            >
              {item.label}
            </a>
          ))}

          <a
            href={hackathonConfig.routePath}
            onClick={(e) => handleNavClick(e, hackathonConfig.routePath)}
            aria-current={isHackathonActive ? 'page' : undefined}
            className={`nav-link nav-link--hackathon ${isHackathonActive ? 'nav-link--hackathon-active' : ''}`}
          >
            {hackathonConfig.navLabel}
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="nav-mobile-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          style={{
            position: 'absolute',
            top: 'var(--nav-height)',
            left: 0,
            right: 0,
            background: '#0f0f15',
            borderBottom: '4px solid var(--accent-yellow)',
            boxShadow: '0 10px 24px rgba(0,0,0,0.75)',
            padding: '1rem 1.25rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
          }}
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              style={{
                display: 'block',
                padding: '0.85rem 1rem',
                fontFamily: 'var(--font-condensed)',
                fontSize: '1.35rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: 'var(--paper-cream)',
                background: 'var(--ink-panel)',
                border: '2px solid var(--ink-void)',
                boxShadow: '3px 3px 0 var(--accent-red)',
              }}
            >
              {item.label}
            </a>
          ))}

          <a
            href={hackathonConfig.routePath}
            onClick={(e) => handleNavClick(e, hackathonConfig.routePath)}
            aria-current={isHackathonActive ? 'page' : undefined}
            style={{
              display: 'block',
              padding: '0.85rem 1rem',
              fontFamily: 'var(--font-condensed)',
              fontSize: '1.35rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              color: 'var(--ink-black)',
              background: 'var(--accent-yellow)',
              border: '2px solid var(--ink-void)',
              boxShadow: '3px 3px 0 var(--accent-red)',
            }}
          >
            {hackathonConfig.navLabel}
          </a>
        </nav>
      )}
    </header>
  );
}
