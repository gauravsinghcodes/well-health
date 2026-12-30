import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
  ArrowRight,
  Leaf,
} from 'lucide-react';
import { WELLNESS_GOALS } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { cn } from '@/lib/utils';

export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group shrink-0">
      <span
        className={cn(
          'flex h-8 w-8 items-center justify-center rounded-full border transition-transform duration-300 group-hover:rotate-12',
          inverted
            ? 'border-[#FAF7F2]/30 bg-[#FAF7F2]/10 text-[#FAF7F2]'
            : 'border-[#132E24]/15 bg-[#132E24] text-[#FAF7F2]'
        )}
      >
        <Leaf className="h-4 w-4 stroke-[1.75]" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[22px] sm:text-[24px] font-medium tracking-[-0.01em]',
            inverted ? 'text-[#FAF7F2]' : 'text-[#132E24]'
          )}
        >
          WellHealth
        </span>
        <span
          className={cn(
            'text-[9px] font-medium tracking-[0.22em] uppercase mt-0.5',
            inverted ? 'text-[#FAF7F2]/65' : 'text-[#5A615D]'
          )}
        >
          Pharma &amp; Wellness
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const { cartCount, wishlist, setCartOpen, setWishlistOpen, setSearchOpen } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setShopOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinkClass =
    'text-[13px] font-medium tracking-[0.04em] uppercase text-[#1E2220]/85 hover:text-[#132E24] transition-colors relative py-1';

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 transition-all duration-300 border-b',
          scrolled
            ? 'bg-[#FAF7F2]/94 backdrop-blur-md border-[#132E24]/10 shadow-[0_6px_30px_rgba(19,46,36,0.05)]'
            : 'bg-[#FAF7F2] border-[#132E24]/8'
        )}
      >
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Mobile menu button + Logo */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-[#132E24] hover:bg-[#132E24]/6 transition-colors cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <BrandLogo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
            <div
              className="relative"
              onMouseEnter={() => setShopOpen(true)}
              onMouseLeave={() => setShopOpen(false)}
            >
              <Link
                to="/shop"
                className={cn(navLinkClass, 'inline-flex items-center gap-1')}
              >
                Shop
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 transition-transform duration-200',
                    shopOpen && 'rotate-180'
                  )}
                />
              </Link>

              <AnimatePresence>
                {shopOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-1/2 top-full -translate-x-1/2 pt-4 w-[680px]"
                  >
                    <div className="rounded-2xl border border-[#132E24]/10 bg-[#FAF7F2] p-6 shadow-[0_24px_60px_rgba(19,46,36,0.12)]">
                      <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#132E24]/8">
                        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5A615D]">
                          Shop by Wellness Goal
                        </span>
                        <Link
                          to="/shop"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#E06319] hover:text-[#C55110]"
                        >
                          View all 7 formulas <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {WELLNESS_GOALS.map((goal) => (
                          <Link
                            key={goal.slug}
                            to={`/shop?goal=${goal.slug}`}
                            className="group flex items-center gap-3.5 rounded-xl p-2 hover:bg-[#F3EDE2] transition-colors"
                          >
                            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#E6DDD0]">
                              <img
                                src={goal.image}
                                alt={goal.title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="font-display text-[17px] leading-tight text-[#132E24] font-medium">
                                {goal.title}
                              </p>
                              <p className="text-xs text-[#5A615D] line-clamp-1 mt-0.5">
                                {goal.description}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link to="/shop?goal=wellness-combo-packs" className={navLinkClass}>
              Combos
            </Link>
            <Link to="/about" className={navLinkClass}>
              Our Story
            </Link>
            <Link to="/contact" className={navLinkClass}>
              Contact
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#132E24] hover:bg-[#132E24]/6 transition-colors cursor-pointer"
              aria-label="Search products"
            >
              <Search className="h-[18px] w-[18px] stroke-[1.75]" />
            </button>

            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-[#132E24] hover:bg-[#132E24]/6 transition-colors cursor-pointer"
              aria-label="Open wishlist"
            >
              <Heart className="h-[18px] w-[18px] stroke-[1.75]" />
              {wishlist.length > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#132E24] px-1 text-[10px] font-medium text-[#FAF7F2]">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex h-10 items-center gap-2 rounded-full border border-[#132E24]/15 bg-[#FAF7F2] px-3 sm:px-4 text-[#132E24] hover:border-[#132E24] hover:bg-[#132E24] hover:text-[#FAF7F2] transition-all cursor-pointer"
              aria-label="Open shopping bag"
            >
              <ShoppingBag className="h-[17px] w-[17px] stroke-[1.75]" />
              <span className="hidden sm:inline text-xs font-medium tracking-wide uppercase">
                Bag
              </span>
              <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#E06319] px-1.5 text-[11px] font-medium text-[#FAF7F2]">
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#0C1F18]/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 flex w-[88vw] max-w-[380px] flex-col bg-[#FAF7F2] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#132E24]/10 px-5 h-[68px]">
                <BrandLogo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#132E24] hover:bg-[#132E24]/8 cursor-pointer"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
                <div className="space-y-1">
                  <Link
                    to="/shop"
                    className="flex items-center justify-between py-2.5 font-display text-2xl text-[#132E24]"
                  >
                    Shop All Formulas <ArrowRight className="h-4 w-4 text-[#E06319]" />
                  </Link>
                  <Link
                    to="/about"
                    className="block py-2 font-display text-2xl text-[#132E24]"
                  >
                    Our Story
                  </Link>
                  <Link
                    to="/contact"
                    className="block py-2 font-display text-2xl text-[#132E24]"
                  >
                    Contact
                  </Link>
                </div>

                <div className="border-t border-[#132E24]/10 pt-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5A615D] mb-3">
                    Shop by Wellness Goal
                  </p>
                  <div className="grid grid-cols-1 gap-2">
                    {WELLNESS_GOALS.map((goal) => (
                      <Link
                        key={goal.slug}
                        to={`/shop?goal=${goal.slug}`}
                        className="flex items-center gap-3 rounded-xl bg-[#F3EDE2]/70 p-2 hover:bg-[#E6DDD0] transition-colors"
                      >
                        <img
                          src={goal.image}
                          alt={goal.title}
                          className="h-12 w-12 rounded-lg object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#132E24]">{goal.title}</p>
                          <p className="text-xs text-[#5A615D] truncate">
                            {goal.description}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-[#132E24]/10 p-5 bg-[#F3EDE2]">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setSearchOpen(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-full border border-[#132E24]/15 bg-[#FAF7F2] px-4 py-2.5 text-sm text-[#5A615D] cursor-pointer"
                >
                  <Search className="h-4 w-4 text-[#132E24]" />
                  Search formulas or ingredients…
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
