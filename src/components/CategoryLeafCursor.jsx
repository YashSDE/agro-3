import { useEffect, useRef } from 'react';

/**
 * CategoryLeafCursor
 *
 * Behaviour spec:
 * ─────────────────────────────────────────────────────────────────────────────
 * • Leaves FALL from the top of the section downward — always.
 * • When the mouse is inside the section and MOVING, leaves near the cursor
 *   gently drift toward it (soft magnetic pull, max ~120px radius).
 * • Leaves NEVER stack on top of the category circles — the canvas sits
 *   BEHIND the content (z-index: 0, content is z-index: 10+).
 * • No leaves spawn on first mouse-entry — only natural falling rain.
 * • Leaves are pure-green palette only.
 * • Rendered on a <canvas> appended to the section for GPU-composited perf.
 * ─────────────────────────────────────────────────────────────────────────────
 */

// ─── 7 leaf shapes as SVG path strings (40×40 viewBox) ───────────────────────
const PATHS = [
  'M20 3 C34 9 36 26 20 37 C4 26 6 9 20 3Z',                                    // classic
  'M10 35 C4 20 12 5 30 5 C28 18 22 28 10 35Z',                                  // asymmetric
  'M20 4 C30 4 32 18 20 36 C8 18 10 4 20 4Z',                                    // oval
  'M20 35 C20 35 5 26 7 13 C9 5 17 5 20 13 C23 5 31 5 33 13 C35 26 20 35 20 35Z',// 3-lobe
  'M20 2 C25 11 25 29 20 38 C15 29 15 11 20 2Z',                                  // willow
  'M20 34 C6 28 4 14 8 6 C12 2 20 8 20 8 C20 8 28 2 32 6 C36 14 34 28 20 34Z',  // fan
  'M20 36 C4 24 4 14 16 7 C18 8 20 10 20 10 C20 10 22 8 24 7 C36 7 36 24 20 36Z',// heart
];

// Midrib [x1,y1,x2,y2] per shape
const MIDRIBS = [
  [20, 4, 20, 36], [10, 35, 30, 5], [20, 4, 20, 36],
  [20, 35, 20, 13], [20, 3, 20, 37], [20, 8, 20, 34], [20, 10, 20, 36],
];

// Pure greens only
const COLORS = [
  '#081c15', '#1b4332', '#2d6a4f', '#40916c',
  '#52b788', '#74c69d', '#95d5b2', '#d8f3dc',
  '#1e5c3a', '#3a7d44',
];

// ─── Leaf class ───────────────────────────────────────────────────────────────
class Leaf {
  constructor(w, h, stagger) {
    this.w = w;
    this.h = h;
    this.init(stagger);
  }

  init(stagger = false) {
    this.x         = Math.random() * this.w;
    // stagger = spread initial positions vertically so section fills instantly
    this.y         = stagger ? Math.random() * this.h * 1.1 - this.h * 0.05 : -(10 + Math.random() * 40);
    this.size      = 13 + Math.random() * 20;
    this.rot       = Math.random() * Math.PI * 2;
    this.rotSpeed  = (Math.random() - 0.5) * 0.045;

    // Base falling velocity
    this.baseVx    = (Math.random() - 0.5) * 0.5;
    this.baseVy    = 0.55 + Math.random() * 0.9;
    this.vx        = this.baseVx;
    this.vy        = this.baseVy;

    // Sway (sinusoidal horizontal drift)
    this.swayAmp   = 0.35 + Math.random() * 0.65;
    this.swayFreq  = 0.007 + Math.random() * 0.010;
    this.swayPhase = Math.random() * Math.PI * 2;
    this.t         = Math.random() * 1000;

    this.shapeIdx  = Math.floor(Math.random() * PATHS.length);
    this.colorIdx  = Math.floor(Math.random() * COLORS.length);
    this.alpha     = 0.55 + Math.random() * 0.40;
  }

  respawn() {
    // Come back from the top with a fresh x
    this.x         = Math.random() * this.w;
    this.y         = -(10 + Math.random() * 30);
    this.size      = 13 + Math.random() * 20;
    this.rot       = Math.random() * Math.PI * 2;
    this.rotSpeed  = (Math.random() - 0.5) * 0.045;
    this.baseVx    = (Math.random() - 0.5) * 0.5;
    this.baseVy    = 0.55 + Math.random() * 0.9;
    this.vx        = this.baseVx;
    this.vy        = this.baseVy;
    this.swayAmp   = 0.35 + Math.random() * 0.65;
    this.swayFreq  = 0.007 + Math.random() * 0.010;
    this.swayPhase = Math.random() * Math.PI * 2;
    this.t         = 0;
    this.shapeIdx  = Math.floor(Math.random() * PATHS.length);
    this.colorIdx  = Math.floor(Math.random() * COLORS.length);
    this.alpha     = 0.55 + Math.random() * 0.40;
  }

  update(mx, my, mouseActive, dt) {
    this.t += dt * 0.001; // seconds

    // ── Natural sway ─────────────────────────────────────────────────────────
    const sway = Math.sin(this.t * this.swayFreq * 1000 * 0.01 + this.swayPhase) * this.swayAmp;

    // ── Soft mouse attraction (only when mouse is moving inside) ─────────────
    let pullX = 0, pullY = 0;
    if (mouseActive && mx !== null) {
      const dx   = mx - this.x;
      const dy   = my - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const R    = 130; // attraction radius px

      if (dist < R && dist > 1) {
        // Gentle pull — max ~0.12 px/frame at dist=0, zero at dist=R
        const strength = (1 - dist / R) * 0.10;
        pullX = (dx / dist) * strength * dt;
        pullY = (dy / dist) * strength * dt;
      }
    }

    // ── Apply velocities ──────────────────────────────────────────────────────
    // Blend toward base velocity when no pull (leaves always want to fall)
    this.vx = this.vx * 0.96 + (this.baseVx + sway * 0.04) * 0.04 + pullX;
    this.vy = this.vy * 0.97 + this.baseVy * 0.03 + pullY;

    // Clamp so pulled leaves don't fly wildly
    this.vx = Math.max(-2.5, Math.min(2.5, this.vx));
    this.vy = Math.max(-1.0, Math.min(3.0, this.vy));

    this.x  += this.vx;
    this.y  += this.vy;
    this.rot += this.rotSpeed;

    // ── Recycle ───────────────────────────────────────────────────────────────
    if (this.y > this.h + 50 || this.x < -80 || this.x > this.w + 80) {
      this.respawn();
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);
    // Normalize 40×40 path to actual size
    const s = this.size / 40;
    ctx.scale(s, s);

    ctx.globalAlpha = this.alpha;
    ctx.fillStyle   = COLORS[this.colorIdx];
    ctx.fill(new Path2D(PATHS[this.shapeIdx]));

    // Midrib vein
    const [x1, y1, x2, y2] = MIDRIBS[this.shapeIdx];
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth   = 1.2;
    ctx.stroke();

    ctx.restore();
  }
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function CategoryLeafCursor({ sectionRef }) {
  const canvasRef    = useRef(null);
  const leavesRef    = useRef([]);
  const mouseRef     = useRef({ x: null, y: null, active: false });
  const rafRef       = useRef(null);
  const lastTRef     = useRef(null);
  // Track whether mouse has actually moved since entering (don't attract on entry)
  const movedRef     = useRef(false);
  const lastMouseRef = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const section = sectionRef?.current;
    if (!section) return;

    // ── Canvas: sits BEHIND content ───────────────────────────────────────────
    const canvas = document.createElement('canvas');
    canvas.style.cssText = `
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 1;
    `;
    // Ensure section is positioned so absolute child works
    if (getComputedStyle(section).position === 'static') {
      section.style.position = 'relative';
    }
    // Insert as FIRST child so it's behind everything else
    section.insertBefore(canvas, section.firstChild);
    canvasRef.current = canvas;

    const ctx = canvas.getContext('2d');

    // ── Resize handler ────────────────────────────────────────────────────────
    const resize = () => {
      const rect   = section.getBoundingClientRect();
      const w      = rect.width;
      const h      = rect.height;
      canvas.width  = w;
      canvas.height = h;

      // Leaf count: ~1 leaf per 12 000 px² of section area
      const count = Math.max(28, Math.min(60, Math.floor((w * h) / 12000)));

      // On first init, stagger positions so section isn't empty
      const isFirst = leavesRef.current.length === 0;
      leavesRef.current = Array.from({ length: count }, () => new Leaf(w, h, isFirst));
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(section);

    // ── Mouse tracking ────────────────────────────────────────────────────────
    const onMouseMove = (e) => {
      const rect   = section.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top  &&
        e.clientY <= rect.bottom;

      if (!inside) {
        mouseRef.current = { x: null, y: null, active: false };
        movedRef.current = false;
        return;
      }

      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;

      // Only mark "active" once the mouse has actually moved a few pixels
      const dx = cx - lastMouseRef.current.x;
      const dy = cy - lastMouseRef.current.y;
      const moved = Math.sqrt(dx * dx + dy * dy) > 4;

      if (moved) movedRef.current = true;

      lastMouseRef.current = { x: cx, y: cy };
      mouseRef.current     = { x: cx, y: cy, active: movedRef.current };
    };

    const onMouseLeave = () => {
      mouseRef.current  = { x: null, y: null, active: false };
      movedRef.current  = false;
      lastMouseRef.current = { x: -9999, y: -9999 };
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseleave', onMouseLeave);

    // ── Render loop ───────────────────────────────────────────────────────────
    const tick = (ts) => {
      if (!lastTRef.current) lastTRef.current = ts;
      const dt = Math.min(ts - lastTRef.current, 48); // cap delta
      lastTRef.current = ts;

      const { x: mx, y: my, active } = mouseRef.current;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const leaf of leavesRef.current) {
        leaf.update(mx, my, active, dt);
        leaf.draw(ctx);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      ro.disconnect();
      canvas.remove();
      leavesRef.current = [];
    };
  }, [sectionRef]);

  return null;
}
