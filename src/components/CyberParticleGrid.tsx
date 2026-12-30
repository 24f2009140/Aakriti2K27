import { useEffect, useRef } from 'react';

const PALETTE = ['#00f0ff', '#ff0055', '#fcee0a'];
const GRID_STEP = 64;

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

    const maybeSpawnPulse = () => {
      if (pulses.length > 5 || Math.random() > 0.035) return;
      const horizontal = Math.random() > 0.4;
      const color = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      if (horizontal) {
        const row = Math.floor(Math.random() * Math.max(1, Math.floor(height / GRID_STEP)));
        pulses.push({
          horizontal: true,
          x: -80,
          y: row * GRID_STEP,
          speed: 3.4 + Math.random() * 3.8,
          len: 65 + Math.random() * 85,
          color,
        });
      } else {
        const col = Math.floor(Math.random() * Math.max(1, Math.floor(width / GRID_STEP)));
        pulses.push({
          horizontal: false,
          x: col * GRID_STEP,
          y: -80,
          speed: 3.4 + Math.random() * 3.8,
          len: 65 + Math.random() * 85,
          color,
        });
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
        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i];
          if (p.horizontal) {
            p.x += p.speed;
            const grad = ctx.createLinearGradient(p.x - p.len, p.y, p.x, p.y);
            grad.addColorStop(0, 'transparent');
            grad.addColorStop(1, p.color);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(p.x - p.len, p.y + 0.5);
            ctx.lineTo(p.x, p.y + 0.5);
            ctx.stroke();
            if (p.x - p.len > width) pulses.splice(i, 1);
          } else {
            p.y += p.speed;
            const grad = ctx.createLinearGradient(p.x, p.y - p.len, p.x, p.y);
            grad.addColorStop(0, 'transparent');
            grad.addColorStop(1, p.color);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(p.x + 0.5, p.y - p.len);
            ctx.lineTo(p.x + 0.5, p.y);
            ctx.stroke();
            if (p.y - p.len > height) pulses.splice(i, 1);
          }
        }
      }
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
      drawParticles();
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resize);
    parent.addEventListener('mousemove', onMouseMove);
    parent.addEventListener('mouseleave', onMouseLeave);
    resize();
    tick();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      parent.removeEventListener('mousemove', onMouseMove);
      parent.removeEventListener('mouseleave', onMouseLeave);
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
