import React from 'react';
import { useStore } from '../context/StoreContext';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { navigate } = useStore();

  const linkClick = (to: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <footer className="bg-deep-forest text-on-deep-forest border-t border-champagne-gold/25">
      <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin py-section grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-4 flex flex-col gap-gutter-md">
          <BrandLogo variant="footer" />
          <p className="font-body text-body-sm text-warm-ivory/80 max-w-xs">
            Reiki books, DVDs, CDs, streaming teachings, and self-paced certification courses by Reiki Master Steve Murray.
          </p>
          <p className="font-body text-body-sm text-gold-light">vegasspiritualist@gmail.com</p>
        </div>

        <div className="md:col-span-2 flex flex-col gap-2 font-body text-body-sm">
          <span className="font-label text-label-sm uppercase text-gold-light mb-1">Shop</span>
          <a href="/shop" onClick={linkClick('/shop')} className="text-warm-ivory/80 hover:text-warm-ivory">
            All Products
          </a>
          <a href="/shop?cat=books" onClick={linkClick('/shop?cat=books')} className="text-warm-ivory/80 hover:text-warm-ivory">
            Books
          </a>
          <a href="/shop?cat=dvds" onClick={linkClick('/shop?cat=dvds')} className="text-warm-ivory/80 hover:text-warm-ivory">
            DVDs &amp; Streaming
          </a>
          <a href="/shop?cat=cds" onClick={linkClick('/shop?cat=cds')} className="text-warm-ivory/80 hover:text-warm-ivory">
            CDs &amp; Audio
          </a>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2 font-body text-body-sm">
          <span className="font-label text-label-sm uppercase text-gold-light mb-1">Courses &amp; Services</span>
          <a href="/courses" onClick={linkClick('/courses')} className="text-warm-ivory/80 hover:text-warm-ivory">
            Certification Courses
          </a>
          <a href="/sessions#healing" onClick={linkClick('/sessions#healing')} className="text-warm-ivory/80 hover:text-warm-ivory">
            Healing Sessions
          </a>
          <a href="/sessions#psychic" onClick={linkClick('/sessions#psychic')} className="text-warm-ivory/80 hover:text-warm-ivory">
            Psychic Readings
          </a>
          <a href="/about" onClick={linkClick('/about')} className="text-warm-ivory/80 hover:text-warm-ivory">
            Meet Steve Murray
          </a>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2 font-body text-body-sm">
          <span className="font-label text-label-sm uppercase text-gold-light mb-1">Info &amp; Support</span>
          <a href="/about#faq" onClick={linkClick('/about#faq')} className="text-warm-ivory/80 hover:text-warm-ivory">
            Reiki FAQ
          </a>
          <a href="/about#financing" onClick={linkClick('/about#financing')} className="text-warm-ivory/80 hover:text-warm-ivory">
            Financing &amp; Shipping
          </a>
          <a href="/checkout" onClick={linkClick('/checkout')} className="text-warm-ivory/80 hover:text-warm-ivory">
            Cart &amp; Checkout
          </a>
          <a href="/checkout#account" onClick={linkClick('/checkout#account')} className="text-warm-ivory/80 hover:text-warm-ivory">
            Customer Account
          </a>
        </div>
      </div>

      <div className="border-t border-warm-ivory/15 py-5 text-center font-body text-body-sm text-warm-ivory/65">
        Copyright © 2021–2026 Old Dog Productions · Healing Reiki by Steve Murray.
      </div>
    </footer>
  );
};
