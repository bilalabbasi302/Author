import React, { useEffect, useState } from 'react';
import { Hero3DStage } from '../components/Hero3DStage';
import { useStore } from '../context/StoreContext';
import { FAQ_ITEMS, PRODUCTS, SITE_IMAGES } from '../data/catalog';

export const HomePage: React.FC = () => {
  const { navigate, addToCart, setTrailerOpen } = useStore();
  const [featuredFilter, setFeaturedFilter] = useState<'All' | 'Books' | 'DVDs'>('All');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  // Scroll reveal observer
  useEffect(() => {
    const els = document.querySelectorAll('.reveal-up');
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) en.target.classList.add('is-visible');
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const featuredItems = PRODUCTS.filter((p) => p.featuredInHero)
    .filter((p) => featuredFilter === 'All' || p.group === featuredFilter)
    .slice(0, 8);

  const reikiBook = PRODUCTS.find((p) => p.id === '21st-century-reiki') || PRODUCTS[0];
  const becomeMasterDvd = PRODUCTS.find((p) => p.id === 'become-reiki-master') || PRODUCTS[1];
  const chakraCourseImg =
    PRODUCTS.find((p) => p.id === 'chakra-aura-course')?.img || SITE_IMAGES.reikiCertificationStudy;
  const psychicCourseImg =
    PRODUCTS.find((p) => p.id === 'ultimate-guide-5')?.img || SITE_IMAGES.psychicSanctuary;
  const contactDeadImg = PRODUCTS.find((p) => p.id === 'contact-dead')?.img || becomeMasterDvd.img;

  return (
    <main>
      {/* 1. SIGNATURE INTERACTIVE 3D HERO SECTION */}
      <Hero3DStage />

      {/* 2. SPECIAL OFFERS & ANNOUNCEMENTS STRIP */}
      <section
        aria-label="Current Offers and Announcements"
        className="bg-deep-forest text-on-deep-forest border-y border-champagne-gold/30 overflow-hidden py-3.5"
      >
        <div className="animate-marquee flex items-center gap-12 whitespace-nowrap font-label text-label-md">
          {[0, 1].map((dup) => (
            <React.Fragment key={dup}>
              <span className="inline-flex items-center gap-2">
                <span className="text-gold-light">♦</span> Sale! All Items 33% Off
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-gold-light">♦</span> Free USA Shipping · Flat Foreign Shipping
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-gold-light">♦</span> All Programs Available in Physical or Streaming/Digital Formats
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-gold-light">♦</span> Bought &ldquo;21st Century Reiki Updated Methods&rdquo;? Enter book
                code for 3 Free Downloadable Files
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="text-gold-light">♦</span> Spend $49+ receive 2 Single Titles Free · Spend $99+ receive 4
                Single Titles Free
              </span>
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* 3. EXPLORE PRODUCT CATEGORIES (ASYMMETRICAL EDITORIAL SHOWCASE) */}
      <section className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin py-section lg:py-section-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-12 reveal-up">
          <div>
            <span className="font-label text-label-md uppercase text-gold-text">Curated Teachings</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mt-2">
              Explore Sacred Categories
            </h2>
          </div>
          <a
            href="/shop"
            onClick={(e) => {
              e.preventDefault();
              navigate('/shop');
            }}
            className="font-label text-label-lg text-primary inline-flex items-center gap-1 hover:gap-2 transition-all"
          >
            <span>Browse All 65+ Titles</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
          {/* Large Left Feature: Certification Courses */}
          <a
            href="/courses"
            onClick={(e) => {
              e.preventDefault();
              navigate('/courses');
            }}
            className="md:col-span-7 group rounded-lg bg-soft-sage border border-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg overflow-hidden reveal-up hover:border-primary transition-colors"
          >
            <div className="flex flex-col gap-2 max-w-md">
              <span className="font-label text-label-sm uppercase text-gold-text">Self-Paced Mastery</span>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-soft-sage">
                Reiki Certification Courses
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Study at your own pace with Steve Murray&apos;s complete books, DVDs, and attunements. Receive credit for
                prior 1st or 2nd degree training.
              </p>
            </div>
            <div className="grid grid-cols-12 gap-gutter-md items-end">
              <div className="col-span-7 aspect-[4/3] rounded-md overflow-hidden shadow-md bg-surface-container">
                <img
                  src={SITE_IMAGES.reikiCertificationStudy}
                  alt="Reiki Certification study materials"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="col-span-5 flex flex-col items-start gap-3">
                <span className="font-headline text-headline-sm text-primary tabular-nums">From $50.23</span>
                <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md">
                  Explore Courses →
                </span>
              </div>
            </div>
          </a>

          {/* Right Stack: Books & DVDs */}
          <div className="md:col-span-5 flex flex-col gap-gutter-lg">
            <a
              href="/shop?cat=books"
              onClick={(e) => {
                e.preventDefault();
                navigate('/shop?cat=books');
              }}
              className="group rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex items-center gap-gutter-lg reveal-up hover:border-primary transition-colors"
            >
              <img
                src={reikiBook.img}
                alt="21st Century Reiki Book"
                referrerPolicy="no-referrer"
                className="w-24 h-36 object-cover rounded-xs shadow-md group-hover:-translate-y-1 transition-transform duration-500 shrink-0 bg-surface-container"
              />
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm uppercase text-gold-text">Print &amp; eBook</span>
                <h3 className="font-headline text-headline-md text-on-surface">Books</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Reiki, Psychic, Chakra, Aura, Shaman, Pet Healing &amp; Self-Help.
                </p>
                <span className="font-label text-label-md text-primary mt-1">Shop Books →</span>
              </div>
            </a>

            <a
              href="/shop?cat=dvds"
              onClick={(e) => {
                e.preventDefault();
                navigate('/shop?cat=dvds');
              }}
              className="group rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex items-center gap-gutter-lg reveal-up hover:border-primary transition-colors"
            >
              <img
                src={becomeMasterDvd.img}
                alt="Become a 21st Century Reiki Master DVD"
                referrerPolicy="no-referrer"
                className="w-28 h-28 object-cover rounded-xs shadow-md group-hover:-translate-y-1 transition-transform duration-500 shrink-0 bg-surface-container"
              />
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-sm uppercase text-gold-text">Physical &amp; Streaming</span>
                <h3 className="font-headline text-headline-md text-on-surface">DVDs &amp; Streaming</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Step-by-step attunements, energy healing &amp; spirit contact films.
                </p>
                <span className="font-label text-label-md text-primary mt-1">Shop DVDs →</span>
              </div>
            </a>
          </div>

          {/* Bottom Row: CDs, Healing Sessions, Psychic Readings */}
          <a
            href="/shop?cat=cds"
            onClick={(e) => {
              e.preventDefault();
              navigate('/shop?cat=cds');
            }}
            className="md:col-span-4 group rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md reveal-up hover:border-primary transition-colors"
          >
            <div>
              <span className="font-label text-label-sm uppercase text-gold-text">Audio &amp; Music</span>
              <h3 className="font-headline text-headline-md text-on-surface mt-1">CDs &amp; Audio Programs</h3>
              <p className="font-body text-body-sm text-on-surface-variant mt-2">
                Reiki, Grounding, Aura, Chakra, Psychic &amp; Complete 8-CD Music Set.
              </p>
            </div>
            <span className="font-label text-label-md text-primary">Explore Audio →</span>
          </a>

          <a
            href="/sessions#healing"
            onClick={(e) => {
              e.preventDefault();
              navigate('/sessions#healing');
            }}
            className="md:col-span-4 group rounded-lg bg-soft-sage/60 border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md reveal-up hover:border-primary transition-colors"
          >
            <div>
              <span className="font-label text-label-sm uppercase text-gold-text">1-on-1 Consultation</span>
              <h3 className="font-headline text-headline-md text-on-surface mt-1">Healing Sessions</h3>
              <p className="font-body text-body-sm text-on-surface-variant mt-2">
                Private energy healing sessions with Steve Murray. Free consultation available.
              </p>
            </div>
            <span className="font-label text-label-md text-primary">Request Consultation →</span>
          </a>

          <a
            href="/sessions#psychic"
            onClick={(e) => {
              e.preventDefault();
              navigate('/sessions#psychic');
            }}
            className="md:col-span-4 group rounded-lg bg-muted-lavender border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md reveal-up hover:border-primary transition-colors"
          >
            <div>
              <span className="font-label text-label-sm uppercase text-gold-text">Spiritual Guidance</span>
              <h3 className="font-headline text-headline-md text-on-muted-lavender mt-1">Psychic Readings</h3>
              <p className="font-body text-body-sm text-on-surface-variant mt-2">
                Compassionate intuitive readings with Steve Murray. Free consultation.
              </p>
            </div>
            <span className="font-label text-label-md text-primary">Explore Readings →</span>
          </a>
        </div>
      </section>

      {/* 4. REIKI CERTIFICATION COURSES (SAGE GREEN SECTION) */}
      <section className="bg-soft-sage border-y border-outline-variant py-section lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin">
          <div className="max-w-2xl mb-12 reveal-up">
            <span className="font-label text-label-md uppercase text-gold-text">Certified Practitioner Paths</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-soft-sage mt-2">
              Healer &amp; Psychic Certification Courses
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mt-3">
              Study at your own pace and become certified upon completion. Already a 1st or 2nd degree Reiki Healer?
              Receive credit for your prior training and complete only the remaining programs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {/* Course 1 */}
            <article className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm reveal-up">
              <div className="flex flex-col gap-gutter-sm">
                <div className="aspect-[4/3] rounded-md overflow-hidden bg-surface-container flex items-center justify-center p-4">
                  <img
                    src={becomeMasterDvd.img}
                    alt="Reiki Master Certification Program"
                    referrerPolicy="no-referrer"
                    className="h-full w-auto object-contain rounded-xs shadow"
                  />
                </div>
                <span className="font-label text-label-sm uppercase text-gold-text mt-2">
                  Complete Mastery · 33% Off
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">Reiki Master Certification Program</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Includes all programs, books, and 1st, 2nd &amp; Master Attunements needed to become a Certified Reiki
                  Master.
                </p>
              </div>
              <div className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-2">
                <div>
                  <span className="font-headline text-headline-sm text-primary tabular-nums">$133.35 – $153.35</span>
                  <span className="block font-body text-body-sm text-on-surface-variant line-through tabular-nums">
                    $399.00 – $419.00
                  </span>
                </div>
                <a
                  href="/courses#reiki-master"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/courses#reiki-master');
                  }}
                  className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:opacity-90 whitespace-nowrap shrink-0"
                >
                  Explore Course
                </a>
              </div>
            </article>

            {/* Course 2 */}
            <article className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm reveal-up">
              <div className="flex flex-col gap-gutter-sm">
                <div className="aspect-[4/3] rounded-md overflow-hidden bg-surface-container flex items-center justify-center p-4">
                  <img
                    src={chakraCourseImg}
                    alt="Chakra and Aura Healer Certification Program"
                    referrerPolicy="no-referrer"
                    className="h-full w-auto object-contain rounded-xs shadow"
                  />
                </div>
                <span className="font-label text-label-sm uppercase text-gold-text mt-2">
                  Energy Anatomy · Self-Paced
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">Chakra &amp; Aura Healer Certification</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Master chakra balancing, aura attunements, and energy clearing. No prior Reiki Master degree required.
                </p>
              </div>
              <div className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-2">
                <div>
                  <span className="font-headline text-headline-sm text-primary tabular-nums">$50.23 – $70.23</span>
                  <span className="block font-body text-body-sm text-on-surface-variant line-through tabular-nums">
                    $194.95 – $214.95
                  </span>
                </div>
                <a
                  href="/courses#chakra-aura"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/courses#chakra-aura');
                  }}
                  className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:opacity-90 whitespace-nowrap shrink-0"
                >
                  Explore Course
                </a>
              </div>
            </article>

            {/* Course 3 */}
            <article className="rounded-lg bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md shadow-sm reveal-up">
              <div className="flex flex-col gap-gutter-sm">
                <div className="aspect-[4/3] rounded-md overflow-hidden bg-surface-container flex items-center justify-center p-4">
                  <img
                    src={psychicCourseImg}
                    alt="Psychic Certification Program"
                    referrerPolicy="no-referrer"
                    className="h-full w-auto object-contain rounded-xs shadow"
                  />
                </div>
                <span className="font-label text-label-sm uppercase text-gold-text mt-2">
                  Intuitive Development · Certified
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">Psychic Certification Program</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Includes Psychic Attunements #1–#3 and training to open clairvoyance and launch your own practice.
                </p>
              </div>
              <div className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-2">
                <div>
                  <span className="font-headline text-headline-sm text-primary tabular-nums">$50.23 – $70.23</span>
                  <span className="block font-body text-body-sm text-on-surface-variant line-through tabular-nums">
                    $194.95 – $214.95
                  </span>
                </div>
                <a
                  href="/courses#psychic"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/courses#psychic');
                  }}
                  className="px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md hover:opacity-90 whitespace-nowrap shrink-0"
                >
                  Explore Course
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS & BESTSELLERS */}
      <section className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin py-section lg:py-section-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-10 reveal-up">
          <div>
            <span className="font-label text-label-md uppercase text-gold-text">33% Off Storewide</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mt-2">
              Featured Books &amp; Programs
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter featured products">
            {(
              [
                { key: 'All', label: 'All' },
                { key: 'Books', label: 'Books' },
                { key: 'DVDs', label: 'DVDs & Streaming' },
              ] as const
            ).map((tab) => {
              const active = featuredFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFeaturedFilter(tab.key)}
                  className={
                    active
                      ? 'feat-tab px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer'
                      : 'feat-tab px-4 py-2 rounded-full border border-outline-variant bg-surface-container-low text-on-surface font-label text-label-md cursor-pointer hover:border-primary'
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div id="featured-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {featuredItems.map((p) => (
            <article
              key={p.id}
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className="group rounded-md bg-surface-container-lowest border border-outline-variant p-gutter-md flex flex-col justify-between gap-gutter-md hover:border-primary transition-colors"
            >
              <div>
                <div className="relative aspect-[3/4] rounded-sm overflow-hidden bg-surface-container mb-gutter-md flex items-center justify-center p-4">
                  <img
                    src={p.img}
                    alt={p.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-auto object-contain rounded-xs shadow-md group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-deep-forest text-on-deep-forest font-label text-label-sm">
                    33% Off
                  </span>
                </div>
                <span className="font-label text-label-sm uppercase text-gold-text">{p.category}</span>
                <h3 className="font-headline text-headline-sm text-on-surface mt-1">{p.title}</h3>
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
                    onClick={(e) => addToCart(p, 'Physical Edition', e.currentTarget)}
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
      </section>

      {/* 6. FEATURED VIDEO & NEW RELEASES */}
      <section className="bg-deep-forest text-on-deep-forest py-section lg:py-section-lg">
        <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 flex justify-center reveal-up">
            <div className="relative p-6 rounded-xl bg-surface-container-low/10 border border-champagne-gold/30 shadow-2xl">
              <img
                src={contactDeadImg}
                alt="Learn How to Contact the Dead"
                referrerPolicy="no-referrer"
                className="w-64 md:w-72 rounded-sm shadow-2xl"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md reveal-up">
            <span className="font-label text-label-md uppercase text-gold-light">Featured Film &amp; New Release</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-deep-forest">
              Learn How to Contact the Dead
            </h2>
            <p className="font-body text-body-lg text-warm-ivory/85 max-w-2xl">
              See Steve Murray contact the dead, sharing his step-by-step methods so beginners can connect through
              mediumship, séance, and spirit board—plus a bonus clairvoyance attunement included in the film.
            </p>
            <div className="flex items-baseline gap-gutter-sm">
              <span className="font-headline text-headline-md text-gold-light tabular-nums">$16.72</span>
              <span className="font-body text-body-md text-warm-ivory/60 line-through tabular-nums">$24.95</span>
              <span className="font-label text-label-sm uppercase px-2.5 py-0.5 rounded-full bg-champagne-gold/20 text-gold-light ml-2">
                DVD &amp; Streaming
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm pt-2">
              <button
                id="watch-trailer-btn"
                type="button"
                onClick={() => setTrailerOpen(true)}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-champagne-gold text-on-champagne-gold font-label text-label-lg hover:opacity-90 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  play_circle
                </span>
                <span>Watch Trailer</span>
              </button>
              <a
                href="/product?id=contact-dead"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/product?id=contact-dead');
                }}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full border border-warm-ivory/40 text-warm-ivory hover:bg-warm-ivory/10 font-label text-label-lg"
              >
                <span>Shop Now</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 7. MEET STEVE MURRAY */}
      <section className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin py-section lg:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5 reveal-up">
            <div className="aspect-[3/4] rounded-lg overflow-hidden border border-outline-variant shadow-lg bg-surface-container">
              <img
                src={SITE_IMAGES.stevePortrait}
                alt="Steve Murray — Reiki Master, Psychic & Author"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-gutter-md reveal-up">
            <span className="font-label text-label-md uppercase text-gold-text">Founder &amp; Teacher</span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface">Meet Steve Murray</h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              Steve Murray has taught and attuned Reiki to over 350,000 students globally through his books, DVDs, and
              self-paced certification programs. A Reiki Master, spiritualist, psychic, and certified medical
              hypnotherapist with over 25 years of experience, Steve is the bestselling author of more than 65 books and
              DVDs.
            </p>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              He has also developed guided cancer imagery programs used in cancer hospitals and outpatient clinics across
              the country. Today, Steve lives in Las Vegas and continues guiding students and clients worldwide.
            </p>
            <div className="pt-2">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/about');
                }}
                className="inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90"
              >
                <span>Meet Steve</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. HEALING SESSIONS & PSYCHIC READINGS */}
      <section className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin pb-section lg:pb-section-lg grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
        {/* Healing Sessions */}
        <article className="rounded-lg bg-soft-sage border border-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg reveal-up">
          <div className="flex flex-col gap-gutter-md">
            <div className="aspect-[4/3] rounded-md overflow-hidden bg-surface-container">
              <img
                src={SITE_IMAGES.healingSession}
                alt="Private Reiki Healing Session sanctuary"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-label text-label-sm uppercase text-gold-text">Private Energy Work</span>
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-soft-sage">
              Healing Sessions with Steve Murray
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Experience a deeply restorative, one-on-one Reiki energy healing session tailored to your personal spiritual
              and emotional balance. Spiritual wellness sessions are complementary practices and not a substitute for
              licensed medical care.
            </p>
          </div>
          <a
            href="/sessions#healing"
            onClick={(e) => {
              e.preventDefault();
              navigate('/sessions#healing');
            }}
            className="self-start inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90"
          >
            <span>Book Free Consultation</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </article>

        {/* Psychic Readings */}
        <article className="rounded-lg bg-muted-lavender border border-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg reveal-up">
          <div className="flex flex-col gap-gutter-md">
            <div className="aspect-[4/3] rounded-md overflow-hidden bg-surface-container">
              <img
                src={SITE_IMAGES.psychicSanctuary}
                alt="Psychic Reading consultation space"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="font-label text-label-sm uppercase text-gold-text">Intuitive Guidance</span>
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-muted-lavender">
              Psychic Readings with Steve Murray
            </h3>
            <p className="font-body text-body-md text-on-surface-variant">
              Connect with clarity and compassion through a private psychic reading or spirit contact consultation. Begin
              with a complimentary consultation to discuss your questions and intentions.
            </p>
          </div>
          <a
            href="/sessions#psychic"
            onClick={(e) => {
              e.preventDefault();
              navigate('/sessions#psychic');
            }}
            className="self-start inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90"
          >
            <span>Request Free Consultation</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </article>
      </section>

      {/* 9. FREQUENTLY ASKED QUESTIONS */}
      <section className="max-w-4xl mx-auto px-gutter-md lg:px-page-margin pb-section lg:pb-section-lg reveal-up">
        <div className="text-center mb-10">
          <span className="font-label text-label-md uppercase text-gold-text">Answers &amp; Guidance</span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        <div
          data-component-id="accordion-group"
          data-component-type="accordion"
          data-component-variant="group"
          className="divide-y divide-outline-variant border-y border-outline-variant bg-surface-container-low rounded-lg px-gutter-lg"
        >
          {FAQ_ITEMS.slice(0, 4).map((faq) => {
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
