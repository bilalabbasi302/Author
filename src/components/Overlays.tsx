import React, { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';

export const Overlays: React.FC = () => {
  const {
    navigate,
    cart,
    updateQty,
    cartSubtotal,
    searchOpen,
    setSearchOpen,
    cartOpen,
    setCartOpen,
    trailerOpen,
    setTrailerOpen,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useStore();

  const [searchTerm, setSearchTerm] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (searchOpen) {
      setSearchTerm('');
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  const term = searchTerm.trim().toLowerCase();
  const matches = PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(term) ||
      p.category.toLowerCase().includes(term) ||
      p.subtitle.toLowerCase().includes(term)
  );

  const contactDeadProduct = PRODUCTS.find((p) => p.id === 'contact-dead') || PRODUCTS[4];

  return (
    <>
      {/* MOBILE NAV DRAWER */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          className="fixed inset-0 z-50 bg-charcoal/40 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="w-80 max-w-full h-full bg-surface p-gutter-lg flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-md">
                <span className="font-headline text-headline-sm text-primary">Healing Reiki</span>
                <button
                  id="close-mobile-drawer"
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full border border-outline-variant inline-flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <nav className="flex flex-col gap-gutter-md font-label text-label-lg">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/');
                  }}
                  className="text-primary"
                >
                  Home
                </a>
                <a
                  href="/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/shop');
                  }}
                  className="text-on-surface"
                >
                  Shop All
                </a>
                <a
                  href="/courses"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/courses');
                  }}
                  className="text-on-surface"
                >
                  Certification Courses
                </a>
                <a
                  href="/sessions#healing"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/sessions#healing');
                  }}
                  className="text-on-surface"
                >
                  Healing Sessions
                </a>
                <a
                  href="/sessions#psychic"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/sessions#psychic');
                  }}
                  className="text-on-surface"
                >
                  Psychic Readings
                </a>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/about');
                  }}
                  className="text-on-surface"
                >
                  Meet Steve
                </a>
                <a
                  href="/about#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/about#faq');
                  }}
                  className="text-on-surface"
                >
                  FAQs &amp; Financing
                </a>
                <a
                  href="/checkout"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/checkout');
                  }}
                  className="text-on-surface"
                >
                  Cart &amp; Checkout
                </a>
              </nav>
            </div>
            <div className="border-t border-outline-variant pt-gutter-md text-body-sm text-on-surface-variant">
              <p>Questions? vegasspiritualist@gmail.com</p>
            </div>
          </div>
        </div>
      )}

      {/* SEARCH OVERLAY */}
      {searchOpen && (
        <div
          id="search-modal"
          className="fixed inset-0 z-50 bg-charcoal/45 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl rounded-lg bg-surface-container-low border border-outline-variant shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-outline-variant">
              <span className="material-symbols-outlined text-primary" aria-hidden="true">
                search
              </span>
              <input
                ref={searchInputRef}
                id="global-search-input"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Steve Murray's books, DVDs, courses..."
                className="w-full bg-transparent border-0 focus:outline-none focus:ring-0 font-body text-body-md text-on-surface"
              />
              <button
                id="close-search-btn"
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="text-on-surface-variant hover:text-on-surface cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div id="global-search-results" className="max-h-96 overflow-y-auto divide-y divide-outline-variant p-2">
              {matches.length === 0 ? (
                <div className="p-6 text-center text-on-surface-variant font-body text-body-md">
                  No books or programs match &ldquo;{searchTerm}&rdquo;.
                </div>
              ) : (
                matches.map((p) => (
                  <a
                    key={p.id}
                    href={`/product?id=${p.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/product?id=${p.id}`);
                    }}
                    className="flex items-center gap-3 p-3 rounded-md hover:bg-soft-sage transition-colors"
                  >
                    <img
                      src={p.img}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="w-10 h-14 object-cover rounded-xs shrink-0 bg-surface-container"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-title text-title-md text-on-surface truncate">{p.title}</p>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {p.category} · <span className="tabular-nums">${p.price.toFixed(2)}</span>
                      </p>
                    </div>
                    <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">
                      arrow_forward
                    </span>
                  </a>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* CART DRAWER */}
      {cartOpen && (
        <div
          id="cart-drawer"
          className="fixed inset-0 z-50 bg-charcoal/45 backdrop-blur-sm flex justify-end"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="w-full max-w-md h-full bg-surface flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-gutter-lg border-b border-outline-variant flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-on-surface">Your Cart</h2>
              <button
                id="close-cart-btn"
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="w-9 h-9 rounded-full border border-outline-variant inline-flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div id="cart-items-list" className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-md">
              {cart.length === 0 ? (
                <div className="py-12 text-center text-on-surface-variant font-body text-body-md">
                  Your cart is currently empty. Explore our books, DVDs, or certification courses.
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div
                    key={`${item.id}-${item.format}`}
                    className="flex gap-3 items-center p-3 rounded-md bg-surface-container-low border border-outline-variant"
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-12 h-16 object-cover rounded-xs shrink-0 bg-surface-container"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-title text-title-md text-on-surface truncate">{item.title}</p>
                      <p className="font-body text-body-sm text-on-surface-variant">{item.format}</p>
                      <p className="font-label text-label-md text-primary tabular-nums">
                        ${(item.price * item.qty).toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => updateQty(idx, -1)}
                        aria-label={`Decrease quantity of ${item.title}`}
                        className="w-7 h-7 rounded-full border border-outline-variant text-sm cursor-pointer hover:bg-soft-sage"
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-label text-label-md tabular-nums">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(idx, 1)}
                        aria-label={`Increase quantity of ${item.title}`}
                        className="w-7 h-7 rounded-full border border-outline-variant text-sm cursor-pointer hover:bg-soft-sage"
                      >
                        +
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-gutter-lg border-t border-outline-variant bg-surface-container-low flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-on-surface-variant">Subtotal (33% Off Applied)</span>
                <span id="cart-subtotal" className="font-headline text-headline-md text-primary tabular-nums">
                  ${cartSubtotal.toFixed(2)}
                </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                {cartSubtotal >= 99
                  ? 'Qualified! You receive 4 Free Single Titles at Checkout.'
                  : cartSubtotal >= 49
                  ? 'Qualified! You receive 2 Free Single Titles at Checkout.'
                  : 'Free USA Shipping · Spend $49+ for 2 Free Titles'}
              </p>
              <a
                href="/checkout"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/checkout');
                }}
                className="w-full py-3 rounded-full bg-primary text-on-primary text-center font-label text-label-lg hover:opacity-90"
              >
                Proceed to Checkout
              </a>
            </div>
          </div>
        </div>
      )}

      {/* TRAILER VIDEO MODAL */}
      {trailerOpen && (
        <div
          id="trailer-modal"
          className="fixed inset-0 z-50 bg-charcoal/70 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setTrailerOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-lg bg-deep-forest text-on-deep-forest border border-champagne-gold/30 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-warm-ivory/15">
              <span className="font-headline text-headline-sm text-gold-light">
                Official Trailer — Learn How to Contact the Dead
              </span>
              <button
                id="close-trailer-btn"
                type="button"
                onClick={() => setTrailerOpen(false)}
                aria-label="Close trailer modal"
                className="w-9 h-9 rounded-full border border-warm-ivory/30 inline-flex items-center justify-center text-warm-ivory cursor-pointer"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="aspect-video bg-charcoal flex flex-col items-center justify-center gap-4 p-8 text-center">
              <img
                src={contactDeadProduct.img}
                alt="Trailer Preview"
                referrerPolicy="no-referrer"
                className="h-44 rounded-sm shadow-xl"
              />
              <p className="font-body text-body-md text-warm-ivory/90 max-w-lg">
                &ldquo;See Steve contact the dead, where the unexpected can happen, and does—plus a bonus clairvoyance
                attunement to help beginners.&rdquo;
              </p>
              <a
                href="/product?id=contact-dead"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/product?id=contact-dead');
                }}
                className="px-6 py-2.5 rounded-full bg-champagne-gold text-on-champagne-gold font-label text-label-lg"
              >
                View Full Program &amp; Streaming Options
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
