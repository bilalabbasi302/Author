import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, PRODUCTS } from '../data/catalog';

interface BookPhysicsState {
  prod: Product;
  i: number;
  seed: number;
  active: boolean;
  released: boolean;
  p: { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number; o: number };
  v: { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number; o: number };
  open: number;
}

function stepSpring(p: number, v: number, target: number, k: number, d: number, dt: number): [number, number] {
  const a = (target - p) * k - v * d;
  v += a * dt;
  p += v * dt;
  return [p, v];
}

export const Hero3DStage: React.FC = () => {
  const { navigate, addToCart, showToast } = useStore();

  const heroProducts = useMemo(() => PRODUCTS.filter((p) => p.featuredInHero).slice(0, 12), []);

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const bookElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const tooltipRef = useRef<HTMLDivElement | null>(null);

  const [layoutMode, setLayoutMode] = useState<'orbit' | 'grid'>('orbit');
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [focusIdx, setFocusIdx] = useState<number>(-1);
  const [selectedFormat, setSelectedFormat] = useState<string>('Physical Edition');
  const [miniIdx, setMiniIdx] = useState(0);
  const [miniFlipping, setMiniFlipping] = useState(false);
  const [tooltipInfo, setTooltipInfo] = useState<{ text: string; x: number; y: number } | null>(null);

  // Mutable refs for animation loop without re-renders
  const layoutModeRef = useRef<'orbit' | 'grid'>('orbit');
  const focusIdxRef = useRef<number>(-1);
  const booksStateRef = useRef<BookPhysicsState[]>([]);
  const phaseRef = useRef(0);
  const phaseVRef = useRef(0);
  const mxRef = useRef(0.5);
  const myRef = useRef(0.5);
  const hoverIdxRef = useRef(-1);
  const dragBookRef = useRef<BookPhysicsState | null>(null);
  const dragStartRef = useRef({ x: 0, y: 0, moved: false });
  const dragVelRef = useRef({ vx: 0, vy: 0, lx: 0, ly: 0 });
  const dimsRef = useRef({ W: 1440, H: 860, BW: 165, BH: 228, BD: 15.7 });
  const ringTableRef = useRef<{ x: number; y: number; len: number }[]>([]);

  useEffect(() => {
    layoutModeRef.current = layoutMode;
  }, [layoutMode]);

  useEffect(() => {
    focusIdxRef.current = focusIdx;
  }, [focusIdx]);

  // Mini book auto-flip
  useEffect(() => {
    const id = setInterval(() => {
      setMiniFlipping(true);
      setTimeout(() => {
        setMiniIdx((prev) => (prev + 1) % heroProducts.length);
        setMiniFlipping(false);
      }, 280);
    }, 2800);
    return () => clearInterval(id);
  }, [heroProducts.length]);

  // Update active flags when filter changes
  useEffect(() => {
    booksStateRef.current.forEach((b) => {
      b.active = activeFilter === 'All' || b.prod.group === activeFilter;
    });
  }, [activeFilter]);

  // Initialize physics states & animation loop
  useEffect(() => {
    const heroEl = heroSectionRef.current;
    if (!heroEl) return;

    const updateDims = () => {
      const W = heroEl.clientWidth || window.innerWidth;
      const H = heroEl.clientHeight || window.innerHeight;
      const BW = W < 760 ? Math.min(W * 0.27, 124) : Math.max(110, Math.min(200, W * 0.115));
      const BH = BW * 1.38;
      const BD = BW * 0.095;
      dimsRef.current = { W, H, BW, BH, BD };

      bookElsRef.current.forEach((el) => {
        if (!el) return;
        el.style.setProperty('--bw', `${BW}px`);
        el.style.setProperty('--bh', `${BH}px`);
        el.style.setProperty('--bd', `${BD}px`);
      });

      const table: { x: number; y: number; len: number }[] = [];
      const rx = W < 760 ? W * 0.46 : W * 0.43;
      const ry = W < 760 ? H * 0.40 : H * 0.41;
      const cx = W / 2;
      const cy = H * 0.53;
      let len = 0;
      let px = 0;
      let py = 0;
      const N = 360;
      for (let i = 0; i <= N; i++) {
        const a = (i / N) * Math.PI * 2;
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        const x = cx + Math.sign(cos) * Math.pow(Math.abs(cos), 0.55) * rx;
        const y = cy + Math.sign(sin) * Math.pow(Math.abs(sin), 0.55) * ry;
        if (i > 0) len += Math.hypot(x - px, y - py);
        table.push({ x, y, len });
        px = x;
        py = y;
      }
      ringTableRef.current = table;
    };

    const sampleRing = (t: number) => {
      const table = ringTableRef.current;
      if (!table.length) return { x: 0, y: 0, len: 0 };
      const total = table[table.length - 1].len;
      const target = (((t % 1) + 1) % 1) * total;
      let lo = 0;
      let hi = table.length - 1;
      while (lo < hi - 1) {
        const mid = (lo + hi) >> 1;
        if (table[mid].len < target) lo = mid;
        else hi = mid;
      }
      return table[lo];
    };

    updateDims();

    const { W, H } = dimsRef.current;
    booksStateRef.current = heroProducts.map((prod, i) => {
      const seed = Math.sin(i * 91.7) * 0.5 + 0.5;
      const st: BookPhysicsState = {
        prod,
        i,
        seed,
        active: true,
        released: false,
        p: { x: W / 2, y: H * 0.48, z: -80, rx: 0, ry: 0, rz: prod.tilt, s: 0.15, o: 0 },
        v: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s: 0, o: 0 },
        open: 0,
      };
      setTimeout(() => {
        st.released = true;
      }, 180 + i * 65);
      return st;
    });

    const onResize = () => updateDims();
    const onPointerMove = (e: PointerEvent) => {
      mxRef.current = e.clientX / Math.max(1, window.innerWidth);
      myRef.current = e.clientY / Math.max(1, window.innerHeight);
      if (tooltipRef.current && !tooltipRef.current.hidden) {
        tooltipRef.current.style.left = `${e.clientX + 14}px`;
        tooltipRef.current.style.top = `${e.clientY - 14}px`;
      }
    };
    const onWheel = (e: WheelEvent) => {
      if (layoutModeRef.current === 'orbit' && focusIdxRef.current < 0) {
        phaseVRef.current += e.deltaY * 0.00006;
      }
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    heroEl.addEventListener('wheel', onWheel, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const rawDt = Math.min(0.033, (now - lastTime) / 1000);
      lastTime = now;
      const t = now / 1000;

      const { W: curW, H: curH, BW: curBW, BH: curBH } = dimsRef.current;
      const curFocus = focusIdxRef.current;
      const curLayout = layoutModeRef.current;
      const mx = mxRef.current;
      const my = myRef.current;

      if (curLayout === 'orbit' && curFocus < 0) {
        phaseRef.current += (0.032 + phaseVRef.current) * rawDt;
        phaseVRef.current *= 0.93;
      }

      const books = booksStateRef.current;
      const activeBooks = books.filter((b) => b.active);
      const nActive = Math.max(1, activeBooks.length);
      const sub = 4;
      const dt = rawDt / sub;

      books.forEach((b) => {
        const el = bookElsRef.current[b.i];
        if (!el) return;

        let tx = curW / 2;
        let ty = curH * 0.5;
        let tz = 0;
        let trx = 0;
        let tryy = 0;
        let trz = b.prod.tilt;
        let ts = 1;
        let to = 1;
        let topen = 0;

        if (!b.released) {
          tx = curW / 2;
          ty = curH * 0.48;
          ts = 0.15;
          to = 0;
        } else if (curFocus === b.i) {
          ts = curW < 760 ? 1.15 : Math.min(1.55, (curH * 0.52) / curBH);
          tx = curW < 760 ? curW / 2 : Math.max(curBW * ts * 0.72 + 40, curW * 0.30);
          ty = curW < 760 ? curH * 0.30 : curH * 0.52;
          tz = 140;
          trz = 0;
          tryy = -12 + (mx - 0.5) * 10;
          trx = (my - 0.5) * -8;
          topen = b.open;
        } else if (curFocus >= 0) {
          const ang = (b.i / books.length) * Math.PI * 2;
          tx = curW / 2 + Math.cos(ang) * curW * 0.72;
          ty = curH / 2 + Math.sin(ang) * curH * 0.72;
          to = 0;
          ts = 0.75;
        } else if (!b.active) {
          tx = b.p.x;
          ty = curH + curBH * 1.4;
          to = 0;
          trz = b.prod.tilt + 35;
        } else if (curLayout === 'grid') {
          const idx = activeBooks.indexOf(b);
          const cols = curW < 760 ? 3 : 6;
          const rows = Math.ceil(nActive / cols);
          const col = idx % cols;
          const row = Math.floor(idx / cols);
          ts = curW < 760 ? 0.65 : Math.min(0.82, (curH * 0.25) / curBH);
          const cellW = Math.min((curW * 0.86) / cols, curBW * ts * 1.38);
          const cellH = curBH * ts * 1.25;
          const startX = curW / 2 - ((cols - 1) * cellW) / 2;
          const startY = curH * 0.67 - ((rows - 1) * cellH) / 2;
          tx = startX + col * cellW + (mx - 0.5) * -14;
          ty = startY + row * cellH + (my - 0.5) * -10;
          trz = 0;
          trx = (my - 0.5) * -10;
          tryy = (mx - 0.5) * 14;
        } else {
          const k = activeBooks.indexOf(b);
          const pt = sampleRing(phaseRef.current / (Math.PI * 2) + k / nActive);
          const depth = 0.65 + b.seed * 0.7;
          tx = pt.x + (mx - 0.5) * -32 * depth;
          ty = pt.y + (my - 0.5) * -22 * depth + Math.sin(t * 0.75 + b.i * 1.6) * 5;
          const dxC = Math.abs(tx - curW / 2);
          if (dxC < curW * 0.22 && ty < curH * 0.44) {
            ty -= (curH * 0.14 + curBH * 0.24) * (1 - dxC / (curW * 0.22));
            ts *= 0.82;
          }
          trz = b.prod.tilt + Math.sin(t * 0.5 + b.i) * 2.5;
          trx = (my - 0.5) * -14;
          tryy = (mx - 0.5) * 20;
          if (hoverIdxRef.current === b.i) {
            tz = 75;
            ts *= 1.08;
            trz *= 0.35;
            topen = 0.08;
          }
        }

        if (dragBookRef.current === b) {
          tz = 115;
          ts = 1.1;
          trz = b.prod.tilt + dragVelRef.current.vx * 1.8;
          tryy = dragVelRef.current.vx * 2.2;
          trx = -dragVelRef.current.vy * 2.2;
        } else {
          for (let s = 0; s < sub; s++) {
            [b.p.x, b.v.x] = stepSpring(b.p.x, b.v.x, tx, 120, 17, dt);
            [b.p.y, b.v.y] = stepSpring(b.p.y, b.v.y, ty, 120, 17, dt);
            [b.p.z, b.v.z] = stepSpring(b.p.z, b.v.z, tz, 140, 18, dt);
            [b.p.rx, b.v.rx] = stepSpring(b.p.rx, b.v.rx, trx, 160, 18, dt);
            [b.p.ry, b.v.ry] = stepSpring(b.p.ry, b.v.ry, tryy, 160, 18, dt);
            [b.p.rz, b.v.rz] = stepSpring(b.p.rz, b.v.rz, trz, 120, 15, dt);
            [b.p.s, b.v.s] = stepSpring(b.p.s, b.v.s, ts, 170, 20, dt);
            [b.p.o, b.v.o] = stepSpring(b.p.o, b.v.o, to, 90, 19, dt);
          }
        }

        el.style.opacity = b.p.o.toFixed(3);
        el.style.zIndex = curFocus === b.i ? '60' : String(Math.round(10 + b.p.z));
        el.style.transform = `translate3d(${(b.p.x - curBW / 2).toFixed(1)}px, ${(
          b.p.y -
          curBH / 2
        ).toFixed(1)}px, ${b.p.z.toFixed(1)}px) rotateZ(${b.p.rz.toFixed(2)}deg) rotateX(${b.p.rx.toFixed(
          2
        )}deg) rotateY(${b.p.ry.toFixed(2)}deg) scale(${b.p.s.toFixed(3)})`;
        el.style.setProperty('--open', (curFocus === b.i ? b.open : topen).toFixed(3));
        el.style.setProperty('--gx', ((mx - 0.5) * 2).toFixed(2));
      });

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      heroEl.removeEventListener('wheel', onWheel);
    };
  }, [heroProducts]);

  const openFocus = (idx: number) => {
    const b = booksStateRef.current[idx];
    if (!b) return;
    b.open = 0;
    setFocusIdx(idx);
    setTooltipInfo(null);
    setTimeout(() => {
      if (focusIdxRef.current === idx) {
        b.open = 0.92;
      }
    }, 450);
  };

  const closeFocus = () => {
    if (focusIdxRef.current >= 0 && booksStateRef.current[focusIdxRef.current]) {
      booksStateRef.current[focusIdxRef.current].open = 0;
    }
    setFocusIdx(-1);
  };

  // Keyboard arrow navigation & Escape for Focus Overlay
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (focusIdxRef.current < 0) return;
      if (e.key === 'Escape') {
        closeFocus();
      } else if (e.key === 'ArrowRight') {
        openFocus((focusIdxRef.current + 1) % heroProducts.length);
      } else if (e.key === 'ArrowLeft') {
        openFocus((focusIdxRef.current - 1 + heroProducts.length) % heroProducts.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [heroProducts.length]);

  const handleLayoutSwitch = (mode: 'orbit' | 'grid') => {
    setLayoutMode(mode);
    booksStateRef.current.forEach((b) => {
      b.v.rz += (Math.random() - 0.5) * 90;
      b.v.z += 40;
    });
  };

  const handleMiniShuffle = () => {
    booksStateRef.current.forEach((b) => {
      b.prod.tilt = (Math.random() - 0.5) * 32;
      b.v.rz += (Math.random() - 0.5) * 180;
      b.v.z += 60;
    });
    showToast('Orbit shuffled');
  };

  const focusedProduct = focusIdx >= 0 ? heroProducts[focusIdx] : null;
  const currentMiniProd = heroProducts[miniIdx] || heroProducts[0];

  const orbitFilters = [
    { key: 'All', label: 'All (12)' },
    { key: 'Books', label: 'Books' },
    { key: 'Courses', label: 'Courses' },
    { key: 'DVDs', label: 'DVDs' },
    { key: 'Digital', label: 'Digital Programs' },
  ];

  return (
    <section
      ref={heroSectionRef}
      id="hero-section"
      className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center items-center pt-20 pb-12"
      style={{
        background: 'radial-gradient(circle at 50% 44%, #FEFCF8 0%, #F7F3EB 58%, #EAE4D7 100%)',
      }}
    >
      {/* Subtle spiritual halo rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-35">
        <div className="w-[64vw] h-[64vw] max-w-[840px] max-h-[840px] rounded-full border border-champagne-gold/30" />
        <div className="absolute w-[44vw] h-[44vw] max-w-[580px] max-h-[580px] rounded-full border border-primary/15" />
      </div>

      {/* 3D Book Orbit Stage */}
      <div id="hero-stage" className="absolute inset-0 z-10">
        {heroProducts.map((prod, i) => (
          <div
            key={prod.id}
            ref={(el) => {
              bookElsRef.current[i] = el;
            }}
            className="book-3d-wrap"
            onPointerEnter={(e) => {
              if (focusIdxRef.current >= 0) return;
              hoverIdxRef.current = i;
              setTooltipInfo({
                text: `${prod.title} · $${prod.price.toFixed(2)}`,
                x: e.clientX + 14,
                y: e.clientY - 14,
              });
            }}
            onPointerLeave={() => {
              if (hoverIdxRef.current === i) hoverIdxRef.current = -1;
              setTooltipInfo(null);
            }}
            onPointerDown={(e) => {
              if (focusIdxRef.current >= 0) return;
              e.preventDefault();
              const state = booksStateRef.current[i];
              if (!state) return;
              dragBookRef.current = state;
              dragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
              dragVelRef.current = { vx: 0, vy: 0, lx: e.clientX, ly: e.clientY };
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const state = booksStateRef.current[i];
              if (dragBookRef.current === state) {
                const dx = e.clientX - dragStartRef.current.x;
                const dy = e.clientY - dragStartRef.current.y;
                if (Math.hypot(dx, dy) > 6) dragStartRef.current.moved = true;
                dragVelRef.current.vx = e.clientX - dragVelRef.current.lx;
                dragVelRef.current.vy = e.clientY - dragVelRef.current.ly;
                dragVelRef.current.lx = e.clientX;
                dragVelRef.current.ly = e.clientY;
                state.p.x = e.clientX;
                state.p.y = e.clientY + window.scrollY;
              }
            }}
            onPointerUp={() => {
              const state = booksStateRef.current[i];
              if (dragBookRef.current === state) {
                if (!dragStartRef.current.moved) {
                  openFocus(i);
                } else {
                  state.v.x = dragVelRef.current.vx * 42;
                  state.v.y = dragVelRef.current.vy * 42;
                  const msgs = ['Gentle energy.', 'Always returns to center.', 'Orbit restored.'];
                  showToast(msgs[i % msgs.length]);
                }
                dragBookRef.current = null;
              }
            }}
          >
            <div className="b3d">
              <div className="b3d-shadow" />
              <div className="b3d-face b3d-back" style={{ background: prod.spine }} />
              <div className="b3d-face b3d-spine" style={{ backgroundColor: prod.spine }} />
              <div className="b3d-face b3d-fore" />
              <div className="b3d-face b3d-top" />
              <div className="b3d-face b3d-bottom" />
              <div className="b3d-face b3d-page1">
                <div>
                  <div
                    style={{
                      fontSize: '9px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: '#755A29',
                      fontWeight: 700,
                    }}
                  >
                    {prod.category}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Cormorant Garamond', serif",
                      fontSize: '15px',
                      fontWeight: 600,
                      lineHeight: 1.15,
                      marginTop: '4px',
                    }}
                  >
                    {prod.title}
                  </div>
                  <p style={{ fontSize: '9.5px', lineHeight: 1.4, color: '#484741', marginTop: '8px' }}>
                    {prod.note}
                  </p>
                </div>
                <div
                  style={{
                    fontSize: '9px',
                    color: '#243D35',
                    fontWeight: 600,
                    borderTop: '1px solid rgba(32,40,36,0.12)',
                    paddingTop: '6px',
                  }}
                >
                  Steve Murray · ${prod.price.toFixed(2)}
                </div>
              </div>
              <div className="b3d-face b3d-front-group">
                <div className="b3d-cv" style={{ background: prod.bg }}>
                  <img src={prod.img} alt={prod.title} referrerPolicy="no-referrer" loading="eager" />
                </div>
                <div className="b3d-inside" style={{ background: prod.end }} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Central Hero Copy (Never Obstructed) */}
      <div
        id="hero-copy"
        style={layoutMode === 'grid' ? { transform: 'translateY(-19vh) scale(0.76)' } : undefined}
        className={`relative z-20 max-w-2xl mx-auto px-gutter-md text-center flex flex-col items-center gap-gutter-md transition-all duration-500 ease-surface-enter ${
          focusIdx >= 0 ? 'opacity-0 pointer-events-none' : 'pointer-events-auto'
        }`}
      >
        <span className="inline-flex items-center gap-gutter-xs px-3.5 py-1 rounded-full bg-soft-sage/90 border border-outline-variant text-on-soft-sage font-label text-label-sm uppercase">
          <span>350,000+ Students Attuned Worldwide</span>
        </span>

        <h1 className="font-display text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
          Discover the Art of
          <span
            className="mini-book"
            id="mini-book-shuffle"
            title="Click to shuffle the orbit"
            onClick={handleMiniShuffle}
          >
            <span className={`mini-book-inner block ${miniFlipping ? 'flipping' : ''}`} id="mini-book-inner">
              <img
                src={currentMiniProd.img}
                alt={currentMiniProd.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </span>
          </span>
          Reiki &amp; Spiritual Learning
        </h1>

        <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-lg text-pretty">
          Explore Steve Murray&apos;s Reiki books, certification courses, spiritual teachings and educational programs.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-1">
          <a
            href="/courses"
            onClick={(e) => {
              e.preventDefault();
              navigate('/courses');
            }}
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:opacity-90 active:scale-[0.98] transition-transform duration-180 ease-state-change shadow-md whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">Explore Reiki Courses</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>

          <a
            href="/shop"
            onClick={(e) => {
              e.preventDefault();
              navigate('/shop');
            }}
            data-component-id="button-secondary"
            data-component-type="button"
            data-component-variant="secondary"
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full border border-outline bg-surface-container-low/95 text-on-surface hover:bg-soft-sage transition-colors duration-180 ease-state-change whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">Shop Books &amp; DVDs</span>
          </a>
        </div>

        {/* Category Filter Chips for Orbit */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2" role="group" aria-label="Filter 3D product orbit">
          {orbitFilters.map((f) => {
            const isActive = activeFilter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setActiveFilter(f.key)}
                className={
                  isActive
                    ? 'orbit-chip px-3.5 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-md transition-colors duration-180 whitespace-nowrap shrink-0 cursor-pointer'
                    : 'orbit-chip px-3.5 py-1.5 rounded-full border border-outline-variant bg-surface-container-low/90 text-on-surface hover:border-primary font-label text-label-md transition-colors duration-180 whitespace-nowrap shrink-0 cursor-pointer'
                }
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Corner Controls */}
      <div className="absolute bottom-5 left-6 z-20 hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-container-low/80 border border-outline-variant text-body-sm text-on-surface-variant backdrop-blur-sm">
        <span className="material-symbols-outlined text-body-md text-primary" aria-hidden="true">
          360
        </span>
        <span>Drag to throw · Scroll to spin · Click to open</span>
      </div>

      <div className="absolute bottom-5 right-6 z-20 flex items-center p-1 rounded-full bg-surface-container-low/90 border border-outline-variant shadow-sm backdrop-blur-sm">
        <button
          id="view-orbit-btn"
          type="button"
          onClick={() => handleLayoutSwitch('orbit')}
          className={
            layoutMode === 'orbit'
              ? 'px-3.5 py-1 rounded-full bg-primary text-on-primary font-label text-label-md transition-colors cursor-pointer'
              : 'px-3.5 py-1 rounded-full text-on-surface font-label text-label-md hover:text-primary transition-colors cursor-pointer'
          }
        >
          Orbit
        </button>
        <button
          id="view-grid-btn"
          type="button"
          onClick={() => handleLayoutSwitch('grid')}
          className={
            layoutMode === 'grid'
              ? 'px-3.5 py-1 rounded-full bg-primary text-on-primary font-label text-label-md transition-colors cursor-pointer'
              : 'px-3.5 py-1 rounded-full text-on-surface font-label text-label-md hover:text-primary transition-colors cursor-pointer'
          }
        >
          Grid
        </button>
      </div>

      {/* Hover Tooltip Pill */}
      <div
        ref={tooltipRef}
        id="hero-tooltip"
        hidden={!tooltipInfo}
        style={tooltipInfo ? { left: `${tooltipInfo.x}px`, top: `${tooltipInfo.y}px` } : undefined}
        className="fixed z-30 pointer-events-none px-3.5 py-1.5 rounded-full bg-charcoal text-warm-ivory font-label text-label-md shadow-lg whitespace-nowrap"
      >
        {tooltipInfo?.text}
      </div>

      {/* Focus View Side Panel (Immersive 3D Open Book Inspector) */}
      {focusedProduct && (
        <div id="focus-overlay" className="fixed inset-0 z-40 pointer-events-none">
          <div
            id="focus-backdrop"
            onClick={closeFocus}
            className="absolute inset-0 bg-warm-ivory/85 backdrop-blur-md pointer-events-auto"
          />
          <button
            id="focus-close-btn"
            type="button"
            onClick={closeFocus}
            aria-label="Close focus view"
            className="pointer-events-auto fixed top-24 left-6 z-50 w-11 h-11 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shadow-lg hover:opacity-90 cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>

          <div
            id="focus-panel"
            className="pointer-events-auto fixed bottom-6 inset-x-4 md:inset-x-auto md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-[54%] md:w-[40%] max-w-lg rounded-lg bg-surface-container-low/95 border border-outline-variant p-gutter-lg md:p-gutter-xl shadow-2xl flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-2">
              <span id="focus-category" className="font-label text-label-sm uppercase text-gold-text">
                {focusedProduct.category} · Steve Murray
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-soft-sage text-on-soft-sage font-label text-label-sm">
                33% Off Sale
              </span>
            </div>

            <h2 id="focus-title" className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
              {focusedProduct.title}
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              By Steve Murray · Available in Physical &amp; Streaming/Digital
            </p>

            <div className="flex items-baseline gap-gutter-sm py-gutter-sm border-y border-outline-variant">
              <span id="focus-price" className="font-headline text-headline-md text-primary tabular-nums">
                ${focusedProduct.price.toFixed(2)}
              </span>
              <span id="focus-orig-price" className="font-body text-body-md text-on-surface-variant line-through tabular-nums">
                ${focusedProduct.orig.toFixed(2)}
              </span>
            </div>

            <p id="focus-desc" className="font-body text-body-md text-on-surface-variant line-clamp-3">
              {focusedProduct.note}
            </p>

            <div className="flex flex-wrap gap-2" id="focus-format-group">
              {['Physical Edition', 'Streaming / Digital'].map((fmt) => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setSelectedFormat(fmt)}
                  className={
                    selectedFormat === fmt
                      ? 'focus-fmt-btn px-3.5 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer'
                      : 'focus-fmt-btn px-3.5 py-1.5 rounded-full border border-outline-variant text-on-surface font-label text-label-md cursor-pointer hover:border-primary'
                  }
                >
                  {fmt}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm pt-1">
              <button
                id="focus-add-cart-btn"
                type="button"
                onClick={(e) => addToCart(focusedProduct, selectedFormat, e.currentTarget)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary hover:opacity-90 font-label text-label-lg cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  shopping_bag
                </span>
                <span>Add to Cart</span>
              </button>

              <a
                id="focus-view-product-link"
                href={`/product?id=${focusedProduct.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  closeFocus();
                  navigate(`/product?id=${focusedProduct.id}`);
                }}
                className="inline-flex items-center justify-center px-gutter-lg py-3 rounded-full border border-outline text-on-surface hover:bg-soft-sage font-label text-label-lg"
              >
                View Product
              </a>
            </div>
          </div>

          <div className="pointer-events-auto fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2">
            <button
              id="focus-prev-btn"
              type="button"
              onClick={() => openFocus((focusIdx - 1 + heroProducts.length) % heroProducts.length)}
              aria-label="Previous product"
              className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant inline-flex items-center justify-center shadow hover:bg-soft-sage cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              id="focus-next-btn"
              type="button"
              onClick={() => openFocus((focusIdx + 1) % heroProducts.length)}
              aria-label="Next product"
              className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant inline-flex items-center justify-center shadow hover:bg-soft-sage cursor-pointer"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
