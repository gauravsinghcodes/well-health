import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal } from 'lucide-react';
import { PRODUCTS, WELLNESS_GOALS, matchesProduct, formatPrice } from '@/data/products';
import { GoalFilters, ProductCard } from '@/components/ProductCard';
import { useEntrance } from '@/lib/gsap';

const MAX_PRICE = 1000;

export function ShopPage() {
  const [params, setParams] = useSearchParams();
  const [showPrice, setShowPrice] = useState(false);
  const ref = useEntrance<HTMLDivElement>();
  const goal = WELLNESS_GOALS.find(g => g.slug === params.get('goal'))?.slug ?? 'all';
  const query = params.get('q') || '';
  const sort = params.get('sort') || 'featured';
  const price = Number(params.get('price')) || MAX_PRICE;

  function filter(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }

  const results = PRODUCTS.filter(p =>
    (goal === 'all' || p.goal === goal) && p.price <= price && matchesProduct(p, query)
  );
  if (sort === 'popularity') results.sort((a, b) => a.bestsellerRank - b.bestsellerRank);
  if (sort === 'price-asc') results.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') results.sort((a, b) => b.price - a.price);

  return (
    <div className="wrap section catalog">
      <div ref={ref} className="row section-heading">
        <h1>Shop the range</h1>
        <label className="search-field">
          <Search size={20} />
          <input type="search" placeholder="Search the range" aria-label="Search the catalog"
            value={query} onChange={e => filter('q', e.target.value)} />
        </label>
      </div>
      <GoalFilters value={goal} onChange={slug => filter('goal', slug === 'all' ? '' : slug)} />
      <div className="tools row">
        <span aria-live="polite">{results.length} {results.length === 1 ? 'product' : 'products'}</span>
        <button aria-expanded={showPrice} onClick={() => setShowPrice(!showPrice)}>
          <SlidersHorizontal size={16} /> {price < MAX_PRICE ? 'Up to ' + formatPrice(price) : 'Price'}
        </button>
        <select value={sort} onChange={e => filter('sort', e.target.value)} aria-label="Sort products">
          <option value="featured">Featured</option>
          <option value="popularity">Most popular</option>
          <option value="price-asc">Price low to high</option>
          <option value="price-desc">Price high to low</option>
        </select>
      </div>
      {showPrice && (
        <div className="price-filter">
          Up to {formatPrice(price)}
          <input type="range" min={100} max={MAX_PRICE} step={10} value={price} aria-label="Maximum price"
            onChange={e => filter('price', e.target.value)} />
          <button onClick={() => filter('price', '')}>Reset price</button>
        </div>
      )}
      {results.length ? (
        <div className="product-grid">{results.map(p => <ProductCard key={p.id} product={p} />)}</div>
      ) : (
        <div className="empty">
          <h2>No matches</h2>
          <p>Try another flavour or adjust the filters.</p>
          <button className="btn" onClick={() => setParams({}, { replace: true })}>Clear all filters</button>
        </div>
      )}
    </div>
  );
}
