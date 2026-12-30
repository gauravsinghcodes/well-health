import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  Sparkles,
} from 'lucide-react';
import { PRODUCTS, formatPrice } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const HeroOrreryCanvas = lazy(() =>
  import('@/components/HeroOrreryCanvas').then((m) => ({ default: m.HeroOrreryCanvas }))
);

export function InteractiveHero() {
  const { addToCart } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });
  const [enableCanvas, setEnableCanvas] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const touchStartX = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const total = PRODUCTS.length;
  const active = PRODUCTS[activeIndex];

  // Defer WebGL canvas slightly so headline & product photography paint immediately
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    const t = window.setTimeout(() => setEnableCanvas(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  // Gentle auto-rotation across all 7 formulas unless paused/hovered
  useEffect(() => {
    if (isPaused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 2000);
    return () => window.clearInterval(id);
  }, [isPaused, total]);

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    pointerRef.current = { x: nx, y: ny };
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 11,
      ry: (px - 0.5) * 13,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetCardTilt = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  };

  // Compute circular shortest offset for orbital fan cards (-1, 0, +1, etc.)
  const getRelativeOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      onMouseMove={handleSectionMouseMove}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        pointerRef.current = { x: 0, y: 0 };
        resetCardTilt();
      }}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Interactive WellHealth product showcase"
      className="relative bg-[#132E24] text-[#FAF7F2] overflow-hidden grain-overlay focus:outline-none"
    >
      {/* Dynamic tinted radial spotlight echoing ThreeUI Orrery atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-all duration-1000"
        style={{
          background: `radial-gradient(58% 68% at 72% 46%, ${active.accentHex}34 0%, rgba(19,46,36,0.12) 48%, rgba(12,31,24,0.88) 100%)`,
        }}
      />

      {/* Ambient Three.js Orbital Rings & Effervescent Motes (ThreeUI Orrery + Sylva inspired) */}
      {enableCanvas && (
        <Suspense fallback={null}>
          <HeroOrreryCanvas accentHex={active.accentHex} pointerRef={pointerRef} />
        </Suspense>
      )}

      {/* Subtle architectural hairline grid accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FAF7F2]/20 to-transparent z-10"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-8 pb-7 sm:pt-10 sm:pb-9 lg:pt-10 lg:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-8 min-h-[auto] lg:min-h-[580px]">
          {/* LEFT: Editorial Copy & Dynamic Active Product Context */}
          <div className="relative z-20 lg:col-span-5 space-y-5 lg:space-y-6 order-1">
            <h1 className="hero-reveal font-display text-[46px] sm:text-[62px] lg:text-[72px] xl:text-[80px] font-normal leading-[0.95] tracking-[-0.02em] text-[#FAF7F2]">
              Glow from <br className="hidden sm:block" />
              <span className="editorial-italic text-[#F3D8BE]">inside out.</span>
              <br />
              Fizz, sip, thrive.
            </h1>

            <p className="hero-reveal text-[15px] sm:text-[16px] leading-relaxed text-[#FAF7F2]/76 max-w-[460px]">
              Explore all 7 effervescent formulas in motion. Rotate, hover, or tap any tube below to inspect flavours, key actives, and daily rituals.
            </p>

            {/* Primary CTAs */}
            <div className="hero-reveal flex flex-wrap items-center gap-3 pt-1">
              <Link to="/shop">
                <Button variant="citrus" size="lg">
                  Shop Collection <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#wellness-goals">
                <Button variant="outlineIvory" size="lg">
                  Explore Goals
                </Button>
              </a>
            </div>

            {/* Active Formula Live Readout (Desktop editorial anchor) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="hidden sm:block rounded-2xl border border-[#FAF7F2]/14 bg-[#0C1F18]/52 p-4 backdrop-blur-sm max-w-[460px]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#F3D8BE]">
                      {active.flavour} &bull; {active.netContents}
                    </p>
                    <p className="mt-0.5 font-display text-2xl leading-tight text-[#FAF7F2] truncate">
                      {active.shortName}
                    </p>
                    <p className="mt-1 text-xs text-[#FAF7F2]/70 line-clamp-1">
                      {active.ingredients.slice(0, 3).join(' • ')}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-display text-2xl font-medium text-[#FAF7F2]">
                      {formatPrice(active.price)}
                    </p>
                    <p className="text-[11px] text-[#FAF7F2]/45 line-through">
                      {formatPrice(active.originalPrice)}
                    </p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-[#FAF7F2]/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => addToCart(active)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2] px-4 py-1.5 text-xs font-medium text-[#132E24] hover:bg-[#E06319] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add to Bag
                  </button>
                  <Link
                    to={`/product/${active.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#F3D8BE] hover:text-[#FAF7F2] transition-colors"
                  >
                    Inspect Formula <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT: Interactive 3D Orbital Product Deck (inspired by ThreeUI Complete Shelf & Specimen Cards) */}
          <div className="relative z-10 lg:col-span-7 order-2 flex flex-col items-center">
            <div
              ref={stageRef}
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0].clientX;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null) return;
                const dx = e.changedTouches[0].clientX - touchStartX.current;
                if (dx < -40) goNext();
                if (dx > 40) goPrev();
                touchStartX.current = null;
              }}
              className="relative flex h-[390px] sm:h-[460px] lg:h-[500px] w-full items-center justify-center overflow-hidden"
              style={{ perspective: '1200px' }}
            >
              {/* Soft circular pedestal halo behind active product */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[260px] w-[260px] sm:h-[340px] sm:w-[340px] rounded-full border border-[#FAF7F2]/16 transition-colors duration-700"
                style={{
                  boxShadow: `0 0 95px ${active.accentHex}38 inset, 0 0 80px ${active.accentHex}28`,
                }}
              />

              {PRODUCTS.map((product, idx) => {
                const offset = getRelativeOffset(idx);
                const absOffset = Math.abs(offset);
                if (absOffset > 1) return null;

                const isCenter = offset === 0;
                const translateX = offset * 175;
                const scale = isCenter ? 1 : 0.78;
                const rotateY = offset * -18;
                const opacity = isCenter ? 1 : 0.72;
                const zIndex = 30 - absOffset * 10;

                return (
                  <motion.div
                    key={product.slug}
                    onClick={() => {
                      if (!isCenter) setActiveIndex(idx);
                    }}
                    animate={{
                      x: `${translateX}px`,
                      y: isCenter ? 0 : absOffset * 18,
                      scale,
                      rotateY,
                      opacity,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 220,
                      damping: 26,
                      mass: 0.9,
                    }}
                    style={{
                      zIndex,
                      transformStyle: 'preserve-3d',
                    }}
                    className={cn(
                      'absolute select-none',
                      isCenter
                        ? 'w-[258px] sm:w-[310px] lg:w-[340px] cursor-default'
                        : 'hidden sm:block w-[250px] lg:w-[270px] cursor-pointer hover:opacity-95'
                    )}
                  >
                    <div
                      onMouseMove={isCenter ? handleCardMouseMove : undefined}
                      onMouseLeave={isCenter ? resetCardTilt : undefined}
                      style={
                        isCenter
                          ? {
                              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                              transition:
                                tilt.rx === 0 && tilt.ry === 0
                                  ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
                                  : 'transform 0.08s linear',
                            }
                          : undefined
                      }
                      className={cn(
                        'group relative overflow-hidden rounded-[26px] border bg-[#F3EDE2] shadow-[0_32px_70px_rgba(0,0,0,0.42)]',
                        isCenter ? 'border-[#FAF7F2]/35' : 'border-[#FAF7F2]/14'
                      )}
                    >
                      {/* Image */}
                      <div className="relative aspect-[4/4.35] overflow-hidden bg-[#F3EDE2]">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          draggable={false}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />

                        {/* Pointer-reactive holographic specular sheen on center card */}
                        {isCenter && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                            style={{
                              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 58%)`,
                            }}
                          />
                        )}

                        {/* Corner Badge */}
                        <div className="absolute left-3 top-3 flex items-center gap-1.5">
                          <span className="rounded-full bg-[#132E24]/88 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FAF7F2] backdrop-blur-xs">
                            {product.isCombo ? 'Duo Pack' : `${product.tabletCount} Tabs`}
                          </span>
                        </div>

                        {isCenter && (
                          <span
                            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FAF7F2] shadow-sm"
                            style={{ backgroundColor: product.accentHex }}
                          >
                            <Sparkles className="h-3 w-3" />
                            Active
                          </span>
                        )}
                      </div>

                      {/* Card Footer */}
                      <div className="bg-[#FAF7F2] p-4 text-[#132E24]">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-[10px] uppercase tracking-[0.14em] text-[#5A615D] truncate">
                              {product.flavour}
                            </p>
                            <p className="font-display text-2xl leading-tight font-medium truncate">
                              {product.shortName}
                            </p>
                          </div>
                          <span className="text-sm font-semibold text-[#132E24] shrink-0 mt-1">
                            {formatPrice(product.price)}
                          </span>
                        </div>

                        {isCenter && (
                          <div className="mt-3 flex items-center gap-2 sm:hidden">
                            <button
                              type="button"
                              onClick={() => addToCart(product)}
                              className="flex-1 rounded-full bg-[#132E24] py-2 text-xs font-medium text-[#FAF7F2]"
                            >
                              Add to Bag
                            </button>
                            <Link
                              to={`/product/${product.slug}`}
                              className="rounded-full border border-[#132E24]/20 px-3.5 py-2 text-xs font-medium text-[#132E24]"
                            >
                              View
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              {/* Left / Right Orbital Navigation Arrows */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous product"
                className="absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-40 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#FAF7F2]/24 bg-[#0C1F18]/72 text-[#FAF7F2] backdrop-blur-xs hover:bg-[#FAF7F2] hover:text-[#132E24] transition-all cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next product"
                className="absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-40 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#FAF7F2]/24 bg-[#0C1F18]/72 text-[#FAF7F2] backdrop-blur-xs hover:bg-[#FAF7F2] hover:text-[#132E24] transition-all cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 hidden sm:block text-[10px] uppercase tracking-[0.18em] text-[#FAF7F2]/50">
              Hover card for 3D tilt &bull; Click flanking tubes or shelf pills below to orbit
            </p>
          </div>
        </div>

        {/* BOTTOM: Interactive 7-Formula Botanical Shelf Strip (inspired by ThreeUI Complete Shelf) */}
        <div className="mt-6 lg:mt-4 pt-5 border-t border-[#FAF7F2]/14">
          <div className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-1">
            {PRODUCTS.map((p, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'group flex shrink-0 items-center gap-2.5 rounded-full border py-1.5 pl-1.5 pr-4 transition-all duration-300 cursor-pointer',
                    isSelected
                      ? 'border-[#FAF7F2]/60 bg-[#FAF7F2] text-[#132E24] shadow-md'
                      : 'border-[#FAF7F2]/16 bg-[#FAF7F2]/5 text-[#FAF7F2]/80 hover:border-[#FAF7F2]/40 hover:bg-[#FAF7F2]/10'
                  )}
                >
                  <img
                    src={p.images[0]}
                    alt=""
                    className="h-8 w-8 rounded-full object-cover shrink-0 border border-[#132E24]/10"
                  />
                  <div className="text-left leading-none">
                    <p className="text-xs font-medium whitespace-nowrap">
                      {p.isCombo ? 'Combo Duo' : p.shortName}
                    </p>
                    <p
                      className={cn(
                        'text-[10px] mt-0.5 whitespace-nowrap',
                        isSelected ? 'text-[#5A615D]' : 'text-[#FAF7F2]/50'
                      )}
                    >
                      {formatPrice(p.price)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
