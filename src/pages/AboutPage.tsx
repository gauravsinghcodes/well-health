import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Ritual } from '@/components/Ritual';
import { useEntrance } from '@/lib/gsap';

export function AboutPage() {
  const ref = useEntrance<HTMLDivElement>();
  return (
    <div className="wrap section">
      <section className="about split">
        <img src="/images/studio/brand-story.webp" alt="Orange fizz, fresh citrus and a sliced apple in the morning sun" fetchPriority="high" />
        <div ref={ref}>
          <h1>Our story</h1>
          <p>At WellHealth, we started with a simple question. What if taking a daily supplement felt as easy as enjoying a glass of water?</p>
          <p>That’s why we make effervescent tablets. Orange, apple, mixed berry, lemon lime and mint lime bring a little flavour to the everyday.</p>
          <Link to="/shop" className="text-link">Explore the range <ArrowUpRight size={18} /></Link>
        </div>
      </section>
      <div className="principles">
        <section><h2>What’s inside</h2><p>Each product page lists the ingredients that go into your glass, from apple cider vinegar in Slimfizz to magnesium glycinate in Magnefizz.</p></section>
        <section><h2>Made for the everyday</h2><p>Each moisture-lock tube holds 20 tablets. Keep one at your desk or pack it for a trip. All you need is water and a minute to spare.</p></section>
      </div>
      <Ritual about />
    </div>
  );
}
