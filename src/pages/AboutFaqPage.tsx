import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { FAQ_ITEMS, SITE_IMAGES } from '../data/catalog';

export const AboutFaqPage: React.FC = () => {
  const { navigate } = useStore();
  const [faqCategory, setFaqCategory] = useState<'All' | 'Courses' | 'Formats' | 'Shipping & Offers' | 'Sessions'>('All');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const filteredFaqs = FAQ_ITEMS.filter((f) => faqCategory === 'All' || f.category === faqCategory);

  return (
    <main className="pt-28 pb-section lg:pb-section-lg">
      {/* Meet Steve Hero Bio */}
      <section className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] rounded-lg overflow-hidden border border-outline-variant shadow-lg bg-surface-container">
              <img
                src={SITE_IMAGES.stevePortrait}
                alt="Steve Murray — Reiki Master, Psychic & Author"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-gold-text">Founder, Author &amp; Teacher</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">
              Meet Steve Murray
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              Steve Murray has taught and attuned Reiki to over 350,000 students globally through his books, DVDs, and self-paced certification programs. A Reiki Master, spiritualist, psychic, and certified medical hypnotherapist with over 25 years of experience, Steve is the bestselling author of more than 65 books and DVDs.
            </p>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              He has also developed guided cancer imagery programs used in cancer hospitals and outpatient clinics across the country. Today, Steve lives in Las Vegas and continues guiding students and clients worldwide through books, films, audio attunements, and private consultations.
            </p>

            {/* Editorial Milestones Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-4 border-t border-outline-variant">
              <div>
                <span className="font-display text-headline-lg text-primary tabular-nums">350,000+</span>
                <p className="font-body text-body-sm text-on-surface-variant">Students attuned globally</p>
              </div>
              <div>
                <span className="font-display text-headline-lg text-primary tabular-nums">65+</span>
                <p className="font-body text-body-sm text-on-surface-variant">Published books, DVDs &amp; CDs</p>
              </div>
              <div>
                <span className="font-display text-headline-lg text-primary tabular-nums">25+ Yrs</span>
                <p className="font-body text-body-sm text-on-surface-variant">Teaching &amp; clinical imagery</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/courses"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/courses');
                }}
                className="px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90"
              >
                Explore Certification Courses
              </a>
              <a
                href="/sessions"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/sessions');
                }}
                className="px-6 py-3 rounded-full border border-outline bg-surface-container-low text-on-surface font-label text-label-lg hover:bg-soft-sage"
              >
                Request Free Consultation
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Financing & Shipping Section */}
      <section
        id="financing"
        className="scroll-mt-28 bg-soft-sage border-y border-outline-variant py-section"
      >
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-gold-text">33% Off Storewide</span>
            <h2 className="font-headline text-headline-sm text-on-surface">Accessible Spiritual Study</h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              All books, DVDs, CDs, and self-paced certification courses are currently 33% off—plus prior-degree credit if you are already 1st or 2nd degree certified.
            </p>
          </div>
          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-gold-text">Shipping &amp; Delivery</span>
            <h2 className="font-headline text-headline-sm text-on-surface">Free USA &amp; Flat Foreign Shipping</h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Every physical order inside the United States ships free. International orders ship at a flat rate, and Streaming/Digital editions unlock immediately worldwide.
            </p>
          </div>
          <div className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase text-gold-text">Bonus Free Titles</span>
            <h2 className="font-headline text-headline-sm text-on-surface">Gifts With Qualifying Orders</h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Spend $49+ to select 2 Single Titles Free, or spend $99+ to select 4 Single Titles Free right inside your Checkout summary.
            </p>
          </div>
        </div>
      </section>

      {/* Complete Reiki FAQ */}
      <section id="faq" className="scroll-mt-28 max-w-4xl mx-auto px-gutter-md lg:px-page-margin pt-section">
        <div className="text-center mb-8">
          <span className="font-label text-label-md uppercase text-gold-text">Answers &amp; Guidance</span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {(['All', 'Courses', 'Formats', 'Shipping & Offers', 'Sessions'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFaqCategory(cat)}
              className={
                faqCategory === cat
                  ? 'px-4 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer'
                  : 'px-4 py-1.5 rounded-full border border-outline-variant bg-surface-container-low text-on-surface font-label text-label-md cursor-pointer hover:border-primary'
              }
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="divide-y divide-outline-variant border-y border-outline-variant bg-surface-container-low rounded-lg px-gutter-lg">
          {filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="py-gutter-md">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                  className="w-full flex items-center justify-between gap-gutter-md text-left cursor-pointer"
                >
                  <span className="font-title text-title-md text-on-surface">{faq.question}</span>
                  <span
                    className={`material-symbols-outlined text-title-lg text-primary transition-transform duration-180 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="pt-gutter-sm text-on-surface-variant">
                    <p className="font-body text-body-md">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
