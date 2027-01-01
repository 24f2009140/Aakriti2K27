import { Mail, MapPin, Phone } from 'lucide-react';
import { assets } from '../config/assets';
import { siteConfig } from '../config/siteConfig';

export function ContactFooter() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container">
        <div className="cyber-card footer-panel">
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <img
                src={assets.logos.aakriti}
                alt={`${siteConfig.fullTitle} Official Logo`}
                className="hero-logo-aakriti"
              />
              <img
                src={assets.logos.jntuh}
                alt="JNTUH Official Emblem"
                className="hero-logo-jntuh"
              />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.4rem',
                  letterSpacing: '0.04em',
                  color: 'var(--white)',
                }}
              >
                {siteConfig.festName}{' '}
                <span style={{ color: 'var(--yellow)' }}>{siteConfig.festYear}</span>
              </span>
            </div>

            <p style={{ fontSize: '0.88rem', lineHeight: 1.55, color: 'var(--muted)' }}>
              {siteConfig.fullTitle}. Hosted by {siteConfig.hostFullName}.
            </p>
          </div>

          {/* Contact details from OG siteConfig */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <span className="section-eyebrow section-eyebrow--magenta">// Helpdesk</span>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.76rem',
                color: 'var(--warm)',
                marginTop: '0.25rem',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={14} color="#00f0ff" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  style={{ color: 'var(--warm)', textDecoration: 'none' }}
                >
                  {siteConfig.contact.email}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Phone size={14} color="#fcee0a" aria-hidden="true" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                  style={{ color: 'var(--warm)', textDecoration: 'none' }}
                >
                  {siteConfig.contact.phone}
                </a>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                <MapPin size={14} color="#ff0055" style={{ marginTop: 2, flexShrink: 0 }} aria-hidden="true" />
                <span>{siteConfig.contact.venue}</span>
              </div>
            </div>
          </div>

          {/* Quick Jump Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <span className="section-eyebrow section-eyebrow--cyan">// Quick Jump</span>
            <div className="footer-links" style={{ marginTop: '0.25rem' }}>
              {siteConfig.navigation.map((item) => (
                <a key={item.href} href={item.href}>
                  &gt; {item.label}
                </a>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginTop: '0.35rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                color: 'var(--muted)',
              }}
            >
              {siteConfig.contact.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: 'var(--warm)', textDecoration: 'none' }}
                >
                  <strong style={{ color: 'var(--cyan)' }}>{s.label}:</strong> {s.handle}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            &copy; 2027 {siteConfig.fullTitle} &bull; {siteConfig.hostFullName}. All rights reserved.
          </span>
          <span>Data configured via src/config/siteConfig.ts &amp; src/data/</span>
        </div>
      </div>
    </footer>
  );
}
