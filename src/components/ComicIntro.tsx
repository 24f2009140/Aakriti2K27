import { useEffect, useRef, useState } from 'react';
import { FastForward } from 'lucide-react';
import { assets } from '../config/assets';
import { siteConfig } from '../config/siteConfig';

interface ComicIntroProps {
  onComplete: () => void;
}

type IntroPhase = 'montage' | 'blackout' | 'reveal' | 'exit';

/**
 * Choreography for 10 sequential, overlapping comic panels.
 * Each panel occupies most/all of the viewport and enters OVER the previous panel
 * with a higher z-index and a distinct cinematic motion vector.
 * Total montage span: 0ms → 3550ms (~3.55s).
 */
interface PanelMotionSpec {
  animationClass: string;
  enterAtMs: number;
  widthDesktop: string;
  heightDesktop: string;
  topDesktop: string;
  leftDesktop: string;
  accent: string;
  tilt: string;
}

const PANEL_CHOREOGRAPHY: PanelMotionSpec[] = [
  // 1 — Enters from left across the dark frame
  {
    animationClass: 'seq-enter-left',
    enterAtMs: 0,
    widthDesktop: '88vw',
    heightDesktop: '82vh',
    topDesktop: '9vh',
    leftDesktop: '6vw',
    accent: '#e62429',
    tilt: '-1deg',
  },
  // 2 — Slides OVER #1 from right
  {
    animationClass: 'seq-enter-right',
    enterAtMs: 360,
    widthDesktop: '92vw',
    heightDesktop: '86vh',
    topDesktop: '7vh',
    leftDesktop: '4vw',
    accent: '#0082ff',
    tilt: '1deg',
  },
  // 3 — Slams UP from bottom covering #2
  {
    animationClass: 'seq-enter-bottom',
    enterAtMs: 700,
    widthDesktop: '84vw',
    heightDesktop: '88vh',
    topDesktop: '6vh',
    leftDesktop: '8vw',
    accent: '#ffd400',
    tilt: '-0.8deg',
  },
  // 4 — Diagonal sweep from top-left pushing across #3
  {
    animationClass: 'seq-enter-diag-tl',
    enterAtMs: 1030,
    widthDesktop: '96vw',
    heightDesktop: '90vh',
    topDesktop: '5vh',
    leftDesktop: '2vw',
    accent: '#e62429',
    tilt: '1.2deg',
  },
  // 5 — Comic-book horizontal page wipe over #4
  {
    animationClass: 'seq-enter-wipe',
    enterAtMs: 1360,
    widthDesktop: '100vw',
    heightDesktop: '100vh',
    topDesktop: '0',
    leftDesktop: '0',
    accent: '#ffd400',
    tilt: '0deg',
  },
  // 6 — Drops DOWN from top covering #5
  {
    animationClass: 'seq-enter-top',
    enterAtMs: 1690,
    widthDesktop: '86vw',
    heightDesktop: '84vh',
    topDesktop: '8vh',
    leftDesktop: '7vw',
    accent: '#0082ff',
    tilt: '-1.1deg',
  },
  // 7 — Diagonal sweep from bottom-right over #6
  {
    animationClass: 'seq-enter-diag-br',
    enterAtMs: 2010,
    widthDesktop: '94vw',
    heightDesktop: '88vh',
    topDesktop: '6vh',
    leftDesktop: '3vw',
    accent: '#e62429',
    tilt: '0.8deg',
  },
  // 8 — Fast zoom slam expanding from center
  {
    animationClass: 'seq-enter-zoom',
    enterAtMs: 2330,
    widthDesktop: '100vw',
    heightDesktop: '100vh',
    topDesktop: '0',
    leftDesktop: '0',
    accent: '#ffd400',
    tilt: '0deg',
  },
  // 9 — Hard slide from right
  {
    animationClass: 'seq-enter-right',
    enterAtMs: 2650,
    widthDesktop: '90vw',
    heightDesktop: '86vh',
    topDesktop: '7vh',
    leftDesktop: '5vw',
    accent: '#0082ff',
    tilt: '-0.7deg',
  },
  // 10 — Final full-screen comic panel sweeping in from left, then fades to blackout
  {
    animationClass: 'seq-enter-left',
    enterAtMs: 2960,
    widthDesktop: '100vw',
    heightDesktop: '100vh',
    topDesktop: '0',
    leftDesktop: '0',
    accent: '#e62429',
    tilt: '0deg',
  },
];

export function ComicIntro({ onComplete }: ComicIntroProps) {
  const [phase, setPhase] = useState<IntroPhase>('montage');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const completedRef = useRef(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  };

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Preload ONLY intro archive assets immediately so transitions never show blank frames
    assets.archive.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });

    if (prefersReduced) {
      setPhase('reveal');
      const exitTimer = window.setTimeout(() => setPhase('exit'), 950);
      const doneTimer = window.setTimeout(finishIntro, 1300);
      return () => {
        window.clearTimeout(exitTimer);
        window.clearTimeout(doneTimer);
      };
    }

    const timers: number[] = [];

    // Advance which panel index is mounted/active so at most 2–3 recent panels
    // are ever in the DOM at once (never a static grid or collage).
    PANEL_CHOREOGRAPHY.forEach((spec, idx) => {
      if (idx === 0) return;
      timers.push(
        window.setTimeout(() => {
          setActiveIndex(idx);
        }, spec.enterAtMs),
      );
    });

    // Brief blackout beat before the title cover slam (~3.45s → 3.7s)
    timers.push(window.setTimeout(() => setPhase('blackout'), 3450));
    // Reveal AAKRITI 2K27 + JNTUH cover card (~3.7s → 4.85s)
    timers.push(window.setTimeout(() => setPhase('reveal'), 3700));
    // Fade smoothly into homepage (~4.85s → 5.3s)
    timers.push(window.setTimeout(() => setPhase('exit'), 4850));
    timers.push(window.setTimeout(finishIntro, 5300));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleSkip = () => {
    setPhase('exit');
    window.setTimeout(finishIntro, 240);
  };

  const handleImgError = (id: string) => {
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  };

  const archive = assets.archive;
  const totalPanels = Math.min(archive.length, PANEL_CHOREOGRAPHY.length);

  // Only render the current panel and up to 2 immediately preceding panels
  // so transitions genuinely overlap in motion while keeping the DOM minimal.
  const visibleStart = Math.max(0, activeIndex - 2);
  const visiblePanels = archive.slice(visibleStart, activeIndex + 1).map((item, offset) => {
    const absoluteIdx = visibleStart + offset;
    return {
      item,
      idx: absoluteIdx,
      spec: PANEL_CHOREOGRAPHY[absoluteIdx],
      isCurrent: absoluteIdx === activeIndex,
    };
  });

  return (
    <div
      className={`intro-overlay halftone-dark ${phase === 'exit' ? 'intro-overlay--exit' : ''}`}
      role="dialog"
      aria-label="AAKRITI 2K27 Opening Sequence"
      aria-modal="true"
    >
      {/* Top timeline progress bar (~5.2s) */}
      <div className="seq-progress-track">
        <div className="intro-progress-bar" />
      </div>

      {/* Top HUD: kicker + frame counter + Skip Intro */}
      <div className="seq-hud">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <span className="caption-tag caption-tag--dark">{siteConfig.intro.kicker}</span>
          {phase === 'montage' && (
            <span className="seq-frame-counter">
              {String(activeIndex + 1).padStart(2, '0')} / {String(totalPanels).padStart(2, '0')}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="comic-btn comic-btn--yellow seq-skip-btn"
        >
          <span>Skip Intro</span>
          <FastForward size={16} aria-hidden="true" />
        </button>
      </div>

      {/* Phase 1: Full-Viewport Sequential Overlapping Comic Panels */}
      {phase === 'montage' && (
        <div className="seq-stage" aria-hidden="true">
          {visiblePanels.map(({ item, idx, spec, isCurrent }) => {
            const failed = failedIds[item.id];
            const src = failed ? assets.fallbacks.landscape : item.src;

            return (
              <div
                key={item.id}
                className={`seq-panel ${spec.animationClass} ${isCurrent ? 'seq-panel--current' : 'seq-panel--under'}`}
                style={
                  {
                    zIndex: 10 + idx,
                    '--panel-w': spec.widthDesktop,
                    '--panel-h': spec.heightDesktop,
                    '--panel-t': spec.topDesktop,
                    '--panel-l': spec.leftDesktop,
                    '--panel-accent': spec.accent,
                    '--panel-tilt': spec.tilt,
                  } as React.CSSProperties
                }
              >
                <img
                  src={src}
                  alt={item.alt}
                  className="seq-panel__img"
                  onError={() => handleImgError(item.id)}
                />
                {/* Comic ink halftone + subtle contrast vignette */}
                <div className="comic-photo-overlay seq-panel__halftone" />
                <div className="seq-panel__vignette" />
                <div className="seq-panel__accent-bar" />
                <span className="seq-panel__caption">{item.label}</span>
              </div>
            );
          })}
        </div>
      )}

      {/* Phase 2: Brief dramatic blackout beat */}
      {phase === 'blackout' && <div className="seq-blackout" aria-hidden="true" />}

      {/* Phase 3: Cinematic Comic-Book Cover Reveal */}
      {(phase === 'reveal' || phase === 'exit') && (
        <div className="intro-reveal-card seq-reveal-card">
          <div className="seq-reveal-eyebrow">
            <img
              src={assets.logos.jntuh}
              alt="JNTUH Official Emblem"
              width={58}
              height={58}
              style={{
                width: 58,
                height: 58,
                objectFit: 'contain',
                borderRadius: '50%',
                background: '#ffffff',
                padding: '3px',
                border: '2px solid var(--accent-yellow)',
              }}
            />
            <span className="caption-tag caption-tag--red">{siteConfig.presentsLabel}</span>
            <img
              src={assets.logos.aakriti}
              alt="AAKRITI 2K27 Official Logo"
              style={{
                height: '62px',
                width: 'auto',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </div>

          <h1 className="seq-reveal-title">
            {siteConfig.festName}{' '}
            <span className="seq-reveal-year">{siteConfig.festYear}</span>
          </h1>

          <div className="seq-reveal-stamp">
            {siteConfig.intro.revealSubtitle} • {siteConfig.issueBadge}
          </div>
        </div>
      )}
    </div>
  );
}
