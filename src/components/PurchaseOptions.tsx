import { useState } from 'react';
import { Minus, Plus, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import {
  COURSE_OPTIONS, REFILL_FREQUENCIES, SUBSCRIBE_DISCOUNT_PERCENT,
  calculateUnitPrice, formatPrice, type Product,
} from '@/data/products';
import { SaveButton } from './ProductCard';

export function Quantity({ value, onChange }: { value: number; onChange: (delta: number) => void }) {
  return (
    <div className="quantity">
      <button aria-label="Decrease quantity" disabled={value === 1} onClick={() => onChange(-1)}><Minus size={16} /></button>
      <span>{value}</span>
      <button aria-label="Increase quantity" onClick={() => onChange(1)}><Plus size={16} /></button>
    </div>
  );
}

export function PurchaseOptions({ product }: { product: Product }) {
  const { addToCart, closeQuickView } = useStore();
  const [course, setCourse] = useState(COURSE_OPTIONS[0]);
  const [isSubscribe, subscribe] = useState(false);
  const [frequency, setFrequency] = useState<string>(REFILL_FREQUENCIES[1]);
  const [qty, setQty] = useState(1);
  const { totalPrice } = calculateUnitPrice(product.price, course, isSubscribe);
  const total = totalPrice * qty;
  const retail = product.originalPrice * course.tubes * qty;

  return (
    <div className="purchase">
      <div className="total" aria-live="polite">
        <b>{formatPrice(total)}</b> <s>{formatPrice(retail)}</s>
        <span>Save {formatPrice(retail - total)}</span>
      </div>
      <fieldset>
        <legend>Choose your pack</legend>
        <div className="pack-options">
          {COURSE_OPTIONS.map(option => (
            <button key={option.id} aria-pressed={option === course} onClick={() => setCourse(option)}>
              {option.tubes} {product.isCombo ? 'duo' : 'tube'}{option.tubes > 1 && 's'}
              <small>{option.discountPercent ? 'Save ' + option.discountPercent + '%' : product.tabletCount + ' tablets'}</small>
            </button>
          ))}
        </div>
      </fieldset>
      <div className="refills">
        <label>
          <input type="checkbox" checked={isSubscribe} onChange={e => subscribe(e.target.checked)} />
          Subscribe and save an extra {SUBSCRIBE_DISCOUNT_PERCENT}%
        </label>
        {isSubscribe && (
          <select aria-label="Refill frequency" value={frequency} onChange={e => setFrequency(e.target.value)}>
            {REFILL_FREQUENCIES.map(item => <option value={item} key={item}>{item.split(' (')[0]}</option>)}
          </select>
        )}
      </div>
      <div className="purchase-actions">
        <Quantity value={qty} onChange={delta => setQty(q => Math.max(1, q + delta))} />
        <button className="btn" onClick={() => {
          closeQuickView();
          addToCart(product, { course, isSubscribe, refillFrequency: frequency, quantity: qty });
        }}>
          <ShoppingBag size={18} /> Add to bag <span className="price">{formatPrice(total)}</span>
        </button>
        <SaveButton product={product} />
      </div>
    </div>
  );
}
