import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react';
import {
  type Product,
  type PurchaseOption,
  COURSE_OPTIONS,
  REFILL_FREQUENCIES,
  calculateUnitPrice,
  getProductBySlug,
} from '@/data/products';

export type CartItem = {
  key: string;
  productId: number;
  slug: string;
  name: string;
  shortName: string;
  flavour: string;
  image: string;
  basePrice: number;
  originalPrice: number;
  courseId: string;
  courseLabel: string;
  tubesPerUnit: number;
  isSubscribe: boolean;
  refillFrequency?: string;
  unitTotalPrice: number;
  quantity: number;
};

export type ToastMessage = {
  id: number;
  title: string;
  subtitle?: string;
  tone?: 'default' | 'accent';
};

type StoreContextValue = {
  cart: CartItem[];
  wishlist: number[];
  cartCount: number;
  cartSubtotal: number;
  cartSavings: number;
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  toasts: ToastMessage[];
  setCartOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (
    product: Product,
    options?: {
      course?: PurchaseOption;
      isSubscribe?: boolean;
      refillFrequency?: string;
      quantity?: number;
      openDrawer?: boolean;
    }
  ) => void;
  updateCartQty: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isWishlisted: (productId: number) => boolean;
  pushToast: (title: string, subtitle?: string, tone?: 'default' | 'accent') => void;
  dismissToast: (id: number) => void;
};

const CART_STORAGE_KEY = 'wellhealth_cart_v1';
const WISHLIST_STORAGE_KEY = 'wellhealth_wishlist_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as number[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setCartOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlist]);

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback(
    (title: string, subtitle?: string, tone: 'default' | 'accent' = 'default') => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev.slice(-2), { id, title, subtitle, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3600);
    },
    []
  );

  const addToCart = useCallback(
    (
      product: Product,
      options?: {
        course?: PurchaseOption;
        isSubscribe?: boolean;
        refillFrequency?: string;
        quantity?: number;
        openDrawer?: boolean;
      }
    ) => {
      const course = options?.course ?? COURSE_OPTIONS[0];
      const isSubscribe = options?.isSubscribe ?? false;
      const refillFrequency = isSubscribe
        ? options?.refillFrequency ?? REFILL_FREQUENCIES[1]
        : undefined;
      const quantity = options?.quantity ?? 1;
      const { totalPrice } = calculateUnitPrice(product.price, course, isSubscribe);
      const key = `${product.id}__${course.id}__${isSubscribe ? 'sub' : 'once'}__${refillFrequency ?? 'none'}`;

      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            shortName: product.shortName,
            flavour: product.flavour,
            image: product.images[0],
            basePrice: product.price,
            originalPrice: product.originalPrice,
            courseId: course.id,
            courseLabel: course.label,
            tubesPerUnit: course.tubes,
            isSubscribe,
            refillFrequency,
            unitTotalPrice: totalPrice,
            quantity,
          },
        ];
      });

      pushToast(
        `Added ${product.shortName}`,
        `${course.label}${isSubscribe ? ' • Subscribe & Save' : ''}`,
        'accent'
      );
      if (options?.openDrawer !== false) {
        setCartOpen(true);
      }
    },
    [pushToast]
  );

  const updateCartQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const exists = prev.includes(product.id);
        if (exists) {
          pushToast(`Removed from wishlist`, product.shortName);
          return prev.filter((id) => id !== product.id);
        }
        pushToast(`Saved to wishlist`, product.shortName, 'default');
        return [...prev, product.id];
      });
    },
    [pushToast]
  );

  const isWishlisted = useCallback(
    (productId: number) => wishlist.includes(productId),
    [wishlist]
  );

  const openQuickView = useCallback((product: Product) => {
    setQuickViewProduct(product);
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProduct(null);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitTotalPrice * item.quantity, 0),
    [cart]
  );

  const cartSavings = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const p = getProductBySlug(item.slug);
        const mrp = (p ? p.originalPrice : item.originalPrice) * item.tubesPerUnit;
        return sum + Math.max(0, mrp - item.unitTotalPrice) * item.quantity;
      }, 0),
    [cart]
  );

  const value: StoreContextValue = {
    cart,
    wishlist,
    cartCount,
    cartSubtotal,
    cartSavings,
    isCartOpen,
    isWishlistOpen,
    isSearchOpen,
    quickViewProduct,
    toasts,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
    openQuickView,
    closeQuickView,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    pushToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
