import { Link } from 'react-router-dom';
import { Eye, Heart, Plus } from 'lucide-react';
import { WELLNESS_GOALS, formatPrice, type Product } from '@/data/products';
import { useStore } from '@/context/StoreContext';

export function SaveButton({ product }: { product: Product }) {
  const { isWishlisted, toggleWishlist } = useStore();
  const saved = isWishlisted(product.id);
  return (
    <button
      className="circle save" aria-pressed={saved}
      aria-label={saved ? 'Remove ' + product.shortName + ' from wishlist' : 'Save ' + product.shortName + ' to wishlist'}
      onClick={() => toggleWishlist(product)}
    >
      <Heart fill={saved ? 'currentColor' : 'none'} />
    </button>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, openQuickView } = useStore();
  const url = '/product/' + product.slug;
  return (
    <article className="product-card">
      <div className="card-art" style={{ backgroundColor: product.tintBgHex }}>
        <Link to={url} tabIndex={-1} aria-hidden="true">
          <img src={product.images[0]} alt="" loading="lazy" decoding="async" />
        </Link>
        <SaveButton product={product} />
        <button className="circle peek" aria-label={'Quick view ' + product.shortName} onClick={() => openQuickView(product)}>
          <Eye />
        </button>
      </div>
      <div className="card-copy">
        <p>{product.flavour} <span>·</span> {product.tabletCount} tablets</p>
        <h3><Link to={url}>{product.shortName}</Link></h3>
        <p>{WELLNESS_GOALS.find(g => g.slug === product.goal)?.title}</p>
        <div className="row">
          <div><b>{formatPrice(product.price)}</b> <s>{formatPrice(product.originalPrice)}</s></div>
          <button className="circle" onClick={() => addToCart(product)} aria-label={'Add ' + product.shortName + ' to bag'}>
            <Plus />
          </button>
        </div>
      </div>
    </article>
  );
}

export function GoalFilters({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <div className="filters" role="group" aria-label="Filter by goal">
      {[{ slug: 'all', shortTitle: 'All formulas' }, ...WELLNESS_GOALS].map(item => (
        <button className="chip" key={item.slug} aria-pressed={item.slug === value}
          onClick={() => onChange(item.slug)}>{item.shortTitle}</button>
      ))}
    </div>
  );
}
