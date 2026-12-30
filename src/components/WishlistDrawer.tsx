import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import { PRODUCTS, formatPrice } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { Dialog } from './Dialog';
import { SaveButton } from './ProductCard';

export function WishlistDrawer() {
  const { isWishlisted, isWishlistOpen, setWishlistOpen, addToCart } = useStore();
  if (!isWishlistOpen) return null;
  const products = PRODUCTS.filter(p => isWishlisted(p.id));
  const close = () => setWishlistOpen(false);

  return (
    <Dialog title="Wishlist" onClose={close}>
      <h2 className="drawer-title">Wishlist ({products.length})</h2>
      {products.length ? (
        <ul className="drawer-list">
          {products.map(p => (
            <li key={p.slug}>
              <Link to={'/product/' + p.slug} onClick={close}><img src={p.images[0]} alt={p.shortName} /></Link>
              <div>
                <div className="row">
                  <Link to={'/product/' + p.slug} onClick={close}>{p.shortName}</Link>
                  <SaveButton product={p} />
                </div>
                <small>{p.flavour}</small>
                <div className="row">
                  <b>{formatPrice(p.price)}</b>
                  <button className="text-link" onClick={() => { close(); addToCart(p); }}>Add to bag <Plus size={16} /></button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">
          <Heart size={36} />
          <h3>Save your favourites</h3>
          <p>Tap the heart on a formula to keep it here.</p>
          <Link className="btn" to="/shop" onClick={close}>Explore formulas</Link>
        </div>
      )}
    </Dialog>
  );
}
