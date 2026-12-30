import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react';
import { CURRENCY, formatPrice, getProductBySlug } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { Quantity } from './PurchaseOptions';
import { Dialog } from './Dialog';

export function CartDrawer() {
  const store = useStore();
  if (!store.isCartOpen) return null;
  return <Bag />;
}

function Bag() {
  const { cart, cartCount, cartSubtotal, cartSavings, setCartOpen, updateCartQty, removeFromCart } = useStore();
  const [preview, setPreview] = useState(false);
  const close = () => setCartOpen(false);
  const remaining = CURRENCY.freeShippingThreshold - cartSubtotal;

  return (
    <Dialog title="Shopping bag" onClose={close} className="bag">
      <h2 className="drawer-title">Your bag ({cartCount})</h2>
      {!cart.length ? (
        <div className="empty">
          <ShoppingBag size={36} />
          <h3>Your bag is empty</h3>
          <Link to="/shop" onClick={close} className="btn">Shop all formulas <ArrowRight size={17} /></Link>
        </div>
      ) : (
        <>
          <div className="shipping">
            {remaining > 0 ? 'Add ' + formatPrice(remaining) + ' for free express shipping.' : 'You’ve unlocked free express shipping.'}
            <div className="meter"><span style={{ transform: 'scaleX(' + Math.min(1, cartSubtotal / CURRENCY.freeShippingThreshold) + ')' }} /></div>
          </div>
          <ul className="drawer-list">
            {cart.map(item => {
              const url = '/product/' + item.slug;
              const packs = getProductBySlug(item.slug)?.isCombo ? 'duo' : 'tube';
              return (
                <li key={item.key}>
                  <Link to={url} onClick={close}><img src={item.image} alt={item.shortName} /></Link>
                  <div>
                    <div className="row">
                      <Link to={url} onClick={close}>{item.shortName}</Link>
                      <button className="icon" onClick={() => removeFromCart(item.key)} aria-label={'Remove ' + item.shortName}><Trash2 size={17} /></button>
                    </div>
                    <small>{item.tubesPerUnit} {packs}{item.tubesPerUnit > 1 && 's'} · {item.isSubscribe ? item.refillFrequency?.split(' (')[0] : 'One-time purchase'}</small>
                    <div className="row">
                      <Quantity value={item.quantity} onChange={delta => updateCartQty(item.key, delta)} />
                      <b>{formatPrice(item.unitTotalPrice * item.quantity)}</b>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="bag-summary">
            <p className="row">Savings <span>{formatPrice(cartSavings)}</span></p>
            <p className="row" aria-live="polite">Subtotal <b>{formatPrice(cartSubtotal)}</b></p>
            <button className="btn" aria-expanded={preview} onClick={() => setPreview(!preview)}>Preview checkout <ArrowRight size={18} /></button>
            {preview && <p role="status">Checkout is a preview. Your bag is saved on this device. No order, payment or subscription has been made.</p>}
          </div>
        </>
      )}
    </Dialog>
  );
}
