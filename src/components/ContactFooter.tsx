import { RotateCcw } from 'lucide-react';
import { assets } from '../config/assets';
import { siteConfig } from '../config/siteConfig';

interface ContactFooterProps {
  onReplayIntro: () => void;
}

export function ContactFooter({ onReplayIntro }: ContactFooterProps) {
  return (
    <footer
      id="contact"
      className="section-block halftone-dark"
      style={{
        background: '#08080b',
        borderTop: '4px solid var(--accent-red)',
        paddingBottom: '2.5rem',
      }}
    >
      <div className="container">
        {/* Back Cover Strip */}
        <div
          className="comic-panel"
          style={{
            padding: '2rem 1.5rem',
            background: 'var(--ink-panel)',
            borderColor: 'var(--paper-cream)',
            boxShadow: '8px 8px 0 var(--accent-yellow)',
            marginBottom: '3rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '1.75rem',
            alignItems: 'start',
          }}
        >
          {/* Brand Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
              <img
                src={assets.logos.aakriti}
                alt="AAKRITI 2K27 Official Logo"
                style={{
                  height: '56px',
                  width: 'auto',
                  objectFit: 'contain',
                  display: 'block',
                  flexShrink: 0,
                }}
              />
              <img
                src={assets.logos.jntuh}
                alt="JNTUH Official Emblem"
                width={48}
                height={48}
                style={{
                  width: 48,
                  height: 48,
                  objectFit: 'contain',
                  borderRadius: '50%',
                  background: '#ffffff',
                  padding: '3px',
                  border: '2px solid var(--accent-yellow)',
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.5rem',
                  letterSpacing: '0.04em',
                  color: 'var(--paper-cream)',
                }}
              >
                {siteConfig.festName}{' '}
                <span style={{ color: 'var(--accent-yellow)' }}>{siteConfig.festYear}</span>
              </span>
            </div>

            <p
              style={{
                margin: 0,
                fontSize: '0.9rem',
                lineHeight: 1.55,
                color: 'var(--paper-dim)',
              }}
            >
              {siteConfig.fullTitle}. Hosted by {siteConfig.hostFullName}.
            </p>

            <button
              type="button"
              onClick={onReplayIntro}
              className="comic-btn comic-btn--outline"
              style={{
                alignSelf: 'flex-start',
                padding: '0.5rem 0.95rem',
                fontSize: '0.92rem',
              }}
            >
              <RotateCcw size={15} aria-hidden="true" />
              <span>Replay Intro</span>
            </button>
          </div>

          {/* Quick Links Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div className="caption-tag caption-tag--blue" style={{ alignSelf: 'flex-start' }}>
              QUICK JUMP
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '0.45rem 1rem',
              }}
            >
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  style={{
                    fontFamily: 'var(--font-condensed)',
                    fontSize: '1.1rem',
                    letterSpacing: '0.07em',
                    textTransform: 'uppercase',
                    textDecoration: 'none',
                    color: 'var(--paper-cream)',
                  }}
                >
                  → {item.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            paddingTop: '1.25rem',
            borderTop: '2px solid rgba(244,239,227,0.12)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            color: 'var(--paper-muted)',
          }}
        >
          <span>
            © 2027 {siteConfig.fullTitle} • {siteConfig.hostFullName}. All rights reserved.
          </span>
          <span>Placeholder assets &amp; details configured via src/config/assets.ts</span>
        </div>
      </div>
    </footer>
  );
}
