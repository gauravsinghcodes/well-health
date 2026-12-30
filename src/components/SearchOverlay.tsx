import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS, formatPrice } from '@/data/products';
import { useStore } from '@/context/StoreContext';

const QUICK_TERMS = ['Glutathione', 'Apple Cider Vinegar', 'Vitamin C', 'Biotin', 'Magnesium', 'Combo'];

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortName.toLowerCase().includes(q) ||
        p.flavour.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.stagingCategory.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-[#0C1F18]/55 backdrop-blur-xs"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search WellHealth formulas"
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 mx-auto max-h-[88vh] overflow-y-auto bg-[#FAF7F2] border-b border-[#132E24]/12 shadow-2xl"
          >
            <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
              <div className="flex items-center gap-4 border-b border-[#132E24]/20 pb-4">
                <Search className="h-5 w-5 text-[#132E24] shrink-0" />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by product name, flavour, or ingredient (e.g. Glutathione, ACV, Zinc)…"
                  className="w-full bg-transparent font-display text-xl sm:text-3xl text-[#132E24] placeholder:text-[#5A615D]/55 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#132E24]/12 text-[#132E24] hover:bg-[#132E24] hover:text-[#FAF7F2] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Quick Terms */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#5A615D] mr-1">
                  Popular:
                </span>
                {QUICK_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full border border-[#132E24]/15 bg-[#F3EDE2] px-3 py-1 text-xs text-[#132E24] hover:border-[#132E24] transition-colors cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Results */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#5A615D]">
                    {results.length} {results.length === 1 ? 'Formula' : 'Formulas'} Found
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setSearchOpen(false)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#E06319] hover:text-[#C55110]"
                  >
                    Browse Full Catalogue <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>

                {results.length === 0 ? (
                  <p className="py-10 text-center text-sm text-[#5A615D]">
                    No formulas match “{query}”. Try searching for Glutofizz, Slimfizz, Vitamin C, or Magnesium.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {results.map((p) => (
                      <Link
                        key={p.id}
                        to={`/product/${p.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="group flex items-center gap-3.5 rounded-2xl border border-[#132E24]/8 bg-[#F3EDE2]/45 p-3 hover:bg-[#F3EDE2] hover:border-[#132E24]/20 transition-all"
                      >
                        <img
                          src={p.images[0]}
                          alt={p.shortName}
                          className="h-16 w-16 rounded-xl object-cover shrink-0 bg-[#E6DDD0]"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="font-display text-lg leading-tight font-medium text-[#132E24] group-hover:text-[#E06319] transition-colors truncate">
                            {p.shortName}
                          </p>
                          <p className="text-xs text-[#5A615D] truncate">{p.flavour}</p>
                          <div className="mt-1 flex items-baseline gap-2">
                            <span className="text-xs font-semibold text-[#132E24]">
                              {formatPrice(p.price)}
                            </span>
                            <span className="text-[11px] text-[#5A615D] line-through">
                              {formatPrice(p.originalPrice)}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
