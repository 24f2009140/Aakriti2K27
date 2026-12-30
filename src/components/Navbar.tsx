import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="cyber-topbar">
      <a href="#home" className="brand-pill" aria-label={`${siteConfig.fullTitle} Home`}>
        <span className="status-dot" aria-hidden="true" />
        <span>
          {siteConfig.hostName} &bull; UCEM // {siteConfig.festName}
        </span>
      </a>

      <nav aria-label="Primary Navigation" className="topbar-nav">
        {siteConfig.navigation.map((item) => (
          <a key={item.href} href={item.href} className="topbar-link">
            {item.label}
          </a>
        ))}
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
              onClick={() => setMobileOpen(false)}
            >
              &gt; {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
