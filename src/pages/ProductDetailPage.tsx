import React, { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';

export const ProductDetailPage: React.FC = () => {
  const { query, navigate, addToCart, redeemedCodes, redeemBookCode } = useStore();
  const prodId = query.get('id') || '21st-century-reiki';
  const product = PRODUCTS.find((p) => p.id === prodId) || PRODUCTS[0];

  const [selectedFormat, setSelectedFormat] = useState<string>(product.formats[0] || 'Physical Edition');
  const [qty, setQty] = useState<number>(1);
  const [bookCodeInput, setBookCodeInput] = useState('');
  const [codeError, setCodeError] = useState('');

  useEffect(() => {
    setSelectedFormat(product.formats[0] || 'Physical Edition');
    setQty(1);
    setCodeError('');
  }, [product.id]);

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = redeemBookCode(bookCodeInput);
    if (!ok) {
      setCodeError('Please enter the 4+ character code printed inside your 21st Century Reiki book.');
    } else {
      setCodeError('');
      setBookCodeInput('');
    }
  };

  return (
    <main className="pt-28 pb-section lg:pb-section-lg">
      <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-body text-body-sm text-on-surface-variant mb-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="hover:text-primary"
          >
            Home
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/shop"
            onClick={(e) => {
              e.preventDefault();
              navigate('/shop');
            }}
            className="hover:text-primary"
          >
            Shop
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-on-surface font-medium">{product.title}</span>
        </nav>

        {/* Contiguous Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left Sticky Gallery */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-xl bg-surface-container border border-outline-variant p-8 md:p-12 flex items-center justify-center aspect-[3/4] relative">
              <img
                src={product.img}
                alt={product.title}
                referrerPolicy="no-referrer"
                className="h-full w-auto object-contain rounded-xs shadow-2xl"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-deep-forest text-on-deep-forest font-label text-label-sm">
                33% Off Storewide
              </span>
            </div>
          </div>

          {/* Right Purchase Details */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div>
              <span className="font-label text-label-md uppercase text-gold-text">
                {product.category} · By Steve Murray
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mt-2">
                {product.title}
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant mt-1">{product.subtitle}</p>
            </div>

            <div className="flex items-baseline gap-3 py-4 border-y border-outline-variant">
              <span className="font-headline text-headline-lg text-primary tabular-nums">${product.price.toFixed(2)}</span>
              <span className="font-body text-body-lg text-on-surface-variant line-through tabular-nums">
                ${product.orig.toFixed(2)}
              </span>
              <span className="font-label text-label-sm uppercase text-gold-text ml-2">Free USA Shipping</span>
            </div>

            <p className="font-body text-body-md text-on-surface-variant leading-relaxed max-w-2xl">{product.note}</p>

            {/* What's Included */}
            <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg">
              <h2 className="font-title text-title-md text-on-surface mb-3">What You Will Receive</h2>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-on-surface-variant">
                {product.includes.map((inc) => (
                  <li key={inc} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-body-md text-primary mt-0.5" aria-hidden="true">
                      check_circle
                    </span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Format Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-md text-on-surface">Select Format</span>
              <div className="flex flex-wrap gap-2">
                {product.formats.map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setSelectedFormat(fmt)}
                    className={
                      selectedFormat === fmt
                        ? 'px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer'
                        : 'px-4 py-2 rounded-full border border-outline-variant bg-surface-container-low text-on-surface font-label text-label-md cursor-pointer hover:border-primary'
                    }
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-2">
              <div className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-low px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 rounded-full hover:bg-soft-sage font-label text-title-md cursor-pointer"
                >
                  -
                </button>
                <span className="w-10 text-center font-label text-label-lg tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-9 rounded-full hover:bg-soft-sage font-label text-title-md cursor-pointer"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={(e) => addToCart(product, selectedFormat, e.currentTarget, qty)}
                className="flex-1 min-w-[220px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90 shadow-md cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  shopping_bag
                </span>
                <span>Add to Cart · ${(product.price * qty).toFixed(2)}</span>
              </button>
            </div>

            <p className="font-body text-body-sm text-on-surface-variant">
              Bonus offer: Spend $49+ to choose 2 Single Titles Free, or spend $99+ to choose 4 Single Titles Free at checkout.
            </p>

            {/* Book Code Redemption for 21st Century Reiki */}
            <div className="mt-4 rounded-lg bg-soft-sage border border-outline-variant p-gutter-lg flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary" aria-hidden="true">
                  redeem
                </span>
                <h2 className="font-headline text-headline-sm text-on-soft-sage">
                  Bought &ldquo;21st Century Reiki Updated Methods&rdquo;?
                </h2>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant">
                Enter the code printed inside your book to unlock your 3 Free Downloadable Companion Files (Reiki Hand Positions Chart, Self-Attunement Audio, and Lineage Guide).
              </p>
              <form onSubmit={handleCodeSubmit} className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={bookCodeInput}
                  onChange={(e) => setBookCodeInput(e.target.value)}
                  placeholder="Enter book code (e.g. REIKI21)"
                  aria-label="Book code"
                  className="flex-1 min-w-[180px] px-4 py-2.5 rounded-full border border-outline-variant bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md hover:opacity-90 cursor-pointer"
                >
                  Unlock 3 Free Files
                </button>
              </form>
              {codeError && <p className="font-body text-body-sm text-error">{codeError}</p>}
              {redeemedCodes.length > 0 && (
                <div className="pt-2 border-t border-outline-variant/60 flex flex-col gap-1.5">
                  <p className="font-label text-label-sm uppercase text-primary">
                    Unlocked Companion Files ({redeemedCodes[0]}):
                  </p>
                  <div className="flex flex-wrap gap-2 text-body-sm text-on-soft-sage">
                    <span className="px-3 py-1 rounded-md bg-surface-container-low border border-outline-variant">
                      1. 21st Century Hand Positions PDF
                    </span>
                    <span className="px-3 py-1 rounded-md bg-surface-container-low border border-outline-variant">
                      2. Guided Self-Healing Audio (MP3)
                    </span>
                    <span className="px-3 py-1 rounded-md bg-surface-container-low border border-outline-variant">
                      3. Reiki Lineage &amp; Symbols Sheet
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-section pt-section border-t border-outline-variant">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="font-label text-label-md uppercase text-gold-text">Continue Exploring</span>
              <h2 className="font-display text-headline-lg text-on-surface mt-1">Companion Books &amp; Programs</h2>
            </div>
            <a
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                navigate('/shop');
              }}
              className="font-label text-label-lg text-primary hover:underline"
            >
              View All →
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {related.map((p) => (
              <article
                key={p.id}
                className="group rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md hover:border-primary transition-colors"
              >
                <div>
                  <a
                    href={`/product?id=${p.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(`/product?id=${p.id}`);
                    }}
                    className="block aspect-[3/4] rounded-sm overflow-hidden bg-surface-container mb-gutter-md flex items-center justify-center p-4"
                  >
                    <img
                      src={p.img}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-auto object-contain rounded-xs shadow-md group-hover:scale-105 transition-transform duration-500"
                    />
                  </a>
                  <span className="font-label text-label-sm uppercase text-gold-text">{p.category}</span>
                  <h3 className="font-headline text-headline-sm text-on-surface mt-1">{p.title}</h3>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-outline-variant">
                  <span className="font-headline text-headline-sm text-primary tabular-nums">${p.price.toFixed(2)}</span>
                  <button
                    type="button"
                    onClick={(e) => addToCart(p, 'Physical Edition', e.currentTarget)}
                    className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:opacity-90 cursor-pointer"
                  >
                    Add
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
