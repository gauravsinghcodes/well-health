import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { WELLNESS_GOALS } from '@/data/products';
import { BrandLogo } from './Navbar';

export function Footer() {
  const [confirmed, setConfirmed] = useState(false);
  return (
    <footer>
      <span className="footer-watermark" aria-hidden="true">WellHealth</span>
      <div className="wrap">
        <div className="footer-top">
          <div>
            <BrandLogo />
            <p>Get updates on new flavours and refill offers.</p>
            <form onSubmit={event => { event.preventDefault(); setConfirmed(true); }}>
              <input type="email" required placeholder="Your email address" aria-label="Email address for newsletter"
                onChange={() => setConfirmed(false)} />
              <button aria-label="Subscribe" className="icon"><ArrowRight /></button>
            </form>
            <small role="status">{confirmed ? 'Preview complete. Your email hasn’t been saved.' : 'Preview only. No emails will be sent.'}</small>
          </div>
          <div>
            <strong>Shop by goal</strong>
            {WELLNESS_GOALS.map(goal => <Link key={goal.slug} to={'/shop?goal=' + goal.slug}>{goal.title}</Link>)}
          </div>
          <div>
            <strong>Explore</strong>
            <Link to="/shop">All formulas</Link>
            <Link to="/about">Our story</Link>
            <Link to="/about#ritual">How it works</Link>
            <Link to="/#ingredients">Ingredients</Link>
            <Link to="/contact">Contact us</Link>
          </div>
        </div>
        <div className="footer-base">
          <p>Health supplements only. These products are not intended to diagnose, treat, cure or prevent any disease. Consult your healthcare professional if pregnant, nursing or taking medication.</p>
          <div className="footer-meta">
            <p>© 2026 WellHealth Pharma &amp; Wellness</p>
            <p>
              Developed and maintained by{' '}
              <a href="https://www.thinkbuild.in" target="_blank" rel="noopener noreferrer">
                ThinkBuild
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
