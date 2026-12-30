import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, ShoppingBag } from 'lucide-react';
import { PRODUCTS, formatPrice, largePhoto, type Product } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { gsap, useGSAP, useMotionAllowed, useOnScreen } from '@/lib/gsap';
import { BrandIntro } from './BrandIntro';

// Only introduce the brand on a fresh visit to the homepage, never on back navigation.
let introPlayed = window.location.pathname !== '/' || Boolean(window.location.hash);

const slides = [
  {
    id: 15, goal: 'Skin glow & collagen', title: ['Glow from', 'the inside out.'],
    copy: 'Glutofizz brings together L-glutathione, collagen and vitamin C in a refreshing orange fizz.',
    tint: '#ffead2', accent: '#b74910',
  },
  {
    id: 22, goal: 'Hydration & electrolytes', title: ['Hydration', 'on the go.'],
    copy: 'Electrofizz combines five electrolytes with B vitamins in a caffeine-free lemon lime drink.',
    tint: '#def4ff', accent: '#00678f',
  },
  {
    id: 17, goal: 'Gut health', title: ['A crisp twist', 'on apple cider.'],
    copy: 'Slimfizz blends apple cider vinegar, pomegranate and B vitamins in a crisp fizz.',
    tint: '#ffe9ed', accent: '#b5293f',
  },
  {
    id: 26, goal: 'Recovery & relaxation', title: ['Ease into', 'the evening.'],
    copy: 'Magnefizz blends magnesium glycinate, L-theanine and vitamin B6 with cool mint and lime.',
    tint: '#e6f7e8', accent: '#236642',
  },
  {
    id: 24, goal: 'Hair, skin & keratin', title: ['A daily dose', 'of berry.'],
    copy: 'Biotinfizz combines biotin, bamboo silica, zinc and selenium in a sparkling mixed berry drink.',
    tint: '#fbeafa', accent: '#8a205d',
  },
  {
    id: 20, goal: 'Daily immunity', title: ['Start with', 'a little zest.'],
    copy: 'Immunofizz brings vitamin C from amla, zinc and vitamin D3 to a glass of tangy orange fizz.',
    tint: '#fff7d8', accent: '#a54700',
  },
  {
    id: 18, goal: 'Glow & Light combo', title: ['Two flavours,', 'one routine.'],
    copy: 'Pair orange Glutofizz with apple Slimfizz. Get 40 effervescent tablets across two tubes.',
    tint: '#ffead2', accent: '#ae4216',
  },
].map(slide => ({ ...slide, product: PRODUCTS.find(product => product.id === slide.id)! }));

const sizes = '(max-width: 760px) 115vw, 68vw';
const sources = (product: Product) =>
  product.images[0] + ' 768w, ' + largePhoto(product) + ' 1536w';

function Scene({ index }: { index: number }) {
  const { product, tint } = slides[index];
  const photo = (
    <img
      src={largePhoto(product)}
      srcSet={sources(product)} sizes={sizes}
      alt="" fetchPriority="high" decoding="async" draggable={false}
    />
  );
  return (
    <div className="scene" style={{ color: tint }} aria-hidden="true">
      <div className="scene-art">
        <div className="scene-edge">{photo}</div>
        {photo}
      </div>
    </div>
  );
}

export function InteractiveHero() {
  const { addToCart } = useStore();
  const ref = useRef<HTMLElement>(null);
  const entrance = useRef<gsap.core.Timeline | null>(null);
  const motion = useMotionAllowed();
  const visible = useOnScreen(ref);
  const [intro, setIntro] = useState(() => motion && !introPlayed);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [{ index, previous, direction }, setSlide] = useState({ index: 0, previous: -1, direction: 1 });
  const { product, goal, title, copy, accent } = slides[index];
  const playing = motion && visible && !intro && !paused && !hovering;

  const step = useCallback((direction: number, manual = true) => {
    if (manual) setPaused(true);
    setSlide(state => ({
      previous: state.index, direction,
      index: (state.index + slides.length + direction) % slides.length,
    }));
  }, []);

  useEffect(() => {
    introPlayed = true;
    if (!motion) setIntro(false);
  }, [motion]);

  useEffect(() => {
    if (!playing) return;
    // Warm up only the upcoming photo. Keep the current slide on slow connections.
    const next = slides[(index + 1) % slides.length].product;
    const photo = new Image();
    photo.fetchPriority = 'low';
    photo.sizes = sizes;
    photo.srcset = sources(next);
    photo.src = largePhoto(next);
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      try {
        await photo.decode();
        if (!cancelled) step(1, false);
      } catch {
        if (!cancelled) setPaused(true);
      }
    }, 6000);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [playing, index, step]);

  useGSAP(() => {
    if (!motion) return;
    const initial = previous < 0;
    const tl = gsap.timeline({
      paused: intro,
      defaults: { ease: 'power3.out', clearProps: 'transform,opacity' },
    });
    entrance.current = tl;
    if (initial) {
      tl.from('.scene-art', { opacity: 0, yPercent: 10, rotation: -5, scale: 0.94, duration: 0.95 }, 0)
        .from('.slide-controls', { opacity: 0, y: 14, duration: 0.42 }, 0.35);
    } else {
      tl.from('.scene:last-child', { opacity: 0, duration: 0.58, ease: 'power1.inOut' }, 0);
    }
    tl.from('.goal svg', { rotation: -100, duration: 0.7 }, 0)
      .from('.goal, .hero-line, .hero-copy p, .hero-copy .actions', {
        opacity: 0, y: initial ? 26 : 16 * direction,
        stagger: initial ? 0.075 : 0.04, duration: initial ? 0.6 : 0.4,
      }, 0.04);
    return () => { entrance.current = null; };
  }, { scope: ref, dependencies: [index, motion], revertOnUpdate: true });

  const reveal = () => entrance.current?.play();
  const finish = () => {
    reveal();
    setIntro(false);
  };

  return (
    <section
      className="hero" ref={ref} aria-roledescription="carousel" aria-label="Featured formulas"
      data-playing={playing}
      onFocus={event => {
        if (!intro && event.target.matches(':focus-visible')) setPaused(true);
      }}
      onKeyDown={event => {
        if (intro) return;
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}
      onTouchStart={event => {
        const point = event.touches[0];
        touch.current = !intro && event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
      }}
      onTouchEnd={event => {
        if (!touch.current) return;
        const dx = event.changedTouches[0].clientX - touch.current.x;
        const dy = event.changedTouches[0].clientY - touch.current.y;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      {intro && motion && <BrandIntro reveal={reveal} finish={finish} />}
      <div className="scenes">
        {previous >= 0 && <Scene key={previous} index={previous} />}
        <Scene key={index} index={index} />
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy" aria-live={playing ? 'off' : 'polite'} aria-atomic="true"
          onPointerEnter={event => setHovering(event.pointerType === 'mouse')} onPointerLeave={() => setHovering(false)}>
          <div className="goal" style={{ color: accent }}>
            <svg viewBox="0 0 32 32" fill="none" width="24" height="24" aria-hidden="true">
              {Array.from({ length: 16 }, (_, i) => (
                <path key={i} d="M16 1v8" transform={'rotate(' + i * 22.5 + ' 16 16)'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ))}
            </svg>
            {goal}
          </div>
          <h1><span className="hero-line">{title[0]} </span><em className="hero-line">{title[1]}</em></h1>
          <p>{copy}</p>
          <div className="actions">
            <button className="btn" onClick={() => addToCart(product)}>
              <ShoppingBag size={18} /> Add to bag <span className="price">{formatPrice(product.price)}</span>
            </button>
            <Link className="text-link" to={'/product/' + product.slug}>View details <ArrowUpRight size={18} /></Link>
          </div>
        </div>
        <Link className="hero-view" to={'/product/' + product.slug} aria-label={'Explore ' + product.shortName}
          onPointerEnter={event => setHovering(event.pointerType === 'mouse')} onPointerLeave={() => setHovering(false)} />
        <div className="slide-controls">
          <button className="circle" onClick={() => step(-1)} aria-label="Previous product"><ArrowLeft /></button>
          <button className="circle" onClick={() => step(1)} aria-label="Next product"><ArrowRight /></button>
        </div>
      </div>
    </section>
  );
}
