import { useState } from 'react';
import { ChevronLeft, ChevronRight, Package, Percent, Truck } from 'lucide-react';
import { CURRENCY, formatPrice } from '@/data/products';
import { useEntrance } from '@/lib/gsap';

const offers = [
  { icon: Truck, copy: 'Free express shipping on orders of ' + formatPrice(CURRENCY.freeShippingThreshold) + '+' },
  { icon: Percent, copy: 'Save an extra 12% with a refill plan' },
  { icon: Package, copy: 'Save 10% on two tubes or 18% on three' },
];

function Offer({ index }: { index: number }) {
  const { icon: Icon, copy } = offers[index];
  const ref = useEntrance<HTMLSpanElement>('menu');
  return <span ref={ref}><Icon size={16} />{copy}</span>;
}

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const step = (dir: number) => setIndex(i => (i + dir + offers.length) % offers.length);
  return (
    <aside className="announcement" aria-label="Store offers">
      <button aria-label="Previous offer" onClick={() => step(-1)}><ChevronLeft size={15} /></button>
      <div aria-live="polite"><Offer key={index} index={index} /></div>
      <button aria-label="Next offer" onClick={() => step(1)}><ChevronRight size={15} /></button>
    </aside>
  );
}
