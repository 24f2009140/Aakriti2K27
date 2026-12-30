import { useCallback, useEffect, useRef, useState } from 'react';
import { AlertTriangle, Zap } from 'lucide-react';
import { assets } from '../config/assets';
import { siteConfig } from '../config/siteConfig';

interface ComicIntroProps {
  onComplete: () => void;
}

type IntroPhase = 'crash' | 'reboot' | 'shatter';

interface RebootLogEntry {
  tag: string;
  tone: 'cyan' | 'magenta' | 'yellow';
  text: string;
}

const REBOOT_LOG: RebootLogEntry[] = [
  {
    tag: '[  OK  ]',
    tone: 'cyan',
    text: 'Unmounting sleep_mode.service ... done',
  },
  {
    tag: '[PURGED]',
    tone: 'magenta',
    text: 'Wiping cache: assignments / attendance / boredom',
  },
  {
    tag: '[  OK  ]',
    tone: 'cyan',
    text: `Flashing BIOS: ${siteConfig.hostName}_UCEM_${siteConfig.festName}_${siteConfig.festYear}.ROM`,
  },
  {
    tag: '[SYNC  ]',
    tone: 'yellow',
    text: `Locking dates: ${siteConfig.dates.fullRangeLabel} // ${siteConfig.hostFullName}`,
  },
  {
    tag: '[  OK  ]',
    tone: 'cyan',
    text: 'Overclocking main stage lighting & sound rigs',
  },
  {
    tag: '[BOOST ]',
    tone: 'yellow',
    text: 'Routing high-voltage hype across all departments',
  },
  {
    tag: '[  OK  ]',
    tone: 'cyan',
    text: `Mounting ${siteConfig.fullTitle} core payload ... 100%`,
  },
  {
    tag: '[ LIVE ]',
    tone: 'magenta',
    text: 'BREACHING VIEWPORT :: STAND BY FOR SHATTER',
  },
];

export function ComicIntro({ onComplete }: ComicIntroProps) {
  const [phase, setPhase] = useState<IntroPhase>('crash');
  const [secondsLeft, setSecondsLeft] = useState<number>(3);
  const [visibleLogs, setVisibleLogs] = useState<number>(0);
  const [shardsFlying, setShardsFlying] = useState<boolean>(false);
  const [flashActive, setFlashActive] = useState<boolean>(false);

  const completedRef = useRef(false);
  const phaseRef = useRef<IntroPhase>('crash');
  const timersRef = useRef<number[]>([]);
  const intervalRef = useRef<number | null>(null);
  const reducedMotionRef = useRef<boolean>(false);

  const clearAllTimers = useCallback(() => {
    while (timersRef.current.length > 0) {
      const id = timersRef.current.pop();
      if (id !== undefined) window.clearTimeout(id);
    }
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    clearAllTimers();
    document.body.style.overflow = '';
    onComplete();
  }, [clearAllTimers, onComplete]);

  const triggerReboot = useCallback(() => {
    if (phaseRef.current !== 'crash') return;
    phaseRef.current = 'reboot';
    clearAllTimers();

    setPhase('reboot');
    setVisibleLogs(0);

    const stepMs = reducedMotionRef.current ? 65 : 120;

    REBOOT_LOG.forEach((_, idx) => {
      schedule(() => {
        setVisibleLogs(idx + 1);
      }, idx * stepMs);
    });

    const bootDoneMs = REBOOT_LOG.length * stepMs + (reducedMotionRef.current ? 100 : 170);

    schedule(() => {
      phaseRef.current = 'shatter';
      setPhase('shatter');
      setFlashActive(true);

      // Show glowing crack seams briefly, then blast shards outward to reveal real site
      schedule(() => {
        setShardsFlying(true);
      }, reducedMotionRef.current ? 35 : 130);

      schedule(() => {
        setFlashActive(false);
        finishIntro();
      }, reducedMotionRef.current ? 360 : 1080);
    }, bootDoneMs);
  }, [clearAllTimers, finishIntro, schedule]);

  // Initial mount: lock scroll & start 3-second auto-reboot (StrictMode-safe)
  useEffect(() => {
    reducedMotionRef.current =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    completedRef.current = false;
    phaseRef.current = 'crash';

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let remaining = 3;

    intervalRef.current = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        setSecondsLeft(0);
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        triggerReboot();
      } else {
        setSecondsLeft(remaining);
      }
    }, 1000);

    return () => {
      clearAllTimers();
      document.body.style.overflow = prevOverflow;
    };
  }, [clearAllTimers, triggerReboot]);

  // Allow Enter / Space to trigger Force Reboot during crash screen
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phaseRef.current === 'crash' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        triggerReboot();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [triggerReboot]);

  const progressPct = Math.min(100, Math.round((visibleLogs / REBOOT_LOG.length) * 100));
  const isBreach = visibleLogs >= REBOOT_LOG.length;

  return (
    <div
      className={`cyber-intro ${phase === 'crash' ? 'cyber-intro--shake' : ''} ${
        phase === 'shatter' ? 'cyber-intro--transparent' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`${siteConfig.fullTitle} System Crash Intro`}
    >
      {/* Subtle CRT scanlines & sweep scoped strictly to the intro */}
      <div className="cyber-crt" aria-hidden="true" />
      <div className="cyber-sweep" aria-hidden="true" />

      {/* Brief white flashbang */}
      <div
        className={`cyber-flashbang ${flashActive ? 'cyber-flashbang--boom' : ''}`}
        aria-hidden="true"
      />

      {/* PHASE 1: FAKE SYSTEM CRASH PRELOADER */}
      {phase === 'crash' && (
        <section className="cyber-crash">
          <div className="cyber-crash__grid" aria-hidden="true" />

          <div className="cyber-window">
            <div className="cyber-titlebar">
              <div className="cyber-titlebar__left">
                <span className="cyber-dot" aria-hidden="true" />
                <span>
                  {siteConfig.hostName}_UCEM://{siteConfig.festName}_{siteConfig.festYear}_MONITOR.EXE
                </span>
              </div>
              <span className="cyber-code">ERR_0x{siteConfig.festYear}</span>
            </div>

            <div className="cyber-body">
              <div className="cyber-brand-row">
                <div className="cyber-warning-badge">
                  <AlertTriangle size={15} strokeWidth={2.5} aria-hidden="true" />
                  <span>System Failure // Warning</span>
                </div>

                <div className="cyber-brand-logos" aria-hidden="true">
                  <img
                    src={assets.logos.jntuh}
                    alt=""
                    className="cyber-logo-jntuh"
                  />
                  <img
                    src={assets.logos.aakriti}
                    alt=""
                    className="cyber-logo-aakriti"
                  />
                </div>
              </div>

              <h1
                className="cyber-headline cyber-glitch"
                data-text="CRITICAL ERROR: SLEEP MODE DETECTED"
              >
                CRITICAL ERROR: SLEEP MODE DETECTED
              </h1>

              <div className="cyber-terminal" aria-live="polite">
                <div className="cyber-terminal__line">
                  <span className="cyber-tag--err">[FATAL]</span>
                  <span>
                    Campus energy dropped below threshold on node{' '}
                    <strong>
                      {siteConfig.festName}-{siteConfig.festYear}
                    </strong>{' '}
                    ({siteConfig.hostFullName}).
                  </span>
                </div>
                <div className="cyber-terminal__line">
                  <span className="cyber-tag--del">[PURGED]</span>
                  <span>
                    <span className="cyber-strike">assignments.pdf</span> &rarr; temporarily
                    deleted (0 bytes remaining)
                  </span>
                </div>
                <div className="cyber-terminal__line">
                  <span className="cyber-tag--del">[PURGED]</span>
                  <span>
                    <span className="cyber-strike">attendance_75%.sys</span> &rarr; temporarily
                    deleted (suspended for {siteConfig.fullTitle})
                  </span>
                </div>
                <div className="cyber-terminal__line">
                  <span className="cyber-tag--del">[PURGED]</span>
                  <span>
                    <span className="cyber-strike">boredom.daemon</span> &rarr; permanently
                    terminated [PID 404]
                  </span>
                </div>
                <div className="cyber-terminal__line">
                  <span className="cyber-tag--sys">[READY]</span>
                  <span>
                    Emergency kernel for <strong>{siteConfig.fullTitle}</strong> (
                    {siteConfig.dates.fullRangeLabel}) standing by
                    <span className="cyber-cursor" aria-hidden="true" />
                  </span>
                </div>
              </div>

              <div className="cyber-actions">
                <div className="cyber-countdown">
                  <div className="cyber-countdown__num" key={secondsLeft}>
                    {secondsLeft}
                  </div>
                  <div className="cyber-countdown__meta">
                    <span>
                      Auto-reboot in <strong>{secondsLeft}s</strong>
                    </span>
                    <div className="cyber-bar-track">
                      <div className="cyber-bar-fill" />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="cyber-force-btn"
                  onClick={triggerReboot}
                >
                  <Zap size={18} strokeWidth={2.5} aria-hidden="true" />
                  <span>Force Reboot / Bypass</span>
                </button>
              </div>

              <p className="cyber-hint">
                Press Enter / Space or click Force Reboot to launch {siteConfig.fullTitle}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* PHASE 2: RAPID TERMINAL REBOOT LOG */}
      {phase === 'reboot' && (
        <section className="cyber-reboot" aria-live="polite">
          <div className="cyber-reboot__inner">
            <div className="cyber-reboot__header">
              <span>
                &gt;&gt; {siteConfig.festName}_KERNEL_BOOTLOADER v{siteConfig.festYear}
              </span>
              <span
                style={{
                  color: isBreach ? 'var(--cyber-magenta)' : 'var(--cyber-yellow)',
                }}
              >
                {isBreach ? 'BREACH!' : 'OVERRIDING...'}
              </span>
            </div>

            <div className="cyber-reboot__log">
              {REBOOT_LOG.slice(0, visibleLogs).map((entry) => (
                <div key={entry.text} className="cyber-reboot__line">
                  <span
                    className={`cyber-reboot__tag cyber-reboot__tag--${entry.tone}`}
                  >
                    {entry.tag}
                  </span>
                  <span>{entry.text}</span>
                </div>
              ))}
            </div>

            <div className="cyber-reboot__progress">
              <div className="cyber-reboot__progress-meta">
                <span>Initializing {siteConfig.fullTitle}</span>
                <span>{progressPct}%</span>
              </div>
              <div className="cyber-reboot__track">
                <div
                  className="cyber-reboot__fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PHASE 3: SPLIT-SCREEN SHATTER REVEAL (directly uncovers the real site) */}
      {phase === 'shatter' && (
        <div
          className={`cyber-shatter ${shardsFlying ? 'cyber-shatter--fly' : ''}`}
          aria-hidden="true"
        >
          <div className="cyber-shard cyber-shard--tl" data-label={siteConfig.fullTitle} />
          <div className="cyber-shard cyber-shard--tr" data-label={siteConfig.fullTitle} />
          <div className="cyber-shard cyber-shard--bl" data-label={siteConfig.fullTitle} />
          <div className="cyber-shard cyber-shard--br" data-label={siteConfig.fullTitle} />

          {/* Glowing neon crack seams matching exact polygon splits */}
          <svg
            className="cyber-crack-svg"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <g fill="none" strokeLinecap="round">
              <line x1="46" y1="0" x2="42" y2="44" stroke="#00f0ff" strokeWidth="0.9" />
              <line x1="0" y1="58" x2="42" y2="44" stroke="#ff0055" strokeWidth="0.9" />
              <line x1="42" y1="44" x2="60" y2="55" stroke="#ffffff" strokeWidth="1.25" />
              <line x1="60" y1="55" x2="100" y2="40" stroke="#00f0ff" strokeWidth="0.9" />
              <line x1="60" y1="55" x2="56" y2="100" stroke="#fcee0a" strokeWidth="0.9" />
            </g>
          </svg>
        </div>
      )}
    </div>
  );
}
