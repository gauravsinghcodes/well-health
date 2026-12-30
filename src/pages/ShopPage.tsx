import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  PRODUCTS,
  WELLNESS_GOALS,
  type WellnessGoalSlug,
  formatPrice,
} from '@/data/products';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type SortKey = 'featured' | 'popularity' | 'price-asc' | 'price-desc';

const MAX_CATALOG_PRICE = 1000;

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialGoal = (searchParams.get('goal') as WellnessGoalSlug | null) ?? 'all';

  const [activeGoal, setActiveGoal] = useState<WellnessGoalSlug | 'all'>(initialGoal);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(MAX_CATALOG_PRICE);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const paramGoal = (searchParams.get('goal') as WellnessGoalSlug | null) ?? 'all';
    setActiveGoal(paramGoal);
  }, [searchParams]);

  useEffect(() => {
    if (!mobileFilterOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileFilterOpen]);

  const handleGoalChange = (goal: WellnessGoalSlug | 'all') => {
    setActiveGoal(goal);
    if (goal === 'all') {
      searchParams.delete('goal');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ goal }, { replace: true });
    }
  };

  const clearFilters = () => {
    setQuery('');
    setSort('featured');
    setMaxPrice(MAX_CATALOG_PRICE);
    handleGoalChange('all');
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (activeGoal !== 'all' && p.goal !== activeGoal) return false;
      if (p.price > maxPrice) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortName.toLowerCase().includes(q) ||
        p.flavour.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.ingredients.some((i) => i.toLowerCase().includes(q))
      );
    });

    if (sort === 'popularity') {
      list = [...list].sort((a, b) => a.bestsellerRank - b.bestsellerRank);
    } else if (sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [activeGoal, query, sort, maxPrice]);

  const activeFilterCount =
    (activeGoal !== 'all' ? 1 : 0) +
    (query.trim() ? 1 : 0) +
    (maxPrice < MAX_CATALOG_PRICE ? 1 : 0);

  const FilterControls = (
    <div className="space-y-8">
      {/* Wellness Goal Filter */}
      <div>
        <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#5A615D] mb-3.5">
          Wellness Goal
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => handleGoalChange('all')}
            className={cn(
              'flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors cursor-pointer',
              activeGoal === 'all'
                ? 'bg-[#132E24] text-[#FAF7F2] font-medium'
                : 'text-[#1E2220] hover:bg-[#F3EDE2]'
            )}
          >
            <span>All Formulas</span>
            <span className="text-xs opacity-70">{PRODUCTS.length}</span>
          </button>
          {WELLNESS_GOALS.map((goal) => {
            const count = PRODUCTS.filter((p) => p.goal === goal.slug).length;
            const active = activeGoal === goal.slug;
            return (
              <button
                key={goal.slug}
                type="button"
                onClick={() => handleGoalChange(goal.slug)}
                className={cn(
                  'flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm text-left transition-colors cursor-pointer',
                  active
                    ? 'bg-[#132E24] text-[#FAF7F2] font-medium'
                    : 'text-[#1E2220] hover:bg-[#F3EDE2]'
                )}
              >
                <span className="truncate pr-2">{goal.title}</span>
                <span className="text-xs opacity-70 shrink-0">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="border-t border-[#132E24]/10 pt-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-[#5A615D]">
            Max Price
          </h3>
          <span className="text-sm font-medium text-[#132E24]">{formatPrice(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={250}
          max={MAX_CATALOG_PRICE}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Filter by maximum price"
          className="w-full accent-[#132E24] cursor-pointer"
        />
        <div className="mt-1.5 flex justify-between text-[11px] text-[#5A615D]">
          <span>{formatPrice(250)}</span>
          <span>{formatPrice(MAX_CATALOG_PRICE)}</span>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <Button variant="outline" size="sm" onClick={clearFilters} className="w-full">
          Clear All Filters
        </Button>
      )}
    </div>
  );

  const activeGoalLabel =
    activeGoal === 'all'
      ? 'All Effervescent Formulas'
      : WELLNESS_GOALS.find((g) => g.slug === activeGoal)?.title ?? 'Catalogue';

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
      {/* Header */}
      <div className="border-b border-[#132E24]/10 pb-8 mb-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#E06319]">
          WellHealth Collection
        </p>
        <div className="mt-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h1 className="font-display text-[40px] sm:text-[56px] leading-[1.02] font-normal text-[#132E24]">
            {activeGoalLabel}
          </h1>
          <p className="text-sm text-[#5A615D]">
            Showing <strong className="font-medium text-[#132E24]">{filtered.length}</strong> of{' '}
            {PRODUCTS.length} verified formulas
          </p>
        </div>
      </div>

      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#5A615D]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by product name or ingredient (e.g. Collagen, Zinc, ACV)…"
            className="h-11 w-full rounded-full border border-[#132E24]/15 bg-[#FAF7F2] pl-11 pr-4 text-sm text-[#132E24] placeholder:text-[#5A615D]/65 focus:border-[#132E24] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden inline-flex h-11 items-center gap-2 rounded-full border border-[#132E24]/15 bg-[#F3EDE2] px-4 text-sm font-medium text-[#132E24] cursor-pointer"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
          </button>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortKey)}
            aria-label="Sort products"
            className="h-11 flex-1 sm:flex-none rounded-full border border-[#132E24]/15 bg-[#FAF7F2] px-4 pr-8 text-sm text-[#132E24] focus:border-[#132E24] focus:outline-none cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="popularity">Sort: Popularity (Curated)</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-[92px] rounded-2xl border border-[#132E24]/10 bg-[#F3EDE2]/50 p-6">
            {FilterControls}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-[#132E24]/10 bg-[#F3EDE2]/45 py-16 px-6 text-center">
              <p className="font-display text-3xl text-[#132E24]">No matching formulas</p>
              <p className="mt-2 text-sm text-[#5A615D]">
                Try clearing filters or searching another ingredient such as Vitamin C or Biotin.
              </p>
              <Button className="mt-6" onClick={clearFilters}>
                Reset Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-10">
              {filtered.map((p, idx) => (
                <ProductCard key={p.id} product={p} index={idx} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-[#0C1F18]/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed inset-y-0 left-0 flex w-[86vw] max-w-[340px] flex-col bg-[#FAF7F2] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#132E24]/10 px-5 h-[64px]">
                <h2 className="font-display text-2xl text-[#132E24]">Filters</h2>
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filters"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#132E24] hover:bg-[#132E24]/8 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">{FilterControls}</div>
              <div className="border-t border-[#132E24]/10 p-4 bg-[#F3EDE2]">
                <Button className="w-full" onClick={() => setMobileFilterOpen(false)}>
                  View {filtered.length} Formulas
                </Button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
