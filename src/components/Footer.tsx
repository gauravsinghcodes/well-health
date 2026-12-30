import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { WELLNESS_GOALS } from '@/data/products';
import { BrandLogo } from '@/components/Navbar';
import { useStore } from '@/context/StoreContext';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const { pushToast } = useStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
    pushToast('Subscribed to WellHealth notes', 'Frontend preview confirmation', 'accent');
  };

  return (
    <footer className="bg-[#0C1F18] text-[#FAF7F2]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-16 pb-10 lg:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 pb-14 border-b border-[#FAF7F2]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo inverted />
            <p className="text-sm leading-relaxed text-[#FAF7F2]/70 max-w-sm">
              Modern effervescent nutraceuticals crafted for refreshing daily wellness rituals — from skin-foundation antioxidants to everyday gut, hydration, keratin, and evening calm support.
            </p>
            <div className="pt-1">
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#FAF7F2]/55 mb-2.5">
                Daily Ritual Notes
              </p>
              <form onSubmit={handleSubmit} noValidate className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email"
                  aria-label="Email address for newsletter"
                  className="h-10 flex-1 rounded-full border border-[#FAF7F2]/20 bg-[#FAF7F2]/6 px-4 text-sm text-[#FAF7F2] placeholder:text-[#FAF7F2]/45 focus:border-[#E06319] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E06319] text-[#FAF7F2] hover:bg-[#C55110] transition-colors cursor-pointer"
                  aria-label="Subscribe"
                >
                  {status === 'success' ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </button>
              </form>
              {status === 'error' && (
                <p className="mt-1.5 text-xs text-[#F5A87A]">
                  Please enter a valid email address.
                </p>
              )}
              {status === 'success' && (
                <p className="mt-1.5 text-xs text-[#A8C6AE]">
                  Thank you — preview signup confirmed (no data sent).
                </p>
              )}
            </div>
          </div>

          {/* Shop Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF7F2]/55">
              Shop by Goal
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
              {WELLNESS_GOALS.map((goal) => (
                <li key={goal.slug}>
                  <Link
                    to={`/shop?goal=${goal.slug}`}
                    className="hover:text-[#FAF7F2] transition-colors"
                  >
                    {goal.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand & Support */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF7F2]/55">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/80">
              <li>
                <Link to="/shop" className="hover:text-[#FAF7F2] transition-colors">
                  All Formulas
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#FAF7F2] transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/about#ritual" className="hover:text-[#FAF7F2] transition-colors">
                  60-Second Ritual
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FAF7F2] transition-colors">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies & Socials (Placeholders clearly marked for client confirmation) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#FAF7F2]/55">
              Support &amp; Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/75">
              <li>Shipping &amp; Delivery Policy <span className="text-[11px] text-[#FAF7F2]/40">(Pending Copy)</span></li>
              <li>Returns &amp; Refunds <span className="text-[11px] text-[#FAF7F2]/40">(Pending Copy)</span></li>
              <li>Privacy &amp; Terms <span className="text-[11px] text-[#FAF7F2]/40">(Pending Copy)</span></li>
              <li>
                Support Email:{' '}
                <span className="text-[#FAF7F2]/50">[Client Confirmation]</span>
              </li>
            </ul>
            <div className="pt-2 flex flex-wrap gap-2 text-xs text-[#FAF7F2]/60">
              <span className="rounded-full border border-[#FAF7F2]/15 px-3 py-1">Instagram</span>
              <span className="rounded-full border border-[#FAF7F2]/15 px-3 py-1">YouTube</span>
              <span className="rounded-full border border-[#FAF7F2]/15 px-3 py-1">LinkedIn</span>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="pt-8 space-y-4">
          <p className="text-xs leading-relaxed text-[#FAF7F2]/55 max-w-4xl">
            <strong className="font-medium text-[#FAF7F2]/75">Important Information:</strong>{' '}
            Nutraceutical / Health Supplement — Not for medicinal use. Information on this website is intended for general nutritional support and is not intended to diagnose, treat, cure, or prevent any disease. Consult your healthcare professional if pregnant, nursing, or under medication.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#FAF7F2]/45">
            <p>&copy; 2026 WellHealth Pharma &amp; Wellness. All rights reserved.</p>
            <p>
              Client Pitch Redesign Concept &bull; Frontend Preview (No live payments)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
