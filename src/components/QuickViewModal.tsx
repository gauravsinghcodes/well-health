import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Minus, Plus, X, ArrowRight } from 'lucide-react';
import {
  COURSE_OPTIONS,
  calculateUnitPrice,
  formatPrice,
} from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart, toggleWishlist, isWishlisted } =
    useStore();
  const [courseIdx, setCourseIdx] = useState(0);
  const [isSubscribe, setIsSubscribe] = useState(false);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!quickViewProduct) return;
    setCourseIdx(0);
    setIsSubscribe(false);
    setQty(1);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [quickViewProduct, closeQuickView]);

  return (
    <AnimatePresence>
      {quickViewProduct && (() => {
        const course = COURSE_OPTIONS[courseIdx];
        const { totalPrice, savingsVsBase } = calculateUnitPrice(
          quickViewProduct.price,
          course,
          isSubscribe
        );
        const saved = isWishlisted(quickViewProduct.id);

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeQuickView}
              className="fixed inset-0 bg-[#0C1F18]/60 backdrop-blur-xs"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Quick view ${quickViewProduct.name}`}
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 grid w-full max-w-[880px] max-h-[90vh] overflow-y-auto grid-cols-1 md:grid-cols-2 rounded-3xl bg-[#FAF7F2] shadow-2xl border border-[#132E24]/10"
            >
              <button
                type="button"
                onClick={closeQuickView}
                aria-label="Close quick view"
                className="absolute right-4 top-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7F2]/90 text-[#132E24] border border-[#132E24]/12 hover:bg-[#132E24] hover:text-[#FAF7F2] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Image */}
              <div
                className="aspect-square md:aspect-auto md:min-h-[480px] overflow-hidden"
                style={{ backgroundColor: quickViewProduct.tintBgHex }}
              >
                <img
                  src={quickViewProduct.images[0]}
                  alt={quickViewProduct.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Details */}
              <div className="flex flex-col p-6 sm:p-8">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#5A615D]">
                  {quickViewProduct.flavour} &bull; {quickViewProduct.netContents}
                </p>
                <h2 className="mt-1.5 font-display text-3xl leading-[1.1] font-medium text-[#132E24]">
                  {quickViewProduct.shortName}
                </h2>
                <p className="mt-2 text-sm text-[#5A615D] leading-relaxed">
                  {quickViewProduct.shortDescription}
                </p>

                <div className="mt-4 flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-medium text-[#132E24]">
                    {formatPrice(totalPrice * qty)}
                  </span>
                  <span className="text-sm text-[#5A615D] line-through">
                    {formatPrice(quickViewProduct.originalPrice * course.tubes * qty)}
                  </span>
                  {savingsVsBase > 0 && (
                    <span className="rounded-full bg-[#E7EDE6] px-2.5 py-0.5 text-[11px] font-medium text-[#132E24]">
                      Save {formatPrice(savingsVsBase * qty)}
                    </span>
                  )}
                </div>

                {/* Course selector */}
                <div className="mt-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#5A615D] mb-2">
                    Select Course
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {COURSE_OPTIONS.map((opt, idx) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCourseIdx(idx)}
                        className={cn(
                          'rounded-xl border px-2.5 py-2 text-center transition-all cursor-pointer',
                          idx === courseIdx
                            ? 'border-[#132E24] bg-[#132E24] text-[#FAF7F2]'
                            : 'border-[#132E24]/15 bg-[#F3EDE2]/60 text-[#132E24] hover:border-[#132E24]/40'
                        )}
                      >
                        <p className="text-xs font-medium">{opt.tubes} Tube{opt.tubes > 1 ? 's' : ''}</p>
                        <p className={cn('text-[10px]', idx === courseIdx ? 'text-[#FAF7F2]/75' : 'text-[#5A615D]')}>
                          {opt.discountPercent > 0 ? `-${opt.discountPercent}%` : '20 Days'}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Subscribe toggle */}
                <button
                  type="button"
                  onClick={() => setIsSubscribe((s) => !s)}
                  className={cn(
                    'mt-3 flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer',
                    isSubscribe
                      ? 'border-[#E06319] bg-[#FDF0E6]'
                      : 'border-[#132E24]/12 bg-[#F3EDE2]/45 hover:border-[#132E24]/30'
                  )}
                >
                  <div>
                    <p className="text-xs font-medium text-[#132E24]">Subscribe &amp; Save</p>
                    <p className="text-[11px] text-[#5A615D]">Extra 12% off on recurring refills</p>
                  </div>
                  <span
                    className={cn(
                      'h-4 w-4 rounded-full border-2 flex items-center justify-center',
                      isSubscribe ? 'border-[#E06319] bg-[#E06319]' : 'border-[#132E24]/30'
                    )}
                  >
                    {isSubscribe && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </span>
                </button>

                {/* Qty + CTA */}
                <div className="mt-6 flex items-center gap-2.5">
                  <div className="inline-flex h-11 items-center rounded-full border border-[#132E24]/18 bg-[#FAF7F2]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="flex h-full w-9 items-center justify-center text-[#132E24] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-7 text-center text-sm font-medium text-[#132E24]">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="flex h-full w-9 items-center justify-center text-[#132E24] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <Button
                    className="flex-1"
                    onClick={() => {
                      addToCart(quickViewProduct, { course, isSubscribe, quantity: qty });
                      closeQuickView();
                    }}
                  >
                    Add to Bag
                  </Button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(quickViewProduct)}
                    aria-label="Toggle wishlist"
                    className={cn(
                      'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer',
                      saved
                        ? 'border-[#132E24] bg-[#132E24] text-[#FAF7F2]'
                        : 'border-[#132E24]/18 text-[#132E24] hover:border-[#132E24]'
                    )}
                  >
                    <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
                  </button>
                </div>

                <Link
                  to={`/product/${quickViewProduct.slug}`}
                  onClick={closeQuickView}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.1em] text-[#132E24] hover:text-[#E06319] transition-colors"
                >
                  View Full Formula Details <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        );
      })()}
    </AnimatePresence>
  );
}
