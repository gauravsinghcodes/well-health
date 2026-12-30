import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSectionReveal } from '@/lib/gsap';

export function Ritual({ about = false }: { about?: boolean }) {
  const ref = useSectionReveal<HTMLDivElement>();
  return (
    <section className="ritual split" id="ritual">
      <img src="/images/studio/ritual-fizz.webp" alt="A tablet fizzing in a glass of water" loading="lazy" />
      <div ref={ref}>
        <h2>Drop. Fizz. Sip.</h2>
        <ol>
          <li><b>Start with water</b>Drop one tablet into 200 ml of cold or room-temperature water. Use 250 ml for Electrofizz.</li>
          <li><b>Give it a minute</b>Wait 45–60 seconds for the tablet to dissolve completely.</li>
          <li><b>Enjoy it fresh</b>Check your tube for the suggested time of day for your formula.</li>
        </ol>
        <Link className="text-link" to={about ? '/shop' : '/about'}>
          {about ? 'Shop the range' : 'Our story'} <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
