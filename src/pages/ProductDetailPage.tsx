import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Box,
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import {
  COURSE_OPTIONS,
  PRODUCTS,
  REFILL_FREQUENCIES,
  calculateUnitPrice,
  formatPrice,
  getProductBySlug,
} from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { ProductCard } from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const Tube3DViewer = lazy(() =>
  import('@/components/Tube3DViewer').then((m) => ({ default: m.Tube3DViewer }))
);

type TabKey = 'ingredients' | 'usage' | 'details';

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [show3D, setShow3D] = useState(false);
  const [courseIdx, setCourseIdx] = useState(0);
  const [isSubscribe, setIsSubscribe] = useState(false);
  const [frequency, setFrequency] = useState<string>(REFILL_FREQUENCIES[1]);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<TabKey>('ingredients');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setActiveImage(0);
    setShow3D(false);
    setCourseIdx(0);
    setIsSubscribe(false);
    setQty(1);
    setTab('ingredients');
    setOpenFaq(0);
  }, [slug]);

  if (!product) {
    return (
      <div className="mx-auto max-w-[900px] px-4 py-24 text-center">
        <h1 className="font-display text-4xl text-[#132E24]">Formula not found</h1>
        <p className="mt-2 text-sm text-[#5A615D]">
          That product link doesn’t match our current WellHealth catalogue.
        </p>
        <Link to="/shop" className="mt-6 inline-block">
          <Button>Browse All Formulas</Button>
        </Link>
      </div>
    );
  }

  const course = COURSE_OPTIONS[courseIdx];
  const { totalPrice, savingsVsBase } = calculateUnitPrice(
    product.price,
    course,
    isSubscribe
  );
  const saved = isWishlisted(product.id);
  const related = PRODUCTS.filter((p) => product.relatedSlugs.includes(p.slug));
  const gallery = product.images;

  const isDarkStory =
    product.storyVariant === 'evening-calm' ||
    product.storyVariant === 'duo-rhythm' ||
    product.storyVariant === 'rapid-hydration';

  return (
    <div className="pb-20">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-6 pb-4">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#5A615D] hover:text-[#132E24] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Shop
        </Link>
      </div>

      {/* Main Product Fold */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Gallery Column */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative">
              {show3D ? (
                <Suspense
                  fallback={
                    <div className="flex aspect-square items-center justify-center rounded-3xl bg-[#F3EDE2] text-sm text-[#5A615D]">
                      Loading interactive 3D tube…
                    </div>
                  }
                >
                  <Tube3DViewer product={product} className="aspect-square w-full" />
                </Suspense>
              ) : (
                <div
                  className="overflow-hidden rounded-3xl border border-[#132E24]/10 aspect-square"
                  style={{ backgroundColor: product.tintBgHex }}
                >
                  <motion.img
                    key={gallery[activeImage]}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35 }}
                    src={gallery[activeImage]}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              <button
                type="button"
                onClick={() => setShow3D((v) => !v)}
                className={cn(
                  'absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.1em] transition-all cursor-pointer shadow-sm',
                  show3D
                    ? 'border-[#132E24] bg-[#132E24] text-[#FAF7F2]'
                    : 'border-[#132E24]/15 bg-[#FAF7F2]/94 text-[#132E24] hover:border-[#132E24]'
                )}
              >
                <Box className="h-3.5 w-3.5" />
                {show3D ? 'Gallery' : '3D Tube View'}
              </button>
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => {
                      setShow3D(false);
                      setActiveImage(idx);
                    }}
                    className={cn(
                      'relative h-20 w-20 overflow-hidden rounded-xl border-2 transition-all cursor-pointer bg-[#F3EDE2]',
                      !show3D && idx === activeImage
                        ? 'border-[#132E24]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    )}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                    {idx > 0 && (
                      <span className="absolute inset-x-0 bottom-0 bg-[#132E24]/80 py-0.5 text-[9px] text-[#FAF7F2] uppercase tracking-wider">
                        Original
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Purchase Column */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[#5A615D]">
                <span>{product.stagingCategory}</span>
                <span>&bull;</span>
                <span>SKU {product.sku}</span>
              </div>
              <h1 className="mt-2 font-display text-[36px] sm:text-[46px] leading-[1.05] font-normal text-[#132E24]">
                {product.name}
              </h1>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5A615D]">
                {product.description}
              </p>
            </div>

            {/* Pricing */}
            <div className="flex flex-wrap items-baseline gap-3 pb-5 border-b border-[#132E24]/10">
              <span className="font-display text-4xl font-medium text-[#132E24]">
                {formatPrice(totalPrice * qty)}
              </span>
              <span className="text-base text-[#5A615D] line-through">
                {formatPrice(product.originalPrice * course.tubes * qty)}
              </span>
              {savingsVsBase > 0 && (
                <span className="rounded-full bg-[#E7EDE6] px-3 py-1 text-xs font-medium text-[#132E24]">
                  Extra Course Savings: {formatPrice(savingsVsBase * qty)}
                </span>
              )}
              <p className="w-full text-xs text-[#5A615D]">
                {product.flavour} &bull; {product.netContents} per pack &bull;{' '}
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </p>
            </div>

            {/* Course Selector */}
            <div className="space-y-3">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#132E24]">
                1. Choose Your Wellness Course
              </p>
              <div className="grid grid-cols-3 gap-2.5">
                {COURSE_OPTIONS.map((opt, idx) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setCourseIdx(idx)}
                    className={cn(
                      'relative rounded-2xl border p-3 text-left transition-all cursor-pointer',
                      idx === courseIdx
                        ? 'border-[#132E24] bg-[#132E24] text-[#FAF7F2]'
                        : 'border-[#132E24]/14 bg-[#F3EDE2]/55 text-[#132E24] hover:border-[#132E24]/40'
                    )}
                  >
                    {opt.badge && (
                      <span
                        className={cn(
                          'inline-block rounded-full px-2 py-0.5 text-[9px] font-medium uppercase tracking-wider mb-1',
                          idx === courseIdx
                            ? 'bg-[#E06319] text-[#FAF7F2]'
                            : 'bg-[#E6DDD0] text-[#132E24]'
                        )}
                      >
                        {opt.discountPercent > 0 ? `-${opt.discountPercent}%` : opt.badge}
                      </span>
                    )}
                    <p className="text-sm font-medium">{opt.label}</p>
                    <p
                      className={cn(
                        'text-[11px] mt-0.5',
                        idx === courseIdx ? 'text-[#FAF7F2]/75' : 'text-[#5A615D]'
                      )}
                    >
                      {opt.subtitle}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Purchase Frequency */}
            <div className="space-y-2.5">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#132E24]">
                2. Purchase Option
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsSubscribe(false)}
                  className={cn(
                    'rounded-2xl border p-3.5 text-left transition-all cursor-pointer',
                    !isSubscribe
                      ? 'border-[#132E24] bg-[#FAF7F2] ring-1 ring-[#132E24]'
                      : 'border-[#132E24]/14 bg-[#F3EDE2]/45 hover:border-[#132E24]/35'
                  )}
                >
                  <p className="text-sm font-medium text-[#132E24]">One-Time Purchase</p>
                  <p className="text-xs text-[#5A615D] mt-0.5">Standard single order</p>
                </button>
                <button
                  type="button"
                  onClick={() => setIsSubscribe(true)}
                  className={cn(
                    'rounded-2xl border p-3.5 text-left transition-all cursor-pointer',
                    isSubscribe
                      ? 'border-[#E06319] bg-[#FDF0E6] ring-1 ring-[#E06319]'
                      : 'border-[#132E24]/14 bg-[#F3EDE2]/45 hover:border-[#132E24]/35'
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    <RefreshCw className="h-3.5 w-3.5 text-[#E06319]" />
                    <p className="text-sm font-medium text-[#132E24]">Subscribe &amp; Save</p>
                  </div>
                  <p className="text-xs text-[#5A615D] mt-0.5">Extra 12% off auto-refill</p>
                </button>
              </div>

              <AnimatePresence>
                {isSubscribe && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden pt-1"
                  >
                    <select
                      value={frequency}
                      onChange={(e) => setFrequency(e.target.value)}
                      aria-label="Refill delivery frequency"
                      className="h-11 w-full rounded-xl border border-[#E06319]/40 bg-[#FAF7F2] px-4 text-sm text-[#132E24] focus:border-[#E06319] focus:outline-none"
                    >
                      {REFILL_FREQUENCIES.map((freq) => (
                        <option key={freq} value={freq}>
                          {freq}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Qty + Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex h-12 items-center rounded-full border border-[#132E24]/20 bg-[#FAF7F2]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-full w-10 items-center justify-center text-[#132E24] cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center text-sm font-medium text-[#132E24]">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  className="flex h-full w-10 items-center justify-center text-[#132E24] cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                size="lg"
                className="flex-1 h-12"
                onClick={() =>
                  addToCart(product, {
                    course,
                    isSubscribe,
                    refillFrequency: frequency,
                    quantity: qty,
                  })
                }
              >
                Add to Bag — {formatPrice(totalPrice * qty)}
              </Button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
                className={cn(
                  'inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer',
                  saved
                    ? 'border-[#132E24] bg-[#132E24] text-[#FAF7F2]'
                    : 'border-[#132E24]/20 text-[#132E24] hover:border-[#132E24]'
                )}
              >
                <Heart className={cn('h-5 w-5', saved && 'fill-current')} />
              </button>
            </div>

            <Button
              variant="citrus"
              size="lg"
              className="w-full h-12"
              onClick={() =>
                addToCart(product, {
                  course,
                  isSubscribe,
                  refillFrequency: frequency,
                  quantity: qty,
                  openDrawer: true,
                })
              }
            >
              Buy Now (Opens Bag Preview)
            </Button>

            {/* Reassurance strip */}
            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[#5A615D]">
              <div className="flex items-center gap-2 rounded-xl bg-[#F3EDE2]/70 p-3">
                <Truck className="h-4 w-4 text-[#132E24] shrink-0" />
                <span>Free Express Delivery above ₹999</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-[#F3EDE2]/70 p-3">
                <ShieldCheck className="h-4 w-4 text-[#132E24] shrink-0" />
                <span>Clean-Label Effervescent Tubes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product-Specific Storytelling Band */}
      <section
        className={cn(
          'py-16 sm:py-22 border-y',
          isDarkStory
            ? 'bg-[#132E24] text-[#FAF7F2] border-[#132E24]'
            : 'bg-[#F3EDE2] text-[#132E24] border-[#132E24]/10'
        )}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p
              className={cn(
                'text-[11px] font-medium uppercase tracking-[0.18em]',
                isDarkStory ? 'text-[#F3D8BE]' : 'text-[#E06319]'
              )}
            >
              Formulation Story &bull; {product.shortName}
            </p>
            <h2 className="mt-2 font-display text-[36px] sm:text-[48px] leading-[1.05]">
              {product.storyHeadline}
            </h2>
            <p
              className={cn(
                'mt-3 text-[15px] leading-relaxed',
                isDarkStory ? 'text-[#FAF7F2]/75' : 'text-[#5A615D]'
              )}
            >
              {product.storyCopy}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {product.storyPoints.map((pt, i) => (
              <div
                key={pt.title}
                className={cn(
                  'rounded-2xl border p-6',
                  isDarkStory
                    ? 'border-[#FAF7F2]/14 bg-[#FAF7F2]/5'
                    : 'border-[#132E24]/10 bg-[#FAF7F2]'
                )}
              >
                <span
                  className={cn(
                    'font-display text-2xl',
                    isDarkStory ? 'text-[#E06319]' : 'text-[#E06319]'
                  )}
                >
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-2xl">{pt.title}</h3>
                <p
                  className={cn(
                    'mt-2 text-sm leading-relaxed',
                    isDarkStory ? 'text-[#FAF7F2]/75' : 'text-[#5A615D]'
                  )}
                >
                  {pt.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs: Ingredients / How to Use / Product Information */}
      <section className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-10 py-16">
        <div className="flex flex-wrap gap-2 border-b border-[#132E24]/12 pb-4 mb-8">
          {(
            [
              { id: 'ingredients', label: 'Ingredients & Highlights' },
              { id: 'usage', label: 'How to Use' },
              { id: 'details', label: 'Product Information' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                'rounded-full px-5 py-2 text-xs font-medium uppercase tracking-[0.1em] transition-all cursor-pointer',
                tab === t.id
                  ? 'bg-[#132E24] text-[#FAF7F2]'
                  : 'bg-[#F3EDE2] text-[#132E24] hover:bg-[#E6DDD0]'
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl border border-[#132E24]/10 bg-[#F3EDE2]/45 p-6 sm:p-9"
          >
            {tab === 'ingredients' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-display text-2xl text-[#132E24] mb-4">
                    Key Ingredients (Per Label)
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#1E2220]">
                    {product.ingredients.map((ing) => (
                      <li key={ing} className="flex items-start gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#E06319] mt-2 shrink-0" />
                        <span>{ing}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-display text-2xl text-[#132E24] mb-4">
                    Intended Support
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#5A615D]">
                    {product.targetedSupport.map((s) => (
                      <li key={s} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-[#1B3B2F] shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {tab === 'usage' && (
              <div className="space-y-4">
                <h3 className="font-display text-2xl text-[#132E24]">Suggested Daily Use</h3>
                <p className="text-[15px] leading-relaxed text-[#1E2220] max-w-2xl">
                  {product.howToUse}
                </p>
                <p className="text-xs text-[#5A615D] pt-2 border-t border-[#132E24]/10">
                  Nutraceutical / Health Supplement: Not for medicinal use. Consult a healthcare professional if pregnant, nursing, or under medication.
                </p>
              </div>
            )}

            {tab === 'details' && (
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-10 text-sm">
                <div className="border-b border-[#132E24]/10 pb-3">
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-[#5A615D]">SKU</dt>
                  <dd className="mt-1 font-medium text-[#132E24]">{product.sku}</dd>
                </div>
                <div className="border-b border-[#132E24]/10 pb-3">
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-[#5A615D]">Flavour</dt>
                  <dd className="mt-1 font-medium text-[#132E24]">{product.flavour}</dd>
                </div>
                <div className="border-b border-[#132E24]/10 pb-3">
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-[#5A615D]">Net Contents</dt>
                  <dd className="mt-1 font-medium text-[#132E24]">{product.netContents}</dd>
                </div>
                <div className="border-b border-[#132E24]/10 pb-3">
                  <dt className="text-[11px] uppercase tracking-[0.14em] text-[#5A615D]">Clean Label</dt>
                  <dd className="mt-1 font-medium text-[#132E24]">
                    {product.cleanLabelNotes.join(' • ')}
                  </dd>
                </div>
              </dl>
            )}
          </motion.div>
        </AnimatePresence>

        {/* FAQs */}
        <div className="mt-16">
          <h2 className="font-display text-3xl sm:text-4xl text-[#132E24] mb-6">
            Frequently Asked Questions
          </h2>
          <div className="divide-y divide-[#132E24]/12 border-t border-b border-[#132E24]/12">
            {product.faqs.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <span className="font-medium text-[15px] text-[#132E24]">{faq.q}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-[#5A615D] transition-transform duration-200',
                        open && 'rotate-180'
                      )}
                    />
                  </button>
                  <AnimatePresence>
                    {open && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-sm leading-relaxed text-[#5A615D] max-w-2xl">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 pt-6">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-3xl sm:text-4xl text-[#132E24]">
            Pair With Your Routine
          </h2>
          <Link
            to="/shop"
            className="text-xs font-medium uppercase tracking-[0.12em] text-[#E06319]"
          >
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((r, i) => (
            <ProductCard key={r.id} product={r} index={i} />
          ))}
        </div>
      </section>
    </div>
  );
}
