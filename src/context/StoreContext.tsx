import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Product, PRODUCTS } from '../data/catalog';

export interface CartItem {
  id: string;
  title: string;
  price: number;
  img: string;
  format: string;
  qty: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  customerName: string;
  email: string;
  shippingRegion: 'USA' | 'International';
  items: CartItem[];
  bonusTitles: string[];
  subtotal: number;
  shipping: number;
  total: number;
}

export interface ConsultationRequest {
  id: string;
  type: 'Healing Session' | 'Psychic Reading';
  name: string;
  email: string;
  phone: string;
  preferredTime: string;
  intentions: string;
  createdAt: string;
}

interface StoreContextValue {
  route: string;
  query: URLSearchParams;
  hash: string;
  navigate: (to: string) => void;
  cart: CartItem[];
  addToCart: (product: Product, format?: string, sourceEl?: HTMLElement | null, qty?: number) => void;
  updateQty: (index: number, delta: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  trailerOpen: boolean;
  setTrailerOpen: (open: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  orders: OrderRecord[];
  placeOrder: (order: Omit<OrderRecord, 'id' | 'date'>) => OrderRecord;
  redeemedCodes: string[];
  redeemBookCode: (code: string) => boolean;
  consultations: ConsultationRequest[];
  submitConsultation: (req: Omit<ConsultationRequest, 'id' | 'createdAt'>) => ConsultationRequest;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function parseLocation() {
  const pathname = window.location.pathname || '/';
  const search = new URLSearchParams(window.location.search);
  const hash = window.location.hash.replace(/^#/, '');
  return { pathname, search, hash };
}

function flyToCartAnimation(imgSrc: string, sourceEl: HTMLElement | null) {
  const cartBtn = document.getElementById('open-cart-btn');
  if (!cartBtn || !sourceEl) return;
  const sRect = sourceEl.getBoundingClientRect();
  const cRect = cartBtn.getBoundingClientRect();
  const clone = document.createElement('img');
  clone.src = imgSrc;
  clone.className = 'fixed z-50 w-16 h-24 object-cover rounded-xs shadow-xl pointer-events-none';
  clone.style.left = `${sRect.left + sRect.width / 2 - 32}px`;
  clone.style.top = `${sRect.top + sRect.height / 2 - 48}px`;
  clone.style.transition = 'transform 0.75s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.75s ease';
  document.body.appendChild(clone);
  requestAnimationFrame(() => {
    const dx = cRect.left - (sRect.left + sRect.width / 2 - 32);
    const dy = cRect.top - (sRect.top + sRect.height / 2 - 48);
    clone.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(0.2) rotate(18deg)`;
    clone.style.opacity = '0';
  });
  setTimeout(() => clone.remove(), 800);
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loc, setLoc] = useState(parseLocation);
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('hr_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem('hr_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [redeemedCodes, setRedeemedCodes] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('hr_book_codes');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [consultations, setConsultations] = useState<ConsultationRequest[]>(() => {
    try {
      const saved = localStorage.getItem('hr_consultations');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(t);
  }, [toastMessage]);

  useEffect(() => {
    try {
      localStorage.setItem('hr_cart', JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const onPopState = () => {
      setLoc(parseLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    setSearchOpen(false);
    setCartOpen(false);
    setTrailerOpen(false);
    setMobileMenuOpen(false);

    window.history.pushState({}, '', to);
    const next = parseLocation();
    setLoc(next);

    if (next.hash) {
      setTimeout(() => {
        const el = document.getElementById(next.hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const addToCart = useCallback(
    (product: Product, format = 'Physical Edition', sourceEl: HTMLElement | null = null, qty = 1) => {
      setCart((prev) => {
        const existingIdx = prev.findIndex((c) => c.id === product.id && c.format === format);
        if (existingIdx >= 0) {
          const updated = [...prev];
          updated[existingIdx] = { ...updated[existingIdx], qty: updated[existingIdx].qty + qty };
          return updated;
        }
        return [
          ...prev,
          {
            id: product.id,
            title: product.title,
            price: product.price,
            img: product.img,
            format,
            qty,
          },
        ];
      });
      if (sourceEl) flyToCartAnimation(product.img, sourceEl);
      showToast(`Added "${product.title}" to cart`);
    },
    [showToast]
  );

  const updateQty = useCallback((index: number, delta: number) => {
    setCart((prev) => {
      const next = [...prev];
      const item = next[index];
      if (!item) return prev;
      const newQty = item.qty + delta;
      if (newQty <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...item, qty: newQty };
      }
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const placeOrder = useCallback(
    (orderData: Omit<OrderRecord, 'id' | 'date'>) => {
      const newOrder: OrderRecord = {
        ...orderData,
        id: `HR-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
      };
      setOrders((prev) => {
        const updated = [newOrder, ...prev];
        try {
          localStorage.setItem('hr_orders', JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
      setCart([]);
      showToast(`Order ${newOrder.id} confirmed!`);
      return newOrder;
    },
    [showToast]
  );

  const redeemBookCode = useCallback(
    (code: string) => {
      const normalized = code.trim().toUpperCase();
      if (normalized.length < 4) return false;
      setRedeemedCodes((prev) => {
        if (prev.includes(normalized)) return prev;
        const updated = [normalized, ...prev];
        try {
          localStorage.setItem('hr_book_codes', JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
      showToast('Book code verified — 3 free downloadable files unlocked');
      return true;
    },
    [showToast]
  );

  const submitConsultation = useCallback(
    (req: Omit<ConsultationRequest, 'id' | 'createdAt'>) => {
      const record: ConsultationRequest = {
        ...req,
        id: `CONS-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
      };
      setConsultations((prev) => {
        const updated = [record, ...prev];
        try {
          localStorage.setItem('hr_consultations', JSON.stringify(updated));
        } catch {
          // ignore
        }
        return updated;
      });
      showToast('Free consultation request received');
      return record;
    },
    [showToast]
  );

  // Global keyboard shortcuts ('/' for search, 'Escape' to close overlays)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');
      if (e.key === '/' && !isInput) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setCartOpen(false);
        setTrailerOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Make sure PRODUCTS is referenced so tree-shaking doesn't strip defaults
  void PRODUCTS;

  return (
    <StoreContext.Provider
      value={{
        route: loc.pathname,
        query: loc.search,
        hash: loc.hash,
        navigate,
        cart,
        addToCart,
        updateQty,
        clearCart,
        cartCount,
        cartSubtotal,
        searchOpen,
        setSearchOpen,
        cartOpen,
        setCartOpen,
        trailerOpen,
        setTrailerOpen,
        mobileMenuOpen,
        setMobileMenuOpen,
        toastMessage,
        showToast,
        orders,
        placeOrder,
        redeemedCodes,
        redeemBookCode,
        consultations,
        submitConsultation,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
