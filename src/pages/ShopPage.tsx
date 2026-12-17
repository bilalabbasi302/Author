import React, { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductGroup, PRODUCTS } from '../data/catalog';

const CATEGORY_MAP: Record<string, 'All' | ProductGroup> = {
  all: 'All',
  books: 'Books',
  dvds: 'DVDs',
  cds: 'CDs',
  courses: 'Courses',
  digital: 'Digital',
};

export const ShopPage: React.FC = () => {
  const { query, navigate, addToCart } = useStore();
  const initialCatParam = (query.get('cat') || 'all').toLowerCase();
  const [selectedCat, setSelectedCat] = useState<'All' | ProductGroup>(CATEGORY_MAP[initialCatParam] || 'All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'title'>('featured');

  useEffect(() => {
    const param = (query.get('cat') || 'all').toLowerCase();
    setSelectedCat(CATEGORY_MAP[param] || 'All');
  }, [query]);

  const categories: { key: 'All' | ProductGroup; label: string; queryKey: string }[] = [
    { key: 'All', label: 'All Titles', queryKey: 'all' },
    { key: 'Books', label: 'Books', queryKey: 'books' },
    { key: 'DVDs', label: 'DVDs & Streaming', queryKey: 'dvds' },
    { key: 'CDs', label: 'CDs & Audio', queryKey: 'cds' },
    { key: 'Courses', label: 'Certification Courses', queryKey: 'courses' },
    { key: 'Digital', label: 'Digital Programs', queryKey: 'digital' },
  ];

  const filtered = PRODUCTS.filter((p) => {
    const matchesCat = selectedCat === 'All' || p.group === selectedCat;
    const term = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !term ||
      p.title.toLowerCase().includes(term) ||
      p.subtitle.toLowerCase().includes(term) ||
      p.note.toLowerCase().includes(term);
    return matchesCat && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    return 0;
  });

  return (
    <main className="pt-28 pb-section lg:pb-section-lg">
      {/* Page Header */}
      <section className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin pb-10 border-b border-outline-variant">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="max-w-2xl">
            <span className="font-label text-label-md uppercase text-gold-text">33% Off Storewide · Free USA Shipping</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mt-2">
              Books, DVDs, Audio &amp; Programs
            </h1>
            <p className="font-body text-body-md text-on-surface-variant mt-3">
              Every program by Reiki Master Steve Murray is available in physical editions or instant Streaming &amp; Digital formats. Spend $49+ for 2 free single titles or $99+ for 4 free single titles.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative">
              <span className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true">
                search
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter catalog..."
                aria-label="Filter catalog"
                className="pl-10 pr-4 py-2.5 rounded-full border border-outline-variant bg-surface-container-low text-body-md text-on-surface focus:outline-none focus:border-primary w-full sm:w-64"
              />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort products"
              className="px-4 py-2.5 rounded-full border border-outline-variant bg-surface-container-low font-label text-label-md text-on-surface focus:outline-none focus:border-primary"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="title">Title: A–Z</option>
            </select>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mt-8" role="tablist" aria-label="Product categories">
          {categories.map((cat) => {
            const active = selectedCat === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCat(cat.key);
                  navigate(cat.queryKey === 'all' ? '/shop' : `/shop?cat=${cat.queryKey}`);
                }}
                className={
                  active
                    ? 'px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer whitespace-nowrap shrink-0'
                    : 'px-4 py-2 rounded-full border border-outline-variant bg-surface-container-low text-on-surface hover:border-primary font-label text-label-md cursor-pointer whitespace-nowrap shrink-0'
                }
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Catalog Grid */}
      <section className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin pt-10">
        {filtered.length === 0 ? (
          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-12 text-center flex flex-col items-center gap-4">
            <p className="font-headline text-headline-md text-on-surface">No matching titles found</p>
            <p className="font-body text-body-md text-on-surface-variant max-w-md">
              Try clearing your filter or browsing all books, DVDs, CDs, and certification courses.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCat('All');
                setSearchTerm('');
                navigate('/shop');
              }}
              className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer"
            >
              Show All Titles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {filtered.map((p) => (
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
                    className="block relative aspect-[3/4] rounded-sm overflow-hidden bg-surface-container mb-gutter-md flex items-center justify-center p-4"
                  >
                    <img
                      src={p.img}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="h-full w-auto object-contain rounded-xs shadow-md group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-deep-forest text-on-deep-forest font-label text-label-sm">
                      33% Off
                    </span>
                  </a>
                  <span className="font-label text-label-sm uppercase text-gold-text">{p.category}</span>
                  <h2 className="font-headline text-headline-sm text-on-surface mt-1">{p.title}</h2>
                  <p className="font-body text-body-sm text-on-surface-variant mt-1 line-clamp-2">{p.subtitle}</p>
                </div>

                <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                  <div className="flex items-baseline gap-2">
                    <span className="font-headline text-headline-sm text-primary tabular-nums">${p.price.toFixed(2)}</span>
                    <span className="font-body text-body-sm text-on-surface-variant line-through tabular-nums">
                      ${p.orig.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={(e) => addToCart(p, p.formats[0] || 'Physical Edition', e.currentTarget)}
                      className="flex-1 py-2.5 px-4 rounded-full bg-primary text-on-primary font-label text-label-md hover:opacity-90 cursor-pointer"
                    >
                      Add to Cart
                    </button>
                    <a
                      href={`/product?id=${p.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/product?id=${p.id}`);
                      }}
                      aria-label={`View ${p.title}`}
                      className="w-10 h-10 rounded-full border border-outline-variant inline-flex items-center justify-center hover:bg-soft-sage"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        visibility
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};
