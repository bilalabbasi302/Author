import React, { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { BrandLogo } from './BrandLogo';

export const Header: React.FC = () => {
  const {
    route,
    hash,
    navigate,
    cartCount,
    setSearchOpen,
    setCartOpen,
    setMobileMenuOpen,
  } = useStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const featuredBook = PRODUCTS[0];

  const navLinkClass = (active: boolean) =>
    active
      ? 'font-label text-label-lg text-primary border-b-2 border-champagne-gold pb-0.5 whitespace-nowrap shrink-0'
      : 'font-label text-label-lg text-on-surface hover:text-primary transition-colors duration-180 whitespace-nowrap shrink-0';

  return (
    <header
      id="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ease-surface-enter ${
        scrolled
          ? 'bg-surface/90 backdrop-blur-md border-b border-outline-variant shadow-sm'
          : 'bg-surface/80 backdrop-blur-md'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin h-20 flex items-center justify-between gap-gutter-md">
        {/* Brand Logo (Official Healing Reiki SVG) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
          aria-label="Healing Reiki by Steve Murray Home"
        >
          <BrandLogo variant="header" />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-gutter-lg">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className={navLinkClass(route === '/')}
          >
            Home
          </a>

          <div className="relative group" id="shop-mega-trigger">
            <a
              href="/shop"
              onClick={(e) => {
                e.preventDefault();
                navigate('/shop');
              }}
              className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${navLinkClass(
                route.startsWith('/shop') || route.startsWith('/product')
              )}`}
            >
              <span>Shop</span>
              <span
                className="material-symbols-outlined text-body-md transition-transform duration-180 group-hover:rotate-180"
                aria-hidden="true"
              >
                expand_more
              </span>
            </a>

            {/* Animated Mega Menu */}
            <div className="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-180 ease-state-change absolute left-1/2 -translate-x-1/2 top-full pt-gutter-md w-[640px] z-50">
              <div className="rounded-lg bg-surface-container-low border border-outline-variant shadow-xl p-gutter-lg grid grid-cols-12 gap-gutter-lg">
                <div className="col-span-6 flex flex-col gap-gutter-sm">
                  <span className="font-label text-label-sm uppercase text-gold-text">Shop Categories</span>
                  <a
                    href="/shop?cat=books"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/shop?cat=books');
                    }}
                    className="flex items-center justify-between py-1.5 text-body-md text-on-surface hover:text-primary"
                  >
                    <span>Books</span>
                    <span className="text-body-sm text-on-surface-variant">Reiki, Chakra &amp; More</span>
                  </a>
                  <a
                    href="/shop?cat=dvds"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/shop?cat=dvds');
                    }}
                    className="flex items-center justify-between py-1.5 text-body-md text-on-surface hover:text-primary"
                  >
                    <span>DVDs &amp; Streaming</span>
                    <span className="text-body-sm text-on-surface-variant">Video Programs</span>
                  </a>
                  <a
                    href="/shop?cat=cds"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/shop?cat=cds');
                    }}
                    className="flex items-center justify-between py-1.5 text-body-md text-on-surface hover:text-primary"
                  >
                    <span>CDs &amp; Audio</span>
                    <span className="text-body-sm text-on-surface-variant">Guided Healing</span>
                  </a>
                  <a
                    href="/courses"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/courses');
                    }}
                    className="flex items-center justify-between py-1.5 text-body-md text-on-surface hover:text-primary"
                  >
                    <span>Certification Courses</span>
                    <span className="text-body-sm text-on-surface-variant">Self-Paced</span>
                  </a>
                </div>

                <div className="col-span-6 rounded-md bg-soft-sage p-gutter-md flex gap-gutter-md items-center">
                  <img
                    src={featuredBook.img}
                    alt={featuredBook.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-24 object-cover rounded-xs shadow-sm shrink-0"
                  />
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-label-sm uppercase text-gold-text">33% Off Bestseller</span>
                    <span className="font-headline text-headline-sm text-on-soft-sage">{featuredBook.title}</span>
                    <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      ${featuredBook.price.toFixed(2)}{' '}
                      <span className="line-through">${featuredBook.orig.toFixed(2)}</span>
                    </span>
                    <a
                      href={`/product?id=${featuredBook.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/product?id=${featuredBook.id}`);
                      }}
                      className="font-label text-label-md text-primary underline underline-offset-4 mt-1"
                    >
                      View Edition →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <a
            href="/courses"
            onClick={(e) => {
              e.preventDefault();
              navigate('/courses');
            }}
            className={navLinkClass(route.startsWith('/courses'))}
          >
            Certification Courses
          </a>

          <a
            href="/sessions#healing"
            onClick={(e) => {
              e.preventDefault();
              navigate('/sessions#healing');
            }}
            className={navLinkClass(route.startsWith('/sessions') && hash !== 'psychic')}
          >
            Healing Sessions
          </a>

          <a
            href="/sessions#psychic"
            onClick={(e) => {
              e.preventDefault();
              navigate('/sessions#psychic');
            }}
            className={navLinkClass(route.startsWith('/sessions') && hash === 'psychic')}
          >
            Psychic Readings
          </a>

          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              navigate('/about');
            }}
            className={navLinkClass(route.startsWith('/about') && hash !== 'faq')}
          >
            Meet Steve
          </a>

          <a
            href="/about#faq"
            onClick={(e) => {
              e.preventDefault();
              navigate('/about#faq');
            }}
            className={navLinkClass(route.startsWith('/about') && hash === 'faq')}
          >
            FAQs
          </a>
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            id="open-search-btn"
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search catalog"
            className="inline-flex items-center gap-gutter-xs px-3 py-2 rounded-full border border-outline-variant bg-surface-container-low/80 text-on-surface hover:border-primary transition-colors duration-180 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              search
            </span>
            <span className="hidden sm:inline font-body text-body-sm text-on-surface-variant">Search</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-label-sm rounded-xs bg-surface-container text-on-surface-variant border border-outline-variant">
              /
            </kbd>
          </button>

          <a
            href="/checkout#account"
            onClick={(e) => {
              e.preventDefault();
              navigate('/checkout#account');
            }}
            aria-label="Customer Account"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low/80 text-on-surface hover:border-primary transition-colors duration-180 shrink-0"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              person
            </span>
          </a>

          <button
            id="open-cart-btn"
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label="Shopping Cart"
            className="relative inline-flex items-center gap-gutter-xs px-3.5 py-2 rounded-full bg-primary text-on-primary hover:opacity-90 transition-opacity duration-180 shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              shopping_bag
            </span>
            <span id="cart-count-badge" className="font-label text-label-md tabular-nums">
              {cartCount}
            </span>
          </button>

          <button
            id="mobile-menu-btn"
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open menu"
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-low text-on-surface shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
