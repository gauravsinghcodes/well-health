import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { WELLNESS_GOALS } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { useEntrance } from '@/lib/gsap';
import { Dialog } from './Dialog';

export function BrandLogo() {
  return (
    <Link to="/" className="brand" aria-label="WellHealth home">
      <img src="/wellhealth.svg" alt="" width="38" height="35" />
      WellHealth
    </Link>
  );
}

const comboPath = '/shop?goal=wellness-combo-packs';

function GoalLinks() {
  return (
    <div className="goal-links">
      {WELLNESS_GOALS.map(goal => (
        <Link key={goal.slug} to={'/shop?goal=' + goal.slug}>
          <img src={goal.image} alt="" width="48" height="48" />
          {goal.title}
        </Link>
      ))}
    </div>
  );
}

function ShopMenu() {
  const menu = useEntrance<HTMLDivElement>('menu');
  return (
    <div className="shop-menu" ref={menu} id="shop-options">
      <Link className="row" to="/shop">Shop all formulas <ArrowUpRight size={18} /></Link>
      <GoalLinks />
    </div>
  );
}

export function Navbar() {
  const { cartCount, wishlist, setCartOpen, setWishlistOpen, setSearchOpen } = useStore();
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shop = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setShopOpen(false);
  }, [location]);

  useEffect(() => {
    if (!shopOpen) return;
    function close(event: Event) {
      if (!shop.current?.contains(event.target as Node)) setShopOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setShopOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
      document.removeEventListener('keydown', escape);
    };
  }, [shopOpen]);

  const combo = location.pathname + location.search === comboPath;
  const links = (
    <>
      <Link to={comboPath} aria-current={combo ? 'page' : undefined}>Combos</Link>
      <NavLink to="/about">Our story</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </>
  );

  return (
    <>
      <header className="site-header">
        <div className="wrap navigation">
          <button className="icon menu-trigger" aria-label="Open navigation menu" onClick={() => setMobileOpen(true)}>
            <Menu />
          </button>
          <BrandLogo />
          <nav className="desktop-nav" aria-label="Primary">
            <div className="shop-link" ref={shop}>
              <Link to="/shop" aria-current={!combo && location.pathname === '/shop' ? 'page' : undefined}>Shop</Link>
              <button ref={toggle} aria-expanded={shopOpen} aria-controls={shopOpen ? 'shop-options' : undefined}
                aria-label="Shop by goal" onClick={() => setShopOpen(!shopOpen)}>
                <ChevronDown size={15} />
              </button>
              {shopOpen && <ShopMenu />}
            </div>
            {links}
          </nav>
          <div className="nav-icons">
            <button className="icon" aria-label="Search products" onClick={() => setSearchOpen(true)}><Search /></button>
            <button className="icon" aria-label="Open wishlist" onClick={() => setWishlistOpen(true)}>
              <Heart />{wishlist.length > 0 && <span>{wishlist.length}</span>}
            </button>
            <button className="icon" aria-label={'Open shopping bag, ' + cartCount + ' items'} onClick={() => setCartOpen(true)}>
              <ShoppingBag /><span>{cartCount}</span>
            </button>
          </div>
        </div>
      </header>
      {mobileOpen && (
        <Dialog title="Navigation menu" onClose={() => setMobileOpen(false)}>
          <div className="drawer-title"><BrandLogo /></div>
          <nav aria-label="Mobile navigation" className="mobile-nav">
            <Link to="/shop">Shop all formulas</Link>
            <GoalLinks />
            {links}
          </nav>
        </Dialog>
      )}
    </>
  );
}
