import { useEffect, useRef } from 'react';

const PALETTE = ['#00f0ff', '#ff0055', '#fcee0a'];
const GRID_STEP = 64;

interface RGB {
  r: number;
  g: number;
  b: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
}

interface Pulse {
  horizontal: boolean;
  x: number;
  y: number;
  speed: number;
  len: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  decay: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  color: string;
}

function hexToRgb(hex: string): RGB {
  const clean = hex.replace('#', '');
  return {
    r: parseInt(clean.slice(0, 2), 16),
    g: parseInt(clean.slice(2, 4), 16),
    b: parseInt(clean.slice(4, 6), 16),
  };
}

function rgbToCss(c: RGB): string {
  return `rgb(${c.r}, ${c.g}, ${c.b})`;
}

/** Neon-bright blend of two pulse colors so collisions glow vibrantly. */
function mixNeonColors(hexA: string, hexB: string): string {
  if (hexA === hexB) return hexA;
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const mixed: RGB = {
    r: Math.min(255, Math.round((a.r + b.r) * 0.72)),
    g: Math.min(255, Math.round((a.g + b.g) * 0.72)),
    b: Math.min(255, Math.round((a.b + b.b) * 0.72)),
  };
  return rgbToCss(mixed);
}

export function CyberParticleGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let frameTick = 0;
    let particles: Particle[] = [];
    const pulses: Pulse[] = [];
    const sparks: Spark[] = [];
    const shockwaves: Shockwave[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const initParticles = () => {
      particles = [];
      const count = Math.max(26, Math.min(78, Math.floor((width * height) / 18000)));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 1.9 + 1.1,
          color: PALETTE[i % PALETTE.length],
          alpha: Math.random() * 0.42 + 0.3,
        });
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = parent.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onMouseLeave = () => {
      pointer.active = false;
    };

    const onClick = (e: MouseEvent) => {
      if (prefersReduced) return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a, input, select, [role="dialog"]')) return;
      const rect = parent.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      const cA = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      const cB = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      spawnFirework(cx, cy, cA, cB);
    };

    const spawnFirework = (x: number, y: number, colorA: string, colorB: string) => {
      const blended = mixNeonColors(colorA, colorB);

      // Keep spark pool capped for rock-solid 60fps
      if (sparks.length > 260) {
        sparks.splice(0, 40);
      }

      const burstCount = 22 + Math.floor(Math.random() * 10);
      for (let i = 0; i < burstCount; i++) {
        const angle = (Math.PI * 2 * i) / burstCount + (Math.random() - 0.5) * 0.25;
        const speed = 1.6 + Math.random() * 4.2;
        // Majority sparks are the blended color, accented with both parent hues + white core
        const roll = Math.random();
        const sparkColor =
          roll < 0.62 ? blended : roll < 0.8 ? colorA : roll < 0.94 ? colorB : '#ffffff';

        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 1.4 + Math.random() * 2.1,
          life: 1,
          decay: 0.018 + Math.random() * 0.018,
          color: sparkColor,
        });
      }

      shockwaves.push({
        x,
        y,
        radius: 4,
        maxRadius: 48 + Math.random() * 26,
        life: 1,
        color: blended,
      });
    };

    const maybeSpawnPulse = () => {
      // Much higher frequency for lively horizontal + vertical streams & collisions
      if (pulses.length >= 20 || Math.random() > 0.22) return;
      const horizontal = Math.random() > 0.45;
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      if (horizontal) {
        const row = Math.floor(Math.random() * Math.max(1, Math.floor(height / GRID_STEP)));
        pulses.push({
          horizontal: true,
          x: -60,
          y: row * GRID_STEP,
          speed: 3.4 + Math.random() * 3.8,
          len: 68 + Math.random() * 82,
          color,
        });
      } else {
        const col = Math.floor(Math.random() * Math.max(1, Math.floor(width / GRID_STEP)));
        pulses.push({
          horizontal: false,
          x: col * GRID_STEP,
          y: -60,
          speed: 3.4 + Math.random() * 3.8,
          len: 68 + Math.random() * 82,
          color,
        });
      }
    };

    const detectCollisions = () => {
      const removed = new Set<number>();
      const hitRadius = 18;

      for (let i = 0; i < pulses.length; i++) {
        if (removed.has(i)) continue;
        const a = pulses[i];

        for (let j = i + 1; j < pulses.length; j++) {
          if (removed.has(j)) continue;
          const b = pulses[j];

          // Collide when two pulse heads cross paths closely (usually perpendicular)
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (dx * dx + dy * dy <= hitRadius * hitRadius) {
            const cx = (a.x + b.x) * 0.5;
            const cy = (a.y + b.y) * 0.5;
            // Only explode if inside visible viewport
            if (cx >= 0 && cx <= width && cy >= 0 && cy <= height) {
              spawnFirework(cx, cy, a.color, b.color);
              removed.add(i);
              removed.add(j);
              break;
            }
          }
        }
      }

      if (removed.size > 0) {
        for (let i = pulses.length - 1; i >= 0; i--) {
          if (removed.has(i)) pulses.splice(i, 1);
        }
      }
    };

    const drawGrid = (offset: number) => {
      ctx.save();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.065)';
      ctx.beginPath();
      for (let x = 0; x <= width; x += GRID_STEP) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = (offset % GRID_STEP) - GRID_STEP; y <= height; y += GRID_STEP) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      if (!prefersReduced) {
        maybeSpawnPulse();

        // Advance pulses
        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i];
          if (p.horizontal) {
            p.x += p.speed;
            if (p.x - p.len > width) pulses.splice(i, 1);
          } else {
            p.y += p.speed;
            if (p.y - p.len > height) pulses.splice(i, 1);
          }
        }

        // Check head-on / crossing collisions -> fireworks
        detectCollisions();

        // Draw surviving pulses with glowing head dot
        for (let i = 0; i < pulses.length; i++) {
          const p = pulses[i];
          if (p.horizontal) {
            const grad = ctx.createLinearGradient(p.x - p.len, p.y, p.x, p.y);
            grad.addColorStop(0, 'transparent');
            grad.addColorStop(1, p.color);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(p.x - p.len, p.y + 0.5);
            ctx.lineTo(p.x, p.y + 0.5);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(p.x, p.y + 0.5, 2.3, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.fill();
            ctx.shadowBlur = 0;
          } else {
            const grad = ctx.createLinearGradient(p.x, p.y - p.len, p.x, p.y);
            grad.addColorStop(0, 'transparent');
            grad.addColorStop(1, p.color);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(p.x + 0.5, p.y - p.len);
            ctx.lineTo(p.x + 0.5, p.y);
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(p.x + 0.5, p.y, 2.3, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = p.color;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }
      ctx.restore();
    };

    const drawFireworks = () => {
      if (sparks.length === 0 && shockwaves.length === 0) return;

      ctx.save();
      // Expanding collision shockwave rings
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.radius += (sw.maxRadius - sw.radius) * 0.14 + 0.8;
        sw.life -= 0.036;
        if (sw.life <= 0) {
          shockwaves.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = sw.color;
        ctx.globalAlpha = sw.life * 0.65;
        ctx.lineWidth = 2 * sw.life;
        ctx.shadowBlur = 12;
        ctx.shadowColor = sw.color;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // Firework spark trails
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        const prevX = s.x;
        const prevY = s.y;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy = s.vy * 0.96 + 0.045; // slight drag + gentle gravity
        s.life -= s.decay;

        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = s.life;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size * s.life;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(prevX, prevY);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * s.life * 0.75, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = s.color;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      ctx.globalAlpha = 1;
      ctx.restore();
    };

    const drawParticles = () => {
      const linkDist = 128;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];

        if (pointer.active) {
          const dx = a.x - pointer.x;
          const dy = a.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 18000 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (135 - dist) / 135;
            a.x += (dx / dist) * force * 2.0;
            a.y += (dy / dist) * force * 2.0;
          }
        }

        if (!prefersReduced) {
          a.x += a.vx;
          a.y += a.vy;
        }

        if (a.x < -10) a.x = width + 10;
        if (a.x > width + 10) a.x = -10;
        if (a.y < -10) a.y = height + 10;
        if (a.y > height + 10) a.y = -10;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2);
        ctx.fillStyle = a.color;
        ctx.globalAlpha = a.alpha;
        ctx.shadowBlur = 10;
        ctx.shadowColor = a.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = a.color;
            ctx.globalAlpha = (1 - dist / linkDist) * 0.2;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        if (pointer.active) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.sqrt(pdx * pdx + pdy * pdy);
          if (pdist < 160) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = '#fcee0a';
            ctx.globalAlpha = (1 - pdist / 160) * 0.32;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      frameTick += prefersReduced ? 0 : 0.4;
      ctx.clearRect(0, 0, width, height);
      drawGrid(frameTick);
      drawFireworks();
      drawParticles();
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize);
    parent.addEventListener('mousemove', onMouseMove);
    parent.addEventListener('mouseleave', onMouseLeave);
    parent.addEventListener('click', onClick);
    resize();
    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      parent.removeEventListener('mousemove', onMouseMove);
      parent.removeEventListener('mouseleave', onMouseLeave);
      parent.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        display: 'block',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
