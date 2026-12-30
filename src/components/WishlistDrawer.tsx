import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Plus, X } from 'lucide-react';
import { PRODUCTS, formatPrice } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/button';

export function WishlistDrawer() {
  const { wishlist, isWishlistOpen, setWishlistOpen, toggleWishlist, addToCart } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  useEffect(() => {
    if (!isWishlistOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setWishlistOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isWishlistOpen, setWishlistOpen]);

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setWishlistOpen(false)}
            className="fixed inset-0 bg-[#0C1F18]/50 backdrop-blur-xs"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Saved Wishlist"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed inset-y-0 right-0 flex w-full max-w-[420px] flex-col bg-[#FAF7F2] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#132E24]/10 px-6 h-[68px]">
              <div className="flex items-center gap-2.5">
                <Heart className="h-5 w-5 text-[#132E24]" />
                <h2 className="font-display text-2xl font-medium text-[#132E24]">
                  Saved Formulas
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setWishlistOpen(false)}
                aria-label="Close wishlist"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#132E24] hover:bg-[#132E24]/8 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {savedProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EDE2] text-[#132E24]/45 mb-4">
                    <Heart className="h-7 w-7 stroke-[1.5]" />
                  </div>
                  <p className="font-display text-2xl text-[#132E24]">No saved items yet</p>
                  <p className="mt-1.5 text-sm text-[#5A615D] max-w-[260px]">
                    Tap the heart icon on any formula to bookmark it for your routine.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {savedProducts.map((p) => (
                    <li
                      key={p.id}
                      className="flex gap-4 rounded-2xl border border-[#132E24]/8 bg-[#F3EDE2]/45 p-3"
                    >
                      <Link
                        to={`/product/${p.slug}`}
                        onClick={() => setWishlistOpen(false)}
                        className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#E6DDD0]"
                      >
                        <img
                          src={p.images[0]}
                          alt={p.shortName}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${p.slug}`}
                            onClick={() => setWishlistOpen(false)}
                            className="font-display text-lg font-medium text-[#132E24] hover:text-[#E06319]"
                          >
                            {p.shortName}
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleWishlist(p)}
                            className="text-xs text-[#5A615D] hover:text-[#B6332D] cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                        <p className="text-[11px] text-[#5A615D]">{p.flavour}</p>
                        <div className="mt-auto pt-2 flex items-center justify-between">
                          <span className="text-sm font-semibold text-[#132E24]">
                            {formatPrice(p.price)}
                          </span>
                          <Button
                            size="sm"
                            onClick={() => {
                              setWishlistOpen(false);
                              addToCart(p);
                            }}
                          >
                            <Plus className="h-3.5 w-3.5" /> Add
                          </Button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
