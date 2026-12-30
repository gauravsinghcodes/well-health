import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Eye, Heart, Plus, ArrowUpRight } from 'lucide-react';
import { type Product, formatPrice } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { cn } from '@/lib/utils';

export function ProductCard({
  product,
  index = 0,
  compact = false,
}: {
  product: Product;
  index?: number;
  compact?: boolean;
}) {
  const { addToCart, toggleWishlist, isWishlisted, openQuickView } = useStore();
  const saved = isWishlisted(product.id);
  const discountPct = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col"
    >
      {/* Image Stage */}
      <div
        className="relative aspect-square w-full overflow-hidden rounded-2xl border border-[#132E24]/8 transition-colors duration-300 group-hover:border-[#132E24]/20"
        style={{ backgroundColor: product.tintBgHex }}
      >
        <Link
          to={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isCombo ? (
            <span className="rounded-full bg-[#132E24] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[#FAF7F2]">
              Duo Value
            </span>
          ) : (
            <span className="rounded-full bg-[#FAF7F2]/92 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-[#132E24] backdrop-blur-xs">
              {discountPct}% Off
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          aria-label={saved ? `Remove ${product.shortName} from wishlist` : `Save ${product.shortName} to wishlist`}
          className={cn(
            'absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer',
            saved
              ? 'border-[#132E24] bg-[#132E24] text-[#FAF7F2]'
              : 'border-[#132E24]/12 bg-[#FAF7F2]/90 text-[#132E24] hover:bg-[#132E24] hover:text-[#FAF7F2]'
          )}
        >
          <Heart className={cn('h-4 w-4', saved && 'fill-current')} />
        </button>

        {/* Quick Actions Bar (Desktop Hover / Always subtle on mobile) */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 transition-all duration-300 lg:translate-y-3 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#132E24] px-3 text-xs font-medium tracking-wide text-[#FAF7F2] hover:bg-[#E06319] transition-colors shadow-md cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            Add to Bag
          </button>
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.shortName}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#132E24]/12 bg-[#FAF7F2]/95 text-[#132E24] hover:border-[#132E24] hover:bg-[#F3EDE2] transition-colors shadow-md cursor-pointer"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.1em] text-[#5A615D]">
          <span className="truncate">{product.flavour}</span>
          <span className="shrink-0">{product.tabletCount} Tabs</span>
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="mt-1.5 flex items-start justify-between gap-2 group/title"
        >
          <h3 className="font-display text-[22px] leading-[1.15] font-medium text-[#132E24] group-hover/title:text-[#E06319] transition-colors">
            {product.shortName}
          </h3>
          <ArrowUpRight className="h-4 w-4 mt-1 shrink-0 text-[#5A615D] opacity-0 -translate-x-1 transition-all group-hover/title:opacity-100 group-hover/title:translate-x-0 group-hover/title:text-[#E06319]" />
        </Link>

        {!compact && (
          <p className="mt-1 text-[13px] leading-relaxed text-[#5A615D] line-clamp-2">
            {product.tagline} — {product.ingredients.slice(0, 3).join(', ')}
            {product.ingredients.length > 3 ? ' & more' : ''}
          </p>
        )}

        <div className="mt-auto pt-3 flex items-baseline justify-between border-t border-[#132E24]/8">
          <div className="flex items-baseline gap-2">
            <span className="text-[15px] font-semibold text-[#132E24]">
              {formatPrice(product.price)}
            </span>
            <span className="text-xs text-[#5A615D] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          </div>
          <Link
            to={`/product/${product.slug}`}
            className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#132E24]/75 hover:text-[#E06319] transition-colors"
          >
            View
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
