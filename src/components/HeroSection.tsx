import { useEffect, useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight } from 'lucide-react';
import { assets } from '../config/assets';
import { siteConfig } from '../config/siteConfig';
import { eventChapters } from '../data/events';
import { CyberParticleGrid } from './CyberParticleGrid';

interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  targetLabel: string;
}

function getCountdown(): CountdownState {
  let targetDate = new Date(siteConfig.dates.countdownTargetIso);
  let targetLabel: string = siteConfig.dates.fullRangeLabel;

  if (Number.isNaN(targetDate.getTime()) || targetDate.getTime() <= Date.now()) {
    const nextYear = new Date().getFullYear() + 1;
    targetDate = new Date(`${nextYear}-01-27T00:00:00+05:30`);
    targetLabel = `27–28 JAN ${nextYear}`;
  }

  const diff = Math.max(0, targetDate.getTime() - Date.now());
  const totalSec = Math.floor(diff / 1000);

  return {
    days: String(Math.floor(totalSec / 86400)).padStart(2, '0'),
    hours: String(Math.floor((totalSec % 86400) / 3600)).padStart(2, '0'),
    minutes: String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0'),
    seconds: String(totalSec % 60).padStart(2, '0'),
    targetLabel,
  };
}

interface HeroSectionProps {
  titleRef: RefObject<HTMLHeadingElement | null>;
  onNavigateHackathon?: () => void;
}

export function HeroSection({ titleRef, onNavigateHackathon }: HeroSectionProps) {
  const [countdown, setCountdown] = useState<CountdownState>(getCountdown);
  const [modalOpen, setModalOpen] = useState(false);
  const [submittedPass, setSubmittedPass] = useState<{
    name: string;
    track: string;
    code: string;
  } | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState(eventChapters[0]?.title ?? 'All-Access Fest Pass');
  const heroRef = useRef<HTMLElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  // Smooth mouse-driven parallax on the hero title stack
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarse) return;

    const section = heroRef.current;
    const stack = parallaxRef.current;
    if (!section || !stack) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      tx = nx * 16;
      ty = ny * 12;
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
    };

    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      stack.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
      raf = window.requestAnimationFrame(loop);
    };

    section.addEventListener('mousemove', onMove, { passive: true });
    section.addEventListener('mouseleave', onLeave);
    raf = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(raf);
      section.removeEventListener('mousemove', onMove);
      section.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [modalOpen]);

  const openModal = () => {
    setSubmittedPass(null);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomId = Math.floor(1000 + Math.random() * 9000);
    setSubmittedPass({
      name: name.trim() || 'Guest',
      track,
      code: `${siteConfig.festName}${siteConfig.festYear.replace('2K', '')}-${randomId}`,
    });
    setName('');
    setEmail('');
  };

  return (
    <section ref={heroRef} id="home" className="hero">
      <CyberParticleGrid />

      {/* HUD Corner Brackets (from first design) */}
      <div className="hud-corner tl" aria-hidden="true" />
      <div className="hud-corner tr" aria-hidden="true" />
      <div className="hud-corner bl" aria-hidden="true" />
      <div className="hud-corner br" aria-hidden="true" />

      {/* Center Hero Content (EXACT first-design layout populated with OG data) */}
      <div ref={parallaxRef} className="hero-main hero-stagger">
        <div className="eyebrow">
          System Online &bull; {siteConfig.dates.fullRangeLabel}
        </div>

        <div className="hero-title-wrap">
          <div className="hero-title-with-logos">
            <img
              src={assets.logos.jntuh}
              alt="JNTUH Official Emblem"
              className="hero-logo-jntuh"
            />
            <h1 ref={titleRef} tabIndex={-1} className="hero-title glitch" data-text={siteConfig.fullTitle}>
              {siteConfig.fullTitle}
            </h1>
            <img
              src={assets.logos.aakriti}
              alt={`${siteConfig.fullTitle} Official Logo`}
              className="hero-logo-aakriti"
            />
          </div>
        </div>

        <p className="college-subtitle">{siteConfig.hostFullName}</p>

        <p className="hero-tagline">{siteConfig.taglinePlaceholder}</p>

        {/* Live Countdown Timer */}
        <div className="countdown-wrap" aria-label={`Countdown to ${siteConfig.fullTitle}`}>
          <div className="countdown-label">
            Launch Sequence &bull; <span>{countdown.targetLabel}</span>
          </div>
          <div className="countdown-grid">
            <div className="cd-card">
              <span className="cd-value">{countdown.days}</span>
              <span className="cd-unit">Days</span>
            </div>
            <div className="cd-card">
              <span className="cd-value">{countdown.hours}</span>
              <span className="cd-unit">Hrs</span>
            </div>
            <div className="cd-card">
              <span className="cd-value">{countdown.minutes}</span>
              <span className="cd-unit">Min</span>
            </div>
            <div className="cd-card">
              <span className="cd-value" key={countdown.seconds}>
                {countdown.seconds}
              </span>
              <span className="cd-unit">Sec</span>
            </div>
          </div>
        </div>

        {/* CTAs */}
        <div className="cta-row">
          <a
            href="/hackathon/register"
            className="cta-primary"
            onClick={(e) => {
              if (onNavigateHackathon) {
                e.preventDefault();
                onNavigateHackathon();
              } else {
                openModal();
              }
            }}
          >
            <span>Hackathon</span>
            <ArrowRight size={18} strokeWidth={2.8} aria-hidden="true" />
          </a>
          <a href="#events" className="cta-secondary">
            <span>Explore Events</span>
          </a>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <footer className="hero-footer">
        <div>
          <strong>LOC:</strong> Manthani, Telangana
          <span className="sep">|</span>
          <strong>NODE:</strong> 18.65&deg;N 79.67&deg;E
        </div>
        <div>
          <strong>STATUS:</strong> Kernel Online
          <span className="sep">|</span>
          <strong>{siteConfig.editionStamp}</strong>
        </div>
      </footer>

      {/* Registration Pass Modal portaled to document.body so it sits above navbar & CRT overlay */}
      {modalOpen &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reg-modal-title"
            onClick={() => setModalOpen(false)}
          >
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="modal-close"
                aria-label="Close registration dialog"
                onClick={() => setModalOpen(false)}
              >
                &times;
              </button>

              {!submittedPass ? (
                <>
                  <div className="modal-kicker">// Quick Pass Terminal</div>
                  <h2 className="modal-title" id="reg-modal-title">
                    {siteConfig.fullTitle} Pass
                  </h2>

                  <form onSubmit={handleSubmit} autoComplete="off">
                    <div className="form-field">
                      <label htmlFor="reg-name">Full Name</label>
                      <input
                        id="reg-name"
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="reg-email">College Email</label>
                      <input
                        id="reg-email"
                        type="email"
                        placeholder="you@jntuh.ac.in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="form-field">
                      <label htmlFor="reg-track">Primary Track</label>
                      <select
                        id="reg-track"
                        value={track}
                        onChange={(e) => setTrack(e.target.value)}
                      >
                        {eventChapters.map((ch) => (
                          <option key={ch.id} value={ch.title}>
                            {ch.title}
                          </option>
                        ))}
                        <option value="All-Access Fest Pass">All-Access Fest Pass</option>
                      </select>
                    </div>
                    <button type="submit" className="modal-submit">
                      Confirm Registration
                    </button>
                  </form>
                </>
              ) : (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    gap: '0.85rem',
                    padding: '0.6rem 0',
                  }}
                >
                  <div className="modal-kicker" style={{ color: 'var(--cyan)' }}>
                    // Access Granted
                  </div>
                  <h2 className="modal-title" style={{ marginBottom: 0 }}>
                    You&apos;re Locked In!
                  </h2>
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.84rem',
                      color: 'var(--muted)',
                      lineHeight: 1.55,
                    }}
                  >
                    Demo pass generated for{' '}
                    <strong style={{ color: 'var(--white)' }}>{submittedPass.name}</strong>
                    <br />
                    Track: <span style={{ color: 'var(--cyan)' }}>{submittedPass.track}</span>
                  </p>
                  <div className="ticket-badge">{submittedPass.code}</div>
                  <button
                    type="button"
                    className="modal-submit"
                    onClick={() => setModalOpen(false)}
                  >
                    Back to {siteConfig.festName}
                  </button>
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
