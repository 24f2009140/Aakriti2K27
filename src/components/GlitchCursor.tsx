import { useEffect } from 'react';

const EDITABLE_SELECTOR = 'input, textarea, select, [contenteditable="true"]';
const INTERACTIVE_SELECTOR = 'a, button, [role="button"], label, summary';

const CURSOR_PATH = 'M0 0V28L7 21L12 32L17 30L12 19H22Z';

const shapeSvg = (fill: string) =>
  `<svg width="24" height="34" viewBox="0 0 24 34"><path fill="${fill}" d="${CURSOR_PATH}"/></svg>`;

/**
 * Integrates the custom RGB glitch cursor (fine pointers only) and disables
 * dragging and text selection across the site while keeping form controls usable.
 */
export function GlitchCursor() {
  useEffect(() => {
    // 1) Disable dragging and text selection globally (allow inside form inputs)
    const antiSelectStyle = document.createElement('style');
    antiSelectStyle.id = 'no-drag-select-style';
    antiSelectStyle.textContent = `
      html, body {
        -webkit-user-select: none !important;
        -moz-user-select: none !important;
        -ms-user-select: none !important;
        user-select: none !important;
        -webkit-touch-callout: none !important;
      }
      img, a, svg, canvas {
        -webkit-user-drag: none !important;
        user-drag: none !important;
      }
      input, textarea, select, [contenteditable="true"] {
        -webkit-user-select: text !important;
        -moz-user-select: text !important;
        -ms-user-select: text !important;
        user-select: text !important;
      }
    `;
    document.head.appendChild(antiSelectStyle);

    const preventDrag = (e: DragEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest(EDITABLE_SELECTOR)) return;
      e.preventDefault();
    };

    const preventSelect = (e: Event) => {
      const target = e.target instanceof Element ? e.target : null;
      if (target?.closest(EDITABLE_SELECTOR)) return;
      e.preventDefault();
    };

    document.addEventListener('dragstart', preventDrag);
    document.addEventListener('selectstart', preventSelect);

    // 2) Custom glitch cursor (fine pointers only)
    const supportsFinePointer = window.matchMedia('(pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cursorStyle: HTMLStyleElement | null = null;
    let cur: HTMLDivElement | null = null;
    let rafId = 0;

    const hide = () => {
      if (cur) cur.style.opacity = '0';
      document.documentElement.classList.remove('gc-on');
    };

    let hover = false;

    const onPointerMove = (e: PointerEvent) => {
      if (!cur) return;
      if (e.pointerType === 'touch') {
        hide();
        return;
      }
      const target = e.target instanceof Element ? e.target : null;
      const typing = Boolean(target?.closest(EDITABLE_SELECTOR));
      hover = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      document.documentElement.classList.add('gc-on');
      cur.style.opacity = typing ? '0' : '1';
      cur.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || calm) return;
      const ring = document.createElement('div');
      ring.className = 'gc-ring';
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      document.body.appendChild(ring);
      ring.animate(
        [
          { transform: 'scale(.2) rotate(45deg)', opacity: 1 },
          { transform: 'scale(1.4) rotate(45deg)', opacity: 0 },
        ],
        { duration: 350, easing: 'ease-out' },
      ).onfinish = () => ring.remove();
    };

    if (supportsFinePointer && !document.getElementById('glitch-cursor')) {
      cursorStyle = document.createElement('style');
      cursorStyle.id = 'glitch-cursor-style';
      cursorStyle.textContent = `
        html.gc-on, html.gc-on * { cursor: none !important; }
        html.gc-on input, html.gc-on textarea, html.gc-on select,
        html.gc-on [contenteditable="true"] { cursor: auto !important; }
        #glitch-cursor {
          position: fixed;
          left: 0;
          top: 0;
          width: 24px;
          height: 34px;
          pointer-events: none;
          z-index: 2147483647;
          opacity: 0;
        }
        #glitch-cursor svg {
          position: absolute;
          left: 0;
          top: 0;
          overflow: visible;
        }
        .gc-ring {
          position: fixed;
          width: 44px;
          height: 44px;
          margin: -22px 0 0 -22px;
          border: 2px solid #00e5ff;
          pointer-events: none;
          z-index: 2147483646;
        }
      `;
      document.head.appendChild(cursorStyle);

      cur = document.createElement('div');
      cur.id = 'glitch-cursor';
      cur.setAttribute('aria-hidden', 'true');
      cur.innerHTML = shapeSvg('#ff0066') + shapeSvg('#00e5ff') + shapeSvg('#ffffff');
      document.body.appendChild(cur);

      const red = cur.children[0] as SVGElement;
      const cyan = cur.children[1] as SVGElement;
      const white = cur.children[2] as SVGElement;

      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerdown', onPointerDown);
      document.documentElement.addEventListener('pointerleave', hide);

      const frame = (time: number) => {
        const burst = !calm && (hover || time % 1400 < 220);
        const j = burst ? 2 + Math.random() * 4 : 1.5;
        red.style.transform = `translateX(${-j}px)`;
        cyan.style.transform = `translateX(${j}px)`;
        if (burst && Math.random() < 0.5) {
          const top = Math.random() * 80;
          white.style.clipPath = `polygon(0 0,100% 0,100% ${top}%,0 ${top}%,0 ${top + 10}%,100% ${top + 10}%,100% 100%,0 100%)`;
        } else {
          white.style.clipPath = 'none';
        }
        rafId = window.requestAnimationFrame(frame);
      };
      rafId = window.requestAnimationFrame(frame);
    }

    return () => {
      document.removeEventListener('dragstart', preventDrag);
      document.removeEventListener('selectstart', preventSelect);
      antiSelectStyle.remove();

      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.documentElement.removeEventListener('pointerleave', hide);
      document.documentElement.classList.remove('gc-on');
      cur?.remove();
      cursorStyle?.remove();
    };
  }, []);

  return null;
}
