import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Box,
  Check,
  Droplets,
  Leaf,
  Package,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import {
  INGREDIENT_SPOTLIGHTS,
  PRODUCTS,
  WELLNESS_GOALS,
  formatPrice,
} from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { InteractiveHero } from '@/components/InteractiveHero';
import { Button } from '@/components/ui/button';
import { ensureGsap } from '@/lib/gsap';
import { cn } from '@/lib/utils';

const Tube3DViewer = lazy(() =>
  import('@/components/Tube3DViewer').then((m) => ({ default: m.Tube3DViewer }))
);

export function HomePage() {
  const { addToCart, pushToast } = useStore();
  const rootRef = useRef<HTMLDivElement>(null);
  const [featuredSlug, setFeaturedSlug] = useState<'glutofizz' | 'slimfizz'>('glutofizz');
  const [show3D, setShow3D] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterState, setNewsletterState] = useState<'idle' | 'error' | 'success'>('idle');

  const glutofizz = PRODUCTS.find((p) => p.slug === 'glutofizz-effervescent-tablets')!;
  const slimfizz = PRODUCTS.find((p) => p.slug === 'slimfizz-apple-cider-vinegar-tablets')!;
  const combo = PRODUCTS.find((p) => p.slug === 'glutofizz-slimfizz-combo-pack')!;
  const featured = featuredSlug === 'glutofizz' ? glutofizz : slimfizz;

  useEffect(() => {
    const { gsap } = ensureGsap();
    const ctx = gsap.context(() => {
      // Hero entrance choreography
      gsap.from('.hero-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      // Subtle parallax on editorial imagery
      gsap.utils.toArray<HTMLElement>('.parallax-img').forEach((el) => {
        gsap.to(el, {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // Reveal editorial sections cleanly
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim());
    if (!ok) {
      setNewsletterState('error');
      return;
    }
    setNewsletterState('success');
    setNewsletterEmail('');
    pushToast('You’re on the list', 'Frontend preview signup confirmed', 'accent');
  };

  return (
    <div ref={rootRef} className="overflow-x-clip">
      {/* 1. INTERACTIVE BOTANICAL ORRERY HERO (Inspired by ThreeUI Orrery, Complete Shelf & Sylva) */}
      <InteractiveHero />

      {/* 2. TRUST INDICATORS — Clean hairline editorial strip */}
      <section className="border-b border-[#132E24]/10 bg-[#F3EDE2]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-6">
            {[
              {
                icon: Leaf,
                title: 'Zero Added Sugar',
                sub: 'Clean-label natural flavours',
              },
              {
                icon: Package,
                title: 'Moisture-Lock Tubes',
                sub: 'Fresh 20-tablet canisters',
              },
              {
                icon: Truck,
                title: 'Free Shipping ₹999+',
                sub: 'Complimentary express dispatch*',
              },
              {
                icon: ShieldCheck,
                title: 'Course & Refill Value',
                sub: 'Save up to 18% + 12% refill',
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#132E24]/14 bg-[#FAF7F2] text-[#132E24]">
                  <item.icon className="h-4 w-4 stroke-[1.75]" />
                </span>
                <div>
                  <p className="text-[13px] font-medium text-[#132E24] leading-tight">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#5A615D] mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SHOP BY WELLNESS GOAL — All 6 goals, swipe row on mobile */}
      <section
        id="wellness-goals"
        className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-22 lg:py-24"
      >
        <div className="reveal-section flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E06319]">
              Browse by Intention
            </p>
            <h2 className="mt-2 font-display text-[38px] sm:text-[48px] leading-[1.04] font-normal text-[#132E24]">
              Shop by <span className="editorial-italic">Wellness Goal</span>
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#132E24] hover:text-[#E06319] transition-colors shrink-0"
          >
            View All Formulas <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-5 sm:overflow-visible">
          {WELLNESS_GOALS.map((goal, idx) => (
            <motion.div
              key={goal.slug}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
              className="snap-start shrink-0 w-[76vw] sm:w-auto"
            >
              <Link
                to={`/shop?goal=${goal.slug}`}
                className="group relative flex h-[280px] sm:h-[300px] overflow-hidden rounded-[22px] border border-[#132E24]/8 bg-[#E6DDD0]"
              >
                <img
                  src={goal.image}
                  alt={goal.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C1F18]/86 via-[#0C1F18]/22 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#F3D8BE]">
                      0{idx + 1} &bull; Goal
                    </p>
                    <h3 className="mt-1 font-display text-[26px] leading-tight text-[#FAF7F2]">
                      {goal.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#FAF7F2]/75 line-clamp-1 max-w-[260px]">
                      {goal.description}
                    </p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#132E24] transition-all duration-300 group-hover:bg-[#E06319] group-hover:text-[#FAF7F2]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. BESTSELLING PRODUCTS — Complete curated lineup */}
      <section className="border-t border-[#132E24]/8 bg-[#FAF7F2]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-22 lg:py-24">
          <div className="reveal-section flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E06319]">
                The Complete Lineup
              </p>
              <h2 className="mt-2 font-display text-[38px] sm:text-[48px] leading-[1.04] font-normal text-[#132E24]">
                Bestselling <span className="editorial-italic">Effervescents</span>
              </h2>
            </div>
            <p className="text-sm text-[#5A615D] max-w-[360px]">
              Every tube holds 20 fast-dissolving tablets. Add multi-tube courses or refill cadences on any product page.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">
            {PRODUCTS.slice(0, 4).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>

          <div className="mt-10 pt-10 border-t border-[#132E24]/8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10">
            {PRODUCTS.slice(4).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. BRAND STORY SECTION — Editorial split with parallax */}
      <section className="bg-[#F3EDE2] border-y border-[#132E24]/8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[26px] border border-[#132E24]/10 aspect-[4/3] bg-[#E6DDD0]">
                <img
                  src="/images/studio/brand-story.jpg"
                  alt="Sunlit WellHealth morning table with crystal glass of golden effervescent drink and fresh botanicals"
                  loading="lazy"
                  className="parallax-img h-[112%] w-full object-cover -mt-[6%]"
                />
              </div>
            </div>

            <div className="reveal-section lg:col-span-6 space-y-6 lg:pl-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E06319]">
                Our Philosophy
              </p>
              <h2 className="font-display text-[38px] sm:text-[50px] leading-[1.03] font-normal text-[#132E24]">
                Daily wellness shouldn’t feel like swallowing <span className="editorial-italic">a chore.</span>
              </h2>
              <p className="text-[15px] sm:text-base leading-relaxed text-[#5A615D]">
                WellHealth Pharma &amp; Wellness reimagines everyday nutrition as a crisp, refreshing sixty-second ritual. By pairing thoughtful ingredients in moisture-lock effervescent tubes, we replace chalky pills and harsh liquid shots with bright citrus, orchard apple, berry, and mint-lime pours.
              </p>
              <blockquote className="border-l-2 border-[#E06319] pl-5 font-display text-2xl italic text-[#132E24] leading-snug">
                “Drop one tablet. Watch it dissolve into light, drinkable nutrition. Build consistency you actually enjoy.”
              </blockquote>
              <div className="pt-2">
                <Link to="/about">
                  <Button variant="outline">
                    Read Our Story <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FEATURED PRODUCT EXPERIENCE — Glutofizz & Slimfizz + Live 3D Tube */}
      <section className="bg-[#132E24] text-[#FAF7F2] py-16 sm:py-24 overflow-hidden grain-overlay">
        <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="reveal-section flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#F3D8BE]">
                Flagship Spotlight
              </p>
              <h2 className="mt-2 font-display text-[38px] sm:text-[52px] leading-[1.02] font-normal text-[#FAF7F2]">
                Meet our <span className="editorial-italic text-[#F3D8BE]">Signature Duo</span>
              </h2>
            </div>

            {/* Interactive Switcher */}
            <div className="flex flex-wrap items-center gap-2">
              {(['glutofizz', 'slimfizz'] as const).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFeaturedSlug(key)}
                  className={cn(
                    'rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.1em] transition-all cursor-pointer',
                    featuredSlug === key
                      ? 'bg-[#E06319] text-[#FAF7F2]'
                      : 'border border-[#FAF7F2]/25 text-[#FAF7F2]/80 hover:border-[#FAF7F2]'
                  )}
                >
                  {key === 'glutofizz' ? 'Glutofizz • Skin' : 'Slimfizz • Gut'}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setShow3D((v) => !v)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-medium uppercase tracking-[0.1em] border transition-all cursor-pointer',
                  show3D
                    ? 'border-[#FAF7F2] bg-[#FAF7F2] text-[#132E24]'
                    : 'border-[#FAF7F2]/25 text-[#FAF7F2]/80 hover:border-[#FAF7F2]'
                )}
              >
                <Box className="h-3.5 w-3.5" />
                {show3D ? 'Show Photo' : 'Inspect 3D'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              {show3D ? (
                <Suspense
                  fallback={
                    <div className="flex h-[420px] sm:h-[480px] items-center justify-center rounded-[26px] bg-[#0C1F18] text-sm text-[#FAF7F2]/70">
                      Loading interactive 3D tube…
                    </div>
                  }
                >
                  <Tube3DViewer product={featured} className="h-[420px] sm:h-[480px] w-full" />
                </Suspense>
              ) : (
                <motion.div
                  key={featured.slug}
                  initial={{ opacity: 0.4, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="overflow-hidden rounded-[26px] border border-[#FAF7F2]/12 aspect-square max-h-[520px] w-full bg-[#F3EDE2]"
                >
                  <img
                    src={featured.images[0]}
                    alt={featured.name}
                    className="h-full w-full object-cover"
                  />
                </motion.div>
              )}
            </div>

            <motion.div
              key={featured.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6 space-y-6"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-[#F3D8BE]">
                {featured.flavour} &bull; {featured.netContents}
              </p>
              <h3 className="font-display text-[36px] sm:text-[46px] leading-[1.05] text-[#FAF7F2]">
                {featured.storyHeadline}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#FAF7F2]/78 max-w-xl">
                {featured.description}
              </p>

              {/* Ingredient Chips */}
              <div className="flex flex-wrap gap-2">
                {featured.ingredients.map((ing) => (
                  <span
                    key={ing}
                    className="rounded-full border border-[#FAF7F2]/20 bg-[#FAF7F2]/6 px-3.5 py-1.5 text-xs text-[#FAF7F2]/90"
                  >
                    {ing}
                  </span>
                ))}
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 text-sm text-[#FAF7F2]/85">
                {featured.targetedSupport.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#E06319] shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <div className="flex items-baseline gap-2.5 mr-2">
                  <span className="font-display text-3xl text-[#FAF7F2]">
                    {formatPrice(featured.price)}
                  </span>
                  <span className="text-sm text-[#FAF7F2]/50 line-through">
                    {formatPrice(featured.originalPrice)}
                  </span>
                </div>
                <Button variant="citrus" size="lg" onClick={() => addToCart(featured)}>
                  Add to Bag
                </Button>
                <Link to={`/product/${featured.slug}`}>
                  <Button variant="outlineIvory" size="lg">
                    View Details
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. INGREDIENT SPOTLIGHT — Editorial numbered ledger */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="reveal-section flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E06319]">
              Inside Every Glass
            </p>
            <h2 className="mt-2 font-display text-[38px] sm:text-[48px] leading-[1.04] font-normal text-[#132E24]">
              Ingredient <span className="editorial-italic">Spotlight</span>
            </h2>
          </div>
          <p className="text-sm text-[#5A615D] max-w-md">
            Straightforward nutritional actives drawn directly from our product labels — no inflated claims, no mystery proprietary blends.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#132E24]/12">
          {INGREDIENT_SPOTLIGHTS.map((ing, i) => (
            <div
              key={ing.name}
              className="group border-r border-b border-[#132E24]/12 bg-[#FAF7F2] p-7 sm:p-8 transition-colors hover:bg-[#F3EDE2]/75"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium tracking-[0.16em] text-[#5A615D]">
                  0{i + 1}
                </span>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: ing.accent }}
                />
              </div>
              <h3 className="mt-5 font-display text-[30px] leading-none text-[#132E24]">
                {ing.name}
              </h3>
              <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-[#E06319]">
                {ing.origin}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5A615D]">{ing.role}</p>
              <div className="mt-5 pt-4 border-t border-[#132E24]/8 flex flex-wrap gap-1.5">
                {ing.foundIn.map((f) => (
                  <span
                    key={f}
                    className="rounded-full bg-[#E6DDD0]/75 px-2.5 py-0.5 text-[11px] text-[#132E24]"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. WELLNESS COMBO COLLECTION — Transparent savings */}
      <section className="bg-[#F3EDE2] border-y border-[#132E24]/8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="reveal-section lg:col-span-5 space-y-6 order-2 lg:order-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E06319]">
                Curated Bundle
              </p>
              <h2 className="font-display text-[38px] sm:text-[48px] leading-[1.03] font-normal text-[#132E24]">
                The Glow &amp; Light <span className="editorial-italic">Combo Pack</span>
              </h2>
              <p className="text-[15px] leading-relaxed text-[#5A615D]">
                Pair Glutofizz (Orange, 20 Tabs) with Slimfizz (Apple, 20 Tabs) for one morning-to-midday routine. Unlock complimentary express shipping immediately.
              </p>

              {/* Transparent Price Breakdown */}
              <div className="rounded-2xl border border-[#132E24]/12 bg-[#FAF7F2] p-5 space-y-2.5 text-sm">
                <div className="flex justify-between text-[#5A615D]">
                  <span>Glutofizz + Slimfizz MRP</span>
                  <span className="line-through">{formatPrice(combo.originalPrice)}</span>
                </div>
                <div className="flex justify-between text-[#5A615D]">
                  <span>Bought separately at sale price</span>
                  <span>{formatPrice(combo.individualTotalIfSeparate ?? 1098)}</span>
                </div>
                <div className="border-t border-[#132E24]/10 pt-2.5 flex items-baseline justify-between">
                  <span className="font-medium text-[#132E24]">Combo Pack Price</span>
                  <span className="font-display text-3xl font-medium text-[#132E24]">
                    {formatPrice(combo.price)}
                  </span>
                </div>
                <p className="text-xs font-medium text-[#1B3B2F]">
                  Save {formatPrice(combo.originalPrice - combo.price)} off MRP ({formatPrice((combo.individualTotalIfSeparate ?? 1098) - combo.price)} extra vs individual sale prices)
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button variant="citrus" size="lg" onClick={() => addToCart(combo)}>
                  Add Combo to Bag
                </Button>
                <Link to={`/product/${combo.slug}`}>
                  <Button variant="outline" size="lg">
                    Inspect Bundle
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="overflow-hidden rounded-[28px] border border-[#132E24]/10 aspect-[4/3] sm:aspect-[16/11] bg-[#E6DDD0]">
                <img
                  src={combo.images[0]}
                  alt="WellHealth Glow & Light Combo Pack — Glutofizz and Slimfizz effervescent tubes"
                  loading="lazy"
                  className="parallax-img h-[110%] w-full object-cover -mt-[5%]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. THE 60-SECOND DAILY FIZZ RITUAL */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[26px] border border-[#132E24]/10 aspect-square bg-[#E6DDD0]">
              <img
                src="/images/studio/ritual-fizz.jpg"
                alt="Golden effervescent tablet dissolving inside a ribbed glass of chilled water"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="reveal-section lg:col-span-7 space-y-8">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E06319]">
                How It Works
              </p>
              <h2 className="mt-2 font-display text-[38px] sm:text-[48px] leading-[1.04] font-normal text-[#132E24]">
                The 60-Second <span className="editorial-italic">Daily Ritual</span>
              </h2>
            </div>

            <div className="divide-y divide-[#132E24]/12 border-t border-b border-[#132E24]/12">
              {[
                {
                  num: '01',
                  title: 'Drop 1 Tablet',
                  copy: 'Drop one effervescent tablet from the moisture-lock tube into 200ml of cold or room-temperature water (250ml for Electrofizz).',
                },
                {
                  num: '02',
                  title: 'Watch It Fizz',
                  copy: 'Allow 45–60 seconds as the tablet dissolves cleanly into a bright, drinkable fruit pour with zero gritty residue.',
                },
                {
                  num: '03',
                  title: 'Sip & Stay Consistent',
                  copy: 'Enjoy fresh once daily alongside meals, workouts, or evenings. Many customers build a 40- to 60-day habit with 2 or 3 tubes.',
                },
              ].map((step) => (
                <div key={step.num} className="grid grid-cols-12 gap-4 py-6 items-start">
                  <span className="col-span-2 sm:col-span-1 font-display text-2xl text-[#E06319]">
                    {step.num}
                  </span>
                  <div className="col-span-10 sm:col-span-11">
                    <h3 className="font-display text-2xl font-medium text-[#132E24]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#5A615D] max-w-xl">
                      {step.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. WHY WELLHEALTH */}
      <section className="bg-[#E7EDE6]/55 border-t border-[#132E24]/8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-22">
          <div className="reveal-section text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E06319]">
              Why WellHealth
            </p>
            <h2 className="mt-2 font-display text-[36px] sm:text-[46px] leading-[1.06] text-[#132E24]">
              Thoughtful formulation, <span className="editorial-italic">honest simplicity</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Droplets,
                title: 'Drinkable Format',
                copy: 'Light effervescent pours replace hard-to-swallow capsules and harsh vinegar shots.',
              },
              {
                icon: Sparkles,
                title: 'Refreshing Flavours',
                copy: 'Orange, crisp Apple, Lemon Lime, Mixed Berry, and cool Mint Lime crafted for everyday enjoyment.',
              },
              {
                icon: Package,
                title: 'Moisture-Lock Packaging',
                copy: 'Compact 20-tablet tubes travel easily in gym bags, luggage, or desk drawers.',
              },
              {
                icon: Leaf,
                title: 'Transparent Standards',
                copy: 'Zero added sugar across the range. Clear ingredient labels with no invented health claims.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#132E24]/10 bg-[#FAF7F2] p-6"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#132E24] text-[#FAF7F2]">
                  <item.icon className="h-4 w-4 stroke-[1.75]" />
                </span>
                <h3 className="mt-5 font-display text-2xl text-[#132E24]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5A615D]">{item.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. NEWSLETTER SECTION */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
        <div className="reveal-section rounded-[28px] border border-[#132E24]/10 bg-[#F3EDE2] px-6 py-14 sm:px-12 sm:py-16 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E06319]">
            Stay In Rhythm
          </p>
          <h2 className="mt-2 font-display text-[36px] sm:text-[48px] leading-[1.05] text-[#132E24] max-w-xl mx-auto">
            Notes on calm, daily <span className="editorial-italic">effervescent living.</span>
          </h2>
          <p className="mt-3 text-sm text-[#5A615D] max-w-md mx-auto">
            Receive new formulation announcements, seasonal bundle launches, and simple daily habit guides. (Frontend validation preview — no emails are sent.)
          </p>

          <form
            onSubmit={handleNewsletter}
            noValidate
            className="mt-7 mx-auto flex flex-col sm:flex-row gap-2.5 max-w-md"
          >
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => {
                setNewsletterEmail(e.target.value);
                if (newsletterState !== 'idle') setNewsletterState('idle');
              }}
              placeholder="you@domain.com"
              aria-label="Email address"
              className="h-12 flex-1 rounded-full border border-[#132E24]/18 bg-[#FAF7F2] px-5 text-sm text-[#132E24] placeholder:text-[#5A615D]/60 focus:border-[#132E24] focus:outline-none"
            />
            <Button type="submit" size="lg" className="h-12 px-7 shrink-0">
              Subscribe
            </Button>
          </form>

          {newsletterState === 'error' && (
            <p className="mt-3 text-xs text-[#B6332D]">
              Please enter a valid email address.
            </p>
          )}
          {newsletterState === 'success' && (
            <p className="mt-3 text-xs font-medium text-[#1B3B2F]">
              Confirmed — thank you for joining the WellHealth preview list.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
