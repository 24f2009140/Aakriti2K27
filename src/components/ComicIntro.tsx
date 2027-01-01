import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { AlertTriangle, SkipForward, Volume2, VolumeX, Zap } from 'lucide-react';
import repairBotStoryboard from '../assets/repair-bot-storyboard.png';
import { assets } from '../config/assets';
import { siteConfig } from '../config/siteConfig';

interface ComicIntroProps {
  onComplete: () => void;
  heroTitleRef: RefObject<HTMLHeadingElement | null>;
}

type IntroPhase = 'poweron' | 'crash' | 'reboot' | 'crack' | 'shatter';

interface RebootLogEntry {
  tag: string;
  tone: 'cyan' | 'magenta' | 'yellow';
  text: string;
  detail?: boolean;
}

const CRASH_DUMP_LINES = [
  { ts: '0.418902', cls: 'err', text: 'BUG: unable to handle page fault for address: 0xffff9a2c002027ff' },
  { ts: '0.419114', cls: 'sys', text: '#PF: supervisor read access in kernel mode | error_code(0x0000)' },
  { ts: '0.419428', cls: 'del', text: `RIP: 0010:${siteConfig.festName.toLowerCase()}_core_init+0x4a/0x90 [${siteConfig.hostName.toLowerCase()}_ucem_${siteConfig.festYear.toLowerCase()}]` },
  { ts: '0.419690', cls: 'dim', text: 'RSP: 0018:ffffb4f2008a3de0  EFLAGS: 00010286  ORIG_RAX: ffffffffffffffff' },
  { ts: '0.419912', cls: 'dim', text: 'RAX: 0000000000000000  RBX: ffff9a2c14202700  RCX: 000000000000000b' },
  { ts: '0.420145', cls: 'dim', text: 'RDX: 00000000deadbeef  RSI: 00007ffc92f11a00  RDI: 0000000000000001' },
  { ts: '0.420388', cls: 'err', text: 'Call Trace: load_runtime() → net_sock_connect() → ERR_CONNECTION_ABORTED' },
  { ts: '0.420612', cls: 'err', text: 'Kernel panic - not syncing: Attempted to kill init! exitcode=0x0000000b' },
  { ts: '0.420841', cls: 'sys', text: `---[ end Kernel panic - core dumped to /var/crash/${siteConfig.festName.toLowerCase()}-${siteConfig.festYear.toLowerCase()}.core ]---` },
];

const REBOOT_LOG: RebootLogEntry[] = [
  { tag: '[  OK  ]', tone: 'cyan', text: 'Crash dump cleared. Restoring festival data.' },
  { tag: '[PURGED]', tone: 'magenta', text: 'Cleared faulted pages [0xffff9a2c00202700..0xffff9a2c00202fff]', detail: true },
  { tag: '[  OK  ]', tone: 'cyan', text: 'Tech Events loaded' },
  { tag: '[  OK  ]', tone: 'cyan', text: 'Cultural Events loaded' },
  { tag: '[  OK  ]', tone: 'cyan', text: `Festival dates restored: ${siteConfig.dates.fullRangeLabel}` },
  { tag: '[  OK  ]', tone: 'cyan', text: `Loaded kernel module: ${siteConfig.hostName.toLowerCase()}_ucem_net.ko`, detail: true },
  { tag: '[  OK  ]', tone: 'cyan', text: 'Started Display Manager — canvas grid online', detail: true },
  { tag: '[ CRIT ]', tone: 'magenta', text: `BREACHING VIEWPORT :: HANDOVER TO ${siteConfig.fullTitle}` },
];

const HEX_TOKENS = ['0xEF', '0xFF', '00', '2K', '27', '0B', 'A2', 'C9', '7F', 'DE', 'AD', 'BE'];
const SECTOR_BYTES = ['4A', '4E', '54', '55', '48', '2D', '41', '41', '4B', '52', '49', '54', '49', '2D', '32', '4B', '32', '37', 'EF', 'FF'];
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*@!';

/**
 * Tiny zero-dependency Web Audio synth for sci-fi boot ticks, charge whine & shatter boom.
 */
function createSfxEngine() {
  let ctx: AudioContext | null = null;
  const getCtx = () => {
    if (typeof window === 'undefined') return null;
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume();
    }
    return ctx;
  };

  return {
    tick(freq = 880) {
      const ac = getCtx();
      if (!ac) return;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, ac.currentTime);
      gain.gain.setValueAtTime(0.03, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.045);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + 0.05);
    },
    charge() {
      const ac = getCtx();
      if (!ac) return;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, ac.currentTime);
      osc.frequency.exponentialRampToValueAtTime(920, ac.currentTime + 0.34);
      gain.gain.setValueAtTime(0.045, ac.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.36);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start();
      osc.stop(ac.currentTime + 0.38);
    },
    shatter() {
      const ac = getCtx();
      if (!ac) return;
      const now = ac.currentTime;
      // Filtered white noise burst for glass crack
      const len = Math.floor(ac.sampleRate * 0.45);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ac.sampleRate * 0.14));
      }
      const noise = ac.createBufferSource();
      noise.buffer = buf;
      const filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2400, now);
      filter.frequency.exponentialRampToValueAtTime(520, now + 0.4);
      const nGain = ac.createGain();
      nGain.gain.setValueAtTime(0.14, now);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(ac.destination);
      noise.start(now);

      // Sub-bass impact drop
      const sub = ac.createOscillator();
      const sGain = ac.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(140, now);
      sub.frequency.exponentialRampToValueAtTime(34, now + 0.5);
      sGain.gain.setValueAtTime(0.22, now);
      sGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
      sub.connect(sGain);
      sGain.connect(ac.destination);
      sub.start(now);
      sub.stop(now + 0.54);
    },
    close() {
      if (ctx) {
        void ctx.close();
        ctx = null;
      }
    },
  };
}

/**
 * 60fps falling hex-byte rain behind the kernel panic & reboot screens.
 */
function HexRainCanvas({ intense }: { intense: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intenseRef = useRef(intense);

  useEffect(() => {
    intenseRef.current = intense;
  }, [intense]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cols = 0;
    let drops: number[] = [];
    let raf = 0;
    let tick = 0;
    const colWidth = 34;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.max(10, Math.floor(width / colWidth));
      drops = Array.from({ length: cols }, () => Math.random() * (height / 18));
    };

    const draw = () => {
      tick += 1;
      ctx.fillStyle = intenseRef.current ? 'rgba(3, 4, 10, 0.24)' : 'rgba(5, 5, 10, 0.16)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = '600 11px "JetBrains Mono", Consolas, monospace';

      if (tick % 2 === 0) {
        const speed = intenseRef.current ? 2.1 : 0.78;
        for (let i = 0; i < cols; i++) {
          const x = i * colWidth + 6;
          const y = drops[i] * 18;
          const token = HEX_TOKENS[(i + Math.floor(tick / 3)) % HEX_TOKENS.length];
          const isHot = (i * 7 + Math.floor(tick / 6)) % 11 === 0;

          if (intenseRef.current) {
            ctx.fillStyle = isHot
              ? 'rgba(252, 238, 10, 0.38)'
              : i % 3 === 0
                ? 'rgba(0, 240, 255, 0.28)'
                : 'rgba(255, 0, 85, 0.2)';
          } else {
            ctx.fillStyle = isHot
              ? 'rgba(255, 0, 85, 0.24)'
              : 'rgba(0, 240, 255, 0.11)';
          }

          ctx.fillText(token, x, y);

          if (y > height + 30 && Math.random() > 0.94) {
            drops[i] = -Math.random() * 6;
          } else {
            drops[i] += speed;
          }
        }
      }

      raf = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener('resize', resize);
    raf = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="cyber-hex-rain" aria-hidden="true" />;
}

/**
 * Mini glowing oscilloscope / signal-overload waveform inside the crash window.
 */
function PanicWaveformCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = 110;
    const h = 24;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let phase = 0;
    let raf = 0;
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      ctx.lineWidth = 1.6;
      ctx.strokeStyle = phase % 40 < 20 ? '#ff0055' : '#fcee0a';
      ctx.shadowBlur = 6;
      ctx.shadowColor = ctx.strokeStyle;

      for (let x = 0; x <= w; x += 3) {
        const spike =
          Math.sin((x + phase * 3.2) * 0.22) * 5 +
          (Math.random() - 0.5) * (prefersReduced ? 1 : 9);
        const y = Math.max(2, Math.min(h - 2, h / 2 + spike));
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
      phase += 1;
      if (!prefersReduced) raf = window.requestAnimationFrame(render);
    };

    render();
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={canvasRef} className="cyber-waveform" aria-hidden="true" />;
}

/**
 * Radial cyberpunk hyperspace warp streaks rushing outward during reboot -> crack.
 */
function WarpStreaksCanvas({ boost }: { boost: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const boostRef = useRef(boost);

  useEffect(() => {
    boostRef.current = boost;
  }, [boost]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const colors = ['#00f0ff', '#ff0055', '#fcee0a', '#ffffff'];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const streaks = Array.from({ length: 56 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 56 + (Math.random() - 0.5) * 0.14;
      return {
        angle,
        dist: Math.random() * Math.max(width, height) * 0.5,
        speed: 8 + Math.random() * 14,
        len: 28 + Math.random() * 68,
        color: colors[i % colors.length],
      };
    });

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxD = Math.hypot(cx, cy) + 80;
      const mult = boostRef.current ? 2.1 : 1;

      for (const s of streaks) {
        s.dist += s.speed * mult;
        if (s.dist - s.len > maxD) {
          s.dist = 18 + Math.random() * 40;
        }
        const x1 = cx + Math.cos(s.angle) * Math.max(0, s.dist - s.len * mult);
        const y1 = cy + Math.sin(s.angle) * Math.max(0, s.dist - s.len * mult);
        const x2 = cx + Math.cos(s.angle) * s.dist;
        const y2 = cy + Math.sin(s.angle) * s.dist;

        const alpha = Math.min(0.65, (s.dist / maxD) * (boostRef.current ? 0.85 : 0.42));
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = boostRef.current ? 2.2 : 1.25;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      raf = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize);
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="cyber-warp-canvas" aria-hidden="true" />;
}

/**
 * Explosive neon micro-shard & shockwave canvas burst synced to the 6-shard shatter.
 */
function ShatterBurstCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width * 0.5;
    const cy = height * 0.48;
    const colors = ['#00f0ff', '#ff0055', '#fcee0a', '#ffffff'];

    const sparks = Array.from({ length: 78 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 78 + (Math.random() - 0.5) * 0.35;
      const speed = 4 + Math.random() * 14;
      return {
        x: cx + (Math.random() - 0.5) * 40,
        y: cy + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 1.8 + Math.random() * 4.5,
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.35,
        life: 1,
        decay: 0.015 + Math.random() * 0.02,
        color: colors[i % colors.length],
        shard: i % 3 === 0,
      };
    });

    const rings = [
      { r: 8, maxR: Math.max(width, height) * 0.65, life: 1, color: '#00f0ff' },
      { r: 4, maxR: Math.max(width, height) * 0.48, life: 0.9, color: '#ff0055' },
    ];

    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (const ring of rings) {
        if (ring.life <= 0) continue;
        alive = true;
        ring.r += (ring.maxR - ring.r) * 0.14 + 4;
        ring.life -= 0.032;
        if (ring.life > 0) {
          ctx.beginPath();
          ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
          ctx.strokeStyle = ring.color;
          ctx.globalAlpha = ring.life * 0.72;
          ctx.lineWidth = 4 * ring.life;
          ctx.shadowBlur = 18;
          ctx.shadowColor = ring.color;
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
      }

      for (const s of sparks) {
        if (s.life <= 0) continue;
        alive = true;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy = s.vy * 0.96 + 0.16;
        s.rot += s.vrot;
        s.life -= s.decay;

        if (s.life > 0) {
          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rot);
          ctx.globalAlpha = s.life;
          ctx.fillStyle = s.color;
          ctx.shadowBlur = 10;
          ctx.shadowColor = s.color;
          if (s.shard) {
            // Tiny triangular flying glass shard
            ctx.beginPath();
            ctx.moveTo(0, -s.size * 1.4);
            ctx.lineTo(s.size, s.size);
            ctx.lineTo(-s.size * 0.8, s.size * 0.6);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.fillRect(-s.size * 0.6, -s.size * 0.6, s.size * 1.2, s.size * 1.2);
          }
          ctx.restore();
        }
      }

      ctx.globalAlpha = 1;
      if (alive) raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={canvasRef} className="cyber-burst-canvas" aria-hidden="true" />;
}

function RepairBot({ frame }: { frame: 'arrival' | 'connection' | 'online' }) {
  return (
    <div className="cyber-repair-bot" data-frame={frame} aria-hidden="true">
      <img src={repairBotStoryboard} alt="" width={2172} height={724} draggable={false} />
    </div>
  );
}

export function ComicIntro({ onComplete, heroTitleRef }: ComicIntroProps) {
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [phase, setPhase] = useState<IntroPhase>('poweron');
  const [secondsLeft, setSecondsLeft] = useState<number>(3);
  const [visibleDumpCount, setVisibleDumpCount] = useState<number>(0);
  const [visibleLogs, setVisibleLogs] = useState<number>(0);
  const [shardsFlying, setShardsFlying] = useState<boolean>(false);
  const [flashActive, setFlashActive] = useState<boolean>(false);
  const [dumpHexAddr, setDumpHexAddr] = useState<string>('0xffff9a2c00202700');
  const [telemetry, setTelemetry] = useState({ cpu: 98, mem: 99, temp: 94 });
  const [decodedTitle, setDecodedTitle] = useState<string>(siteConfig.fullTitle);
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(true);
  const [cursorCoords, setCursorCoords] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [clickRipples, setClickRipples] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [joltActive, setJoltActive] = useState<boolean>(false);
  const [titlePosition, setTitlePosition] = useState<CSSProperties>();
  const rippleIdRef = useRef(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLButtonElement>(null);

  const completedRef = useRef(false);
  const phaseRef = useRef<IntroPhase>('poweron');
  const timersRef = useRef<number[]>([]);
  const intervalsRef = useRef<number[]>([]);
  const sfxEnabledRef = useRef<boolean>(true);
  const sfxRef = useRef<ReturnType<typeof createSfxEngine> | null>(null);

  useEffect(() => {
    sfxEnabledRef.current = sfxEnabled;
  }, [sfxEnabled]);

  const clearAllTimers = useCallback(() => {
    while (timersRef.current.length > 0) {
      const id = timersRef.current.pop();
      if (id !== undefined) window.clearTimeout(id);
    }
    while (intervalsRef.current.length > 0) {
      const id = intervalsRef.current.pop();
      if (id !== undefined) window.clearInterval(id);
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
    sfxRef.current?.close();
    onComplete();
  }, [clearAllTimers, onComplete]);

  const triggerReboot = useCallback(
    (fromUserGesture = false) => {
      if (phaseRef.current !== 'crash' && phaseRef.current !== 'poweron') return;
      phaseRef.current = 'reboot';
      clearAllTimers();
      skipRef.current?.focus({ preventScroll: true });

      if (fromUserGesture && sfxEnabledRef.current) {
        sfxRef.current?.tick(1040);
      }

      setPhase('reboot');
      setVisibleLogs(0);

      const stepMs = 140;

      REBOOT_LOG.forEach((_, idx) => {
        schedule(() => {
          setVisibleLogs(idx + 1);
          if (sfxEnabledRef.current && fromUserGesture) {
            sfxRef.current?.tick(560 + idx * 75);
          }
        }, idx * stepMs);
      });

      const bootDoneMs = REBOOT_LOG.length * stepMs + 130;

      // Phase 3: Crack-spread tension beat + scrambled decode into AAKRITI 2K27
      schedule(() => {
        phaseRef.current = 'crack';
        setPhase('crack');
        if (sfxEnabledRef.current && fromUserGesture) {
          sfxRef.current?.charge();
        }

        const target = siteConfig.fullTitle;
        const decodeSteps = 8;
        for (let step = 0; step <= decodeSteps; step++) {
          schedule(() => {
            const locked = Math.floor((step / decodeSteps) * target.length);
            const next = target
              .split('')
              .map((ch, idx) =>
                ch === ' ' || idx < locked
                  ? ch
                  : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)],
              )
              .join('');
            setDecodedTitle(next);
          }, step * 34);
        }

        schedule(() => {
          // Phase 4: Flashbang + 6-shard explosion + canvas glass burst
          phaseRef.current = 'shatter';
          setPhase('shatter');
          setFlashActive(true);
          if (sfxEnabledRef.current && fromUserGesture) {
            sfxRef.current?.shatter();
          }

          schedule(() => {
            setShardsFlying(true);
          }, 70);

          schedule(() => {
            setFlashActive(false);
            finishIntro();
          }, 1120);
        }, 380);
      }, bootDoneMs);
    },
    [clearAllTimers, finishIntro, schedule],
  );

  useEffect(() => {
    completedRef.current = false;
    phaseRef.current = 'poweron';

    const rootStyle = document.documentElement.style;
    const previousOverflow = rootStyle.overflow;
    const previousGutter = rootStyle.scrollbarGutter;
    rootStyle.scrollbarGutter = 'stable';
    rootStyle.overflow = 'hidden';
    window.scrollTo({ top: 0, behavior: 'instant' });
    skipRef.current?.focus({ preventScroll: true });

    const cleanUp = () => {
      clearAllTimers();
      sfxRef.current?.close();
      rootStyle.overflow = previousOverflow;
      rootStyle.scrollbarGutter = previousGutter;
    };

    if (reducedMotion) {
      schedule(finishIntro, 700);
      return cleanUp;
    }

    const repairBotImage = new Image();
    repairBotImage.src = repairBotStoryboard;
    sfxRef.current = createSfxEngine();
    schedule(() => {
      phaseRef.current = 'crash';
      setPhase('crash');

      // Rapidly stream kernel dump lines in
      CRASH_DUMP_LINES.forEach((_, idx) => {
        schedule(() => {
          setVisibleDumpCount(idx + 1);
        }, (idx + 1) * 48);
      });

      // Live flickering memory address + panicking CPU/RAM/TEMP telemetry
      let offset = 0x2700;
      const hexId = window.setInterval(() => {
        offset = (offset + 0x10) & 0xffff;
        setDumpHexAddr(`0xffff9a2c0020${offset.toString(16).padStart(4, '0')}`);
      }, 90);
      intervalsRef.current.push(hexId);

      const telId = window.setInterval(() => {
        setTelemetry({
          cpu: 94 + Math.floor(Math.random() * 6),
          mem: 97 + Math.floor(Math.random() * 3),
          temp: 91 + Math.floor(Math.random() * 8),
        });
      }, 180);
      intervalsRef.current.push(telId);

      // 3-second auto-reboot countdown
      let remaining = 3;
      const cdId = window.setInterval(() => {
        remaining -= 1;
        if (remaining <= 0) {
          setSecondsLeft(0);
          window.clearInterval(cdId);
          triggerReboot(false);
        } else {
          setSecondsLeft(remaining);
        }
      }, 1000);
      intervalsRef.current.push(cdId);
    }, 720);

    return cleanUp;
  }, [clearAllTimers, finishIntro, reducedMotion, schedule, triggerReboot]);

  const aligningTitle = phase === 'crack' || phase === 'shatter';
  useLayoutEffect(() => {
    const title = heroTitleRef.current;
    if (!aligningTitle || !title) return;

    const align = () => {
      const { left, top, width } = title.getBoundingClientRect();
      setTitlePosition({
        '--intro-title-left': `${left}px`,
        '--intro-title-top': `${top}px`,
        '--intro-title-width': `${width}px`,
      } as CSSProperties);
    };
    align();
    const observer = new ResizeObserver(align);
    observer.observe(title);
    window.addEventListener('resize', align);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', align);
    };
  }, [aligningTitle, heroTitleRef]);

  const handleCrashBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (phaseRef.current !== 'crash') return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button')) return;

      const id = ++rippleIdRef.current;
      setClickRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setJoltActive(true);
      if (sfxEnabledRef.current) {
        sfxRef.current?.tick(260 + Math.floor(Math.random() * 240));
      }

      schedule(() => setJoltActive(false), 180);
      schedule(() => {
        setClickRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    },
    [schedule],
  );

  useEffect(() => {
    if (phase !== 'crash' || window.matchMedia('(pointer: coarse)').matches) return;
    const onMove = (e: MouseEvent) => {
      setCursorCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY) });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [phase]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        finishIntro();
      } else if (e.key === 'Tab') {
        const buttons = dialogRef.current?.querySelectorAll('button');
        if (!buttons?.length) return;
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        const boundary = e.shiftKey ? first : last;
        if (document.activeElement === boundary) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        }
      } else if (
        phaseRef.current === 'crash' &&
        !(e.target instanceof HTMLButtonElement) &&
        (e.key === 'Enter' || e.key === ' ')
      ) {
        e.preventDefault();
        triggerReboot(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [finishIntro, triggerReboot]);

  const skipButton = (
    <button ref={skipRef} type="button" className="cyber-skip-btn" onClick={finishIntro}>
      <SkipForward size={16} aria-hidden="true" />
      Skip Intro
    </button>
  );

  if (reducedMotion) {
    return (
      <div
        ref={dialogRef}
        className="cyber-intro cyber-intro--dissolve"
        role="dialog"
        aria-modal="true"
        aria-label={`${siteConfig.fullTitle} Intro`}
      >
        {skipButton}
        <div className="cyber-dissolve__content">
          <div className="cyber-poweron__brand">
            <p>{siteConfig.presentsLabel}</p>
            <strong>{siteConfig.fullTitle}</strong>
            <p>{siteConfig.dates.fullRangeLabel}</p>
          </div>
          <RepairBot frame="online" />
        </div>
      </div>
    );
  }

  const progressPct = Math.min(100, Math.round((visibleLogs / REBOOT_LOG.length) * 100));
  const isBreach = visibleLogs >= REBOOT_LOG.length;
  const repairBotFrame = isBreach ? 'online' : visibleLogs >= 3 ? 'connection' : 'arrival';
  const dumpComplete = visibleDumpCount >= CRASH_DUMP_LINES.length;
  const criticalUrgent = phase === 'crash' && secondsLeft <= 1;
  const ringCirc = 2 * Math.PI * 16;
  const ringOffset = ringCirc * (1 - progressPct / 100);

  return (
    <div
      ref={dialogRef}
      className={`cyber-intro ${phase === 'crash' ? 'cyber-intro--shake' : ''} ${
        criticalUrgent ? 'cyber-intro--urgent' : ''
      } ${joltActive ? 'cyber-intro--jolt' : ''} ${phase === 'crack' ? 'cyber-intro--charge' : ''} ${
        phase === 'shatter' ? 'cyber-intro--transparent' : ''
      }`}
      style={titlePosition}
      role="dialog"
      aria-modal="true"
      aria-label={`${siteConfig.fullTitle} Intro`}
    >
      {skipButton}
      {/* PHASE 0: CRT Phosphor Power-On Horizontal Line Expand */}
      {phase === 'poweron' && (
        <div className="cyber-poweron">
          <div className="cyber-poweron__beam" aria-hidden="true" />
          <div className="cyber-poweron__brand">
            <p>{siteConfig.presentsLabel}</p>
            <strong>{siteConfig.fullTitle}</strong>
          </div>
        </div>
      )}

      {/* Subtle falling hex-byte rain behind crash & reboot screens */}
      {(phase === 'crash' || phase === 'reboot' || phase === 'crack') && (
        <HexRainCanvas intense={phase === 'reboot' || phase === 'crack'} />
      )}

      {/* Radial hyperspace warp streaks during reboot & crack */}
      {(phase === 'reboot' || phase === 'crack') && (
        <WarpStreaksCanvas boost={phase === 'crack' || progressPct >= 62} />
      )}

      {/* Subtle CRT scanlines, sweep & intermittent horizontal signal tear */}
      <div className="cyber-crt" aria-hidden="true" />
      <div className="cyber-sweep" aria-hidden="true" />
      {phase === 'crash' && <div className="cyber-tear" aria-hidden="true" />}

      {/* Corner Lock-On HUD Reticles during crash */}
      {phase === 'crash' && (
        <div className="cyber-reticles" aria-hidden="true">
          <span className="ret ret-tl">+ PID:1 // SIGSEGV</span>
          <span className="ret ret-tr"><i className="rec-dot" /> REC // CORE_DUMP</span>
          <span className="ret ret-bl">
            X:{String(cursorCoords.x).padStart(4, '0')} Y:{String(cursorCoords.y).padStart(4, '0')} // CRITICAL
          </span>
          <span className="ret ret-br">{siteConfig.hostName}_UCEM // {siteConfig.festYear}</span>
        </div>
      )}

      {/* Cinema letterbox shutters closing on crack & opening on shatter */}
      {(phase === 'crack' || phase === 'shatter') && (
        <div
          className={`cyber-letterbox ${phase === 'shatter' ? 'cyber-letterbox--open' : ''}`}
          aria-hidden="true"
        >
          <div className="cyber-letterbox__bar cyber-letterbox__bar--top" />
          <div className="cyber-letterbox__bar cyber-letterbox__bar--bot" />
        </div>
      )}

      {/* Brief white flashbang */}
      <div
        className={`cyber-flashbang ${flashActive ? 'cyber-flashbang--boom' : ''}`}
        aria-hidden="true"
      />

      {/* PHASE 1: AUTHENTIC LINUX / TERMINAL KERNEL PANIC */}
      {phase === 'crash' && (
        <section className="cyber-crash" onClick={handleCrashBackdropClick}>
          <div className="cyber-crash__grid" aria-hidden="true" />
          {clickRipples.map((r) => (
            <span
              key={r.id}
              className="cyber-click-ripple"
              style={{ left: r.x, top: r.y }}
              aria-hidden="true"
            />
          ))}

          <div className="cyber-window">
            <div className="cyber-titlebar">
              <div className="cyber-titlebar__left">
                <span className="cyber-dot" aria-hidden="true" />
                <span>systemd-coredump[1]: /dev/nvme0n1p2 — tty1</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <button
                  type="button"
                  className="cyber-sfx-btn"
                  onClick={() => setSfxEnabled((v) => !v)}
                  title={sfxEnabled ? 'Mute reboot sound FX' : 'Enable reboot sound FX'}
                  aria-label={sfxEnabled ? 'Mute reboot sound FX' : 'Enable reboot sound FX'}
                >
                  {sfxEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
                  <span>{sfxEnabled ? 'SFX' : 'MUTE'}</span>
                </button>
                <span className="cyber-code cyber-log-detail">SIGSEGV (11) &bull; 0x000000EF</span>
              </div>
            </div>

            <div className="cyber-body">
              <div className="cyber-brand-row">
                <div className="cyber-warning-badge">
                  <AlertTriangle size={15} strokeWidth={2.5} aria-hidden="true" />
                  <span>Kernel Panic — Not Syncing</span>
                </div>

                {/* Live panicking hardware telemetry strip + oscilloscope */}
                <div className="cyber-telemetry" aria-hidden="true">
                  <PanicWaveformCanvas />
                  <span className="tel-chip tel-chip--err">CPU {telemetry.cpu}%</span>
                  <span className="tel-chip tel-chip--err">MEM {telemetry.mem}%</span>
                  <span className="tel-chip tel-chip--warn">{telemetry.temp}&deg;C</span>
                </div>

                <div className="cyber-brand-logos" aria-hidden="true">
                  <img src={assets.logos.jntuh} alt="" className="cyber-logo-jntuh" />
                  <img src={assets.logos.aakriti} alt="" className="cyber-logo-aakriti" />
                </div>
              </div>

              <h1
                className="cyber-headline cyber-glitch"
                data-text="FATAL EXCEPTION: 0x000000EF — SEGFAULT"
              >
                FATAL EXCEPTION: 0x000000EF — SEGFAULT
              </h1>

              <div className="cyber-terminal cyber-terminal--dump" aria-hidden="true">
                {CRASH_DUMP_LINES.slice(0, visibleDumpCount).map((line) => (
                  <div key={line.ts} className={`cyber-terminal__line cyber-dump-enter ${line.cls === 'dim' ? 'cyber-log-detail' : ''}`}>
                    <span className="cyber-ts">[{line.ts}]</span>
                    <span className={`cyber-dump--${line.cls}`}>{line.text}</span>
                  </div>
                ))}
                {dumpComplete && (
                  <div className="cyber-terminal__line cyber-dump-enter">
                    <span className="cyber-ts">[0.421009]</span>
                    <span className="cyber-dump--sys">
                      root@{siteConfig.hostName.toLowerCase()}-ucem:~# awaiting forced recovery
                      <span className="cyber-cursor" aria-hidden="true" />
                    </span>
                  </div>
                )}
              </div>

              <div className="cyber-actions">
                <div className="cyber-countdown">
                  <div className="cyber-countdown__num" key={secondsLeft}>
                    {secondsLeft}
                  </div>
                  <div className="cyber-countdown__meta">
                    <span>
                      Kernel reboot in <strong>{secondsLeft}s</strong>
                    </span>
                    <div className="cyber-bar-track">
                      <div className="cyber-bar-fill" />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="cyber-force-btn"
                  onClick={() => triggerReboot(true)}
                >
                  <Zap size={18} strokeWidth={2.5} aria-hidden="true" />
                  <span>Force Reboot</span>
                </button>
              </div>

              <div className="cyber-hint-row">
                <span className="cyber-dump-addr">DUMP: {dumpHexAddr}</span>
                <span className="cyber-hint">
                  Esc skips the intro
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PHASE 2 & 3: RAPID SYSTEMD REBOOT LOG + CRACK IGNITION & DECODE */}
      {(phase === 'reboot' || phase === 'crack') && (
        <section
          className={`cyber-reboot ${phase === 'crack' ? 'cyber-reboot--pulse' : ''}`}
          aria-label="Festival system recovery"
        >
          <div className="cyber-reboot__inner">
            <div className="cyber-reboot__header">
              <span>
                &gt;&gt; INITRAMFS // {siteConfig.festName}_KERNEL_RECOVERY v{siteConfig.festYear}
              </span>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
                <svg className="cyber-ring" viewBox="0 0 40 40" aria-hidden="true">
                  <circle cx="20" cy="20" r="16" className="cyber-ring__track" />
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    className="cyber-ring__arc"
                    style={{
                      strokeDasharray: ringCirc,
                      strokeDashoffset: ringOffset,
                    }}
                  />
                </svg>
                <span
                  style={{
                    color: isBreach ? 'var(--cyber-magenta)' : 'var(--cyber-yellow)',
                  }}
                >
                  {phase === 'crack' ? 'FRACTURE!' : isBreach ? 'BREACH!' : 'RECOVERING...'}
                </span>
              </div>
            </div>

            <div className="cyber-reboot__body">
              <div className="cyber-reboot__log">
                {REBOOT_LOG.slice(0, visibleLogs).map((entry) => (
                  <div key={entry.text} className={`cyber-reboot__line ${entry.detail ? 'cyber-log-detail' : ''}`}>
                    <span className={`cyber-reboot__tag cyber-reboot__tag--${entry.tone}`}>
                      {entry.tag}
                    </span>
                    <span>{entry.text}</span>
                  </div>
                ))}
              </div>
              <RepairBot frame={repairBotFrame} />
            </div>

            <div className="cyber-reboot__progress">
              <div className="cyber-reboot__progress-meta">
                <span>Restoring {siteConfig.fullTitle}</span>
                <span>{progressPct}%</span>
              </div>
              <div className="cyber-reboot__track">
                <div className="cyber-reboot__fill" style={{ width: `${progressPct}%` }} />
              </div>

              {/* Live memory sector restoration grid */}
              <div className="cyber-sector-grid" aria-hidden="true">
                {SECTOR_BYTES.map((byte, idx) => {
                  const threshold = ((idx + 1) / SECTOR_BYTES.length) * 100;
                  const active = progressPct >= threshold;
                  return (
                    <span
                      key={`${byte}-${idx}`}
                      className={`cyber-sector ${active ? 'cyber-sector--ok' : ''}`}
                    >
                      {byte}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {phase === 'crack' && (
            <div className="cyber-breach-flash" aria-hidden="true">
              <svg
                className="cyber-crack-svg cyber-crack-svg--ignite"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                <g fill="none" strokeLinecap="round">
                  <line x1="34" y1="0" x2="38" y2="42" stroke="#00f0ff" strokeWidth="1.05" />
                  <line x1="70" y1="0" x2="64" y2="54" stroke="#ff0055" strokeWidth="0.95" />
                  <line x1="0" y1="52" x2="38" y2="42" stroke="#ff0055" strokeWidth="0.95" />
                  <line x1="38" y1="42" x2="64" y2="54" stroke="#ffffff" strokeWidth="1.45" />
                  <line x1="64" y1="54" x2="100" y2="44" stroke="#00f0ff" strokeWidth="1.05" />
                  <line x1="38" y1="42" x2="30" y2="100" stroke="#fcee0a" strokeWidth="0.95" />
                  <line x1="64" y1="54" x2="68" y2="100" stroke="#fcee0a" strokeWidth="1.05" />
                </g>
              </svg>

              {/* Dual counter-rotating target lock rings */}
              <svg className="cyber-lock-rings" viewBox="0 0 240 240">
                <circle
                  cx="120"
                  cy="120"
                  r="106"
                  className="lock-ring lock-ring--outer"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="82"
                  className="lock-ring lock-ring--inner"
                />
              </svg>

            </div>
          )}
        </section>
      )}

      {phase === 'crack' && (
        <div className="hero-title cyber-glitch cyber-reveal-title" data-text={decodedTitle} aria-hidden="true">
          {decodedTitle}
        </div>
      )}

      {/* PHASE 4: 6-SHARD POLYGON SHATTER + CANVAS GLASS/SPARK EXPLOSION */}
      {phase === 'shatter' && (
        <div
          className={`cyber-shatter ${shardsFlying ? 'cyber-shatter--fly' : ''}`}
          aria-hidden="true"
        >
          <ShatterBurstCanvas />

          {[1, 2, 3, 4, 5, 6].map((shard) => (
            <div key={shard} className={`cyber-shard cyber-shard--${shard}`}>
              <div className="hero-title cyber-reveal-title">{siteConfig.fullTitle}</div>
            </div>
          ))}

          <svg className="cyber-crack-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
            <g fill="none" strokeLinecap="round">
              <line x1="34" y1="0" x2="38" y2="42" stroke="#00f0ff" strokeWidth="1.0" />
              <line x1="70" y1="0" x2="64" y2="54" stroke="#ff0055" strokeWidth="0.9" />
              <line x1="0" y1="52" x2="38" y2="42" stroke="#ff0055" strokeWidth="0.9" />
              <line x1="38" y1="42" x2="64" y2="54" stroke="#ffffff" strokeWidth="1.35" />
              <line x1="64" y1="54" x2="100" y2="44" stroke="#00f0ff" strokeWidth="1.0" />
              <line x1="38" y1="42" x2="30" y2="100" stroke="#fcee0a" strokeWidth="0.9" />
              <line x1="64" y1="54" x2="68" y2="100" stroke="#fcee0a" strokeWidth="1.0" />
            </g>
          </svg>
        </div>
      )}
    </div>
  );
}
