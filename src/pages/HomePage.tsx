import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Citrus, GlassWater, Leaf, Pause, Play, Timer } from 'lucide-react';
import { INGREDIENT_SPOTLIGHTS, PRODUCTS, formatPrice } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { ProductCard, GoalFilters } from '@/components/ProductCard';
import { InteractiveHero } from '@/components/InteractiveHero';
import { Ritual } from '@/components/Ritual';
import { useMotionAllowed, useOnScreen, useSectionReveal } from '@/lib/gsap';

const highlights = [
  { Icon: Leaf, title: 'Zero added sugar' },
  { Icon: Citrus, title: 'Natural flavours' },
  { Icon: Timer, title: 'Ready in 60 seconds' },
  { Icon: GlassWater, title: '20 tablets per tube' },
];

function Benefits() {
  const ref = useRef<HTMLDivElement>(null);
  const motion = useMotionAllowed();
  const visible = useOnScreen(ref);
  const [paused, setPaused] = useState(false);
  const benefits = highlights.map(({ Icon, title }) => (
    <li key={title}><Icon size={30} strokeWidth={1.4} />{title}</li>
  ));
  return (
    <div className="benefit-strip" ref={ref} data-playing={visible && !paused}>
      <div className="benefit-track">
        <ul className="benefits wrap">{benefits}</ul>
        {motion && <ul className="benefits wrap" aria-hidden="true">{benefits}</ul>}
      </div>
      {motion && (
        <button className="icon" aria-label={paused ? 'Play benefits' : 'Pause benefits'}
          onClick={() => setPaused(value => !value)}>
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      )}
    </div>
  );
}

function Collection() {
  const [goal, setGoal] = useState('all');
  const products = PRODUCTS.filter(product => goal === 'all' || product.goal === goal);
  return (
    <section className="wrap section" id="wellness-goals">
      <div className="row section-heading">
        <h2>Shop by goal</h2>
        <Link className="text-link" to="/shop">Shop all <ArrowUpRight size={18} /></Link>
      </div>
      <GoalFilters value={goal} onChange={setGoal} />
      <div className="product-grid">
        {products.map(product => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}

function Duo() {
  const { addToCart } = useStore();
  const ref = useSectionReveal<HTMLDivElement>();
  const duo = PRODUCTS.find(product => product.isCombo)!;
  return (
    <section className="duo split">
      <img src="/images/studio/combo-duo.webp" alt="Orange and apple tablets with their drinks" loading="lazy" />
      <div ref={ref}>
        <h2>The Glow &amp; Light duo</h2>
        <p>Orange Glutofizz and apple Slimfizz in one 40-tablet pack. Save {formatPrice(duo.individualTotalIfSeparate! - duo.price)} compared with buying both tubes separately.</p>
        <div className="actions">
          <button className="btn" onClick={() => addToCart(duo)}>Add duo <span className="price">{formatPrice(duo.price)}</span></button>
          <Link className="text-link" to={'/product/' + duo.slug}>View details <ArrowUpRight size={17} /></Link>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <InteractiveHero />
      <Benefits />
      <Collection />
      <div className="wrap features">
        <Duo />
        <Ritual />
      </div>
      <section className="wrap section info" id="ingredients">
        <h2>Inside the tube</h2>
        <div>
          {INGREDIENT_SPOTLIGHTS.map(item => (
            <details key={item.name} name="actives">
              <summary>{item.name}</summary>
              <p>{item.role}</p>
              <p>Found in {item.foundIn.join(' and ')}.</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
