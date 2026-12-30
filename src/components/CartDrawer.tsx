import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Info, Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { CURRENCY, formatPrice } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { Button } from '@/components/ui/button';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartSavings,
    isCartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
  } = useStore();
  const [showPitchNote, setShowPitchNote] = useState(false);

  useEffect(() => {
    if (!isCartOpen) {
      setShowPitchNote(false);
      return;
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isCartOpen, setCartOpen]);

  const remainingForFreeShip = Math.max(0, CURRENCY.freeShippingThreshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / CURRENCY.freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-[#0C1F18]/50 backdrop-blur-xs"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="fixed inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-[#FAF7F2] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#132E24]/10 px-6 h-[68px]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#132E24]" />
                <h2 className="font-display text-2xl font-medium text-[#132E24]">
                  Your Bag
                </h2>
                <span className="rounded-full bg-[#E6DDD0] px-2 py-0.5 text-xs font-medium text-[#132E24]">
                  {cartCount}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close shopping bag"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#132E24] hover:bg-[#132E24]/8 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free shipping meter */}
            <div className="border-b border-[#132E24]/8 bg-[#F3EDE2]/75 px-6 py-3.5">
              <p className="text-xs text-[#132E24]">
                {remainingForFreeShip > 0 ? (
                  <>
                    Add <span className="font-semibold">{formatPrice(remainingForFreeShip)}</span> more to unlock complimentary express shipping.
                  </>
                ) : (
                  <span className="font-medium text-[#1B3B2F]">
                    You’ve unlocked complimentary express shipping.
                  </span>
                )}
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#132E24]/10">
                <motion.div
                  className="h-full rounded-full bg-[#E06319]"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EDE2] text-[#132E24]/45 mb-4">
                    <ShoppingBag className="h-7 w-7 stroke-[1.5]" />
                  </div>
                  <p className="font-display text-2xl text-[#132E24]">
                    Your ritual bag is empty
                  </p>
                  <p className="mt-1.5 text-sm text-[#5A615D] max-w-[260px]">
                    Explore effervescent formulations tailored for skin, gut health, immunity, hydration, and calm.
                  </p>
                  <Link to="/shop" onClick={() => setCartOpen(false)} className="mt-6">
                    <Button>
                      Explore Collection <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              ) : (
                <ul className="space-y-4">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.li
                        key={item.key}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex gap-4 rounded-2xl border border-[#132E24]/8 bg-[#F3EDE2]/45 p-3"
                      >
                        <Link
                          to={`/product/${item.slug}`}
                          onClick={() => setCartOpen(false)}
                          className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#E6DDD0]"
                        >
                          <img
                            src={item.image}
                            alt={item.shortName}
                            className="h-full w-full object-cover"
                          />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              to={`/product/${item.slug}`}
                              onClick={() => setCartOpen(false)}
                              className="font-display text-lg leading-tight font-medium text-[#132E24] hover:text-[#E06319]"
                            >
                              {item.shortName}
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.key)}
                              aria-label={`Remove ${item.shortName}`}
                              className="text-[#5A615D] hover:text-[#B6332D] transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#5A615D] mt-0.5">
                            {item.flavour} &bull; {item.courseLabel}
                            {item.isSubscribe ? ' • Auto-Refill (-12%)' : ''}
                          </p>
                          <div className="mt-auto pt-2.5 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-full border border-[#132E24]/15 bg-[#FAF7F2]">
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.key, -1)}
                                aria-label="Decrease quantity"
                                className="flex h-7 w-7 items-center justify-center text-[#132E24] hover:bg-[#132E24]/6 rounded-l-full cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="w-7 text-center text-xs font-medium text-[#132E24]">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateCartQty(item.key, 1)}
                                aria-label="Increase quantity"
                                className="flex h-7 w-7 items-center justify-center text-[#132E24] hover:bg-[#132E24]/6 rounded-r-full cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold text-[#132E24]">
                              {formatPrice(item.unitTotalPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-[#132E24]/10 bg-[#F3EDE2]/60 px-6 py-5 space-y-3">
                {cartSavings > 0 && (
                  <div className="flex items-center justify-between text-xs text-[#1B3B2F]">
                    <span>Savings vs MRP</span>
                    <span className="font-medium">−{formatPrice(cartSavings)}</span>
                  </div>
                )}
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-medium text-[#1E2220]">Subtotal</span>
                  <span className="font-display text-2xl font-medium text-[#132E24]">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                <p className="text-[11px] text-[#5A615D]">
                  Taxes and shipping calculated during live checkout integration.
                </p>

                <Button
                  size="lg"
                  className="w-full"
                  onClick={() => setShowPitchNote((s) => !s)}
                >
                  Checkout Integration Preview
                </Button>

                <AnimatePresence>
                  {showPitchNote && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-1 flex gap-2.5 rounded-xl border border-[#132E24]/12 bg-[#FAF7F2] p-3 text-xs leading-relaxed text-[#5A615D]">
                        <Info className="h-4 w-4 shrink-0 text-[#E06319] mt-0.5" />
                        <span>
                          <strong className="font-medium text-[#132E24]">
                            Frontend Pitch Preview:
                          </strong>{' '}
                          No payment gateway or backend is connected in this demo. Your bag is saved locally in your browser via LocalStorage.
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
