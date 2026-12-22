import { useEffect, useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { assets } from '../config/assets';
import { siteConfig } from '../config/siteConfig';

interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isLive: boolean;
}

function getCountdown(targetIso: string): CountdownState {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: '00', hours: '00', minutes: '00', seconds: '00', isLive: true };
  }

  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    isLive: false,
  };
}

export function HeroSection() {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getCountdown(siteConfig.dates.countdownTargetIso),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown(siteConfig.dates.countdownTargetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero-cover halftone-dark">
      {/* Diagonal background graphic accent */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '-12%',
          right: '-8%',
          width: '48%',
          height: '130%',
          background:
            'linear-gradient(135deg, rgba(230,36,41,0.16) 0%, rgba(0,130,255,0.14) 100%)',
          transform: 'skewX(-12deg)',
          borderLeft: '3px solid rgba(244,239,227,0.08)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        {/* Comic Cover Top Issue Strip */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            paddingBottom: '1.1rem',
            marginBottom: '2rem',
            borderBottom: '3px solid var(--paper-cream)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <img
              src={assets.logos.jntuh}
              alt="JNTUH Official Logo"
              width={52}
              height={52}
              style={{
                width: 52,
                height: 52,
                objectFit: 'contain',
                flexShrink: 0,
                borderRadius: '50%',
                background: '#ffffff',
                padding: '3px',
                border: '2px solid var(--accent-yellow)',
                boxShadow: '2px 2px 0 var(--ink-void)',
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  color: 'var(--accent-yellow)',
                  textTransform: 'uppercase',
                }}
              >
                {siteConfig.presentsLabel}
              </div>
              <div
                style={{
                  fontSize: '0.86rem',
                  color: 'var(--paper-dim)',
                }}
              >
                {siteConfig.hostFullName}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span className="caption-tag caption-tag--red">{siteConfig.editionStamp}</span>
            <span className="caption-tag">{siteConfig.dates.fullRangeLabel}</span>
          </div>
        </div>

        {/* Main Comic Cover Split */}
        <div className="hero-grid">
          {/* Left: Typography, Countdown, CTAs */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <h1 className="hero-title">
                {siteConfig.festName}{' '}
                <span className="hero-title__year">{siteConfig.festYear}</span>
              </h1>
            </div>

            <p
              style={{
                margin: 0,
                maxWidth: '580px',
                fontSize: 'clamp(1.02rem, 2vw, 1.2rem)',
                lineHeight: 1.6,
                color: 'var(--paper-warm)',
                paddingLeft: '1rem',
                borderLeft: '4px solid var(--accent-yellow)',
              }}
            >
              {siteConfig.taglinePlaceholder}
            </p>

            {/* Countdown Timer */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.74rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--accent-yellow)',
                }}
              >
                <Calendar size={14} aria-hidden="true" />
                <span>
                  {countdown.isLive
                    ? 'FEST LIVE / UPDATE COUNTDOWN TARGET DATE'
                    : `COUNTDOWN TO ${siteConfig.dates.fullRangeLabel}`}
                </span>
              </div>

              <div className="countdown-grid" aria-live="polite" aria-label="Festival Countdown">
                <div className="countdown-box">
                  <span className="countdown-box__value">{countdown.days}</span>
                  <span className="countdown-box__label">Days</span>
                </div>
                <div className="countdown-box">
                  <span className="countdown-box__value">{countdown.hours}</span>
                  <span className="countdown-box__label">Hours</span>
                </div>
                <div className="countdown-box">
                  <span className="countdown-box__value">{countdown.minutes}</span>
                  <span className="countdown-box__label">Mins</span>
                </div>
                <div className="countdown-box">
                  <span className="countdown-box__value">{countdown.seconds}</span>
                  <span className="countdown-box__label">Secs</span>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', paddingTop: '0.4rem' }}>
              <a href="#events" className="comic-btn comic-btn--red">
                <span>Explore Events</span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a href="#schedule" className="comic-btn comic-btn--outline">
                <span>Important Dates</span>
              </a>
            </div>
          </div>

          {/* Right: Layered Comic-Book Cover Artwork Panel */}
          <div style={{ position: 'relative' }}>
            {/* Offset back plate */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: '14px -10px -14px 14px',
                background: 'var(--accent-red)',
                border: '3px solid var(--ink-void)',
                zIndex: 0,
              }}
            />

            <div
              className="comic-panel"
              style={{
                position: 'relative',
                zIndex: 1,
                borderWidth: '4px',
                borderColor: 'var(--paper-cream)',
                overflow: 'hidden',
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '4 / 3', width: '100%' }}>
                <img
                  src={assets.hero.coverBackdrop}
                  alt={assets.hero.coverAlt}
                  className="comic-photo"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="comic-photo-overlay" />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background:
                      'linear-gradient(180deg, rgba(10,10,12,0.08) 0%, rgba(10,10,12,0.82) 100%)',
                  }}
                />

                {/* Comic Issue Stamp Corner */}
                <div
                  style={{
                    position: 'absolute',
                    top: '0.9rem',
                    left: '0.9rem',
                    background: 'var(--accent-yellow)',
                    color: 'var(--ink-black)',
                    border: '3px solid var(--ink-void)',
                    boxShadow: '3px 3px 0 var(--ink-void)',
                    padding: '0.35rem 0.65rem',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                  }}
                >
                  {siteConfig.issueBadge}
                </div>

                {/* Bottom Cover Caption Box */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '1rem 1.15rem',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(1.35rem, 3vw, 1.9rem)',
                        lineHeight: 1,
                        color: 'var(--paper-cream)',
                        textTransform: 'uppercase',
                      }}
                    >
                      A New Issue Begins
                    </div>
                    <div
                      style={{
                        marginTop: '0.2rem',
                        fontSize: '0.84rem',
                        color: 'var(--paper-warm)',
                      }}
                    >
                      Stage • Tech • Culture • Gaming • Attractions
                    </div>
                  </div>

                  <div
                    style={{
                      flexShrink: 0,
                      textAlign: 'right',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--accent-yellow)',
                      fontWeight: 700,
                    }}
                  >
                    <div>DAYS</div>
                    <div style={{ fontSize: '1.15rem', lineHeight: 1.1 }}>
                      {siteConfig.dates.daysDisplay}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
