import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { CERTIFICATION_COURSES, PRODUCTS, SITE_IMAGES } from '../data/catalog';

export const CoursesPage: React.FC = () => {
  const { addToCart, navigate } = useStore();
  const [priorCredit, setPriorCredit] = useState<'none' | 'degree1' | 'degree2'>('none');
  const [selectedFormats, setSelectedFormats] = useState<Record<string, string>>({
    'reiki-master': 'Streaming / Digital',
    'chakra-aura': 'Streaming / Digital',
    psychic: 'Streaming / Digital',
  });

  const creditDiscount = priorCredit === 'degree1' ? 30 : priorCredit === 'degree2' ? 65 : 0;

  return (
    <main className="pt-28 pb-section lg:pb-section-lg">
      {/* Intro Hero */}
      <section className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin pb-12">
        <div className="rounded-xl bg-soft-sage border border-outline-variant p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-gold-text">Self-Paced Practitioner Paths</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-soft-sage">
              Healer &amp; Psychic Certification Courses
            </h1>
            <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
              Join over 350,000 students attuned worldwide. Study Steve Murray&apos;s complete books, step-by-step videos, and recorded attunements on your own schedule—and receive your official certificate upon completion.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#reiki-master"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('reiki-master')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90"
              >
                Compare Programs
              </a>
              <a
                href="/about#financing"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/about#financing');
                }}
                className="px-6 py-3 rounded-full border border-outline bg-surface-container-low text-on-surface font-label text-label-lg hover:bg-surface"
              >
                Financing &amp; Credit Info
              </a>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-lg bg-surface-container">
              <img
                src={SITE_IMAGES.reikiCertificationStudy}
                alt="Reiki Certification study desk and manuals"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Course Detail Cards */}
      <section className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-10">
        {CERTIFICATION_COURSES.map((course) => {
          const baseProduct = PRODUCTS.find((p) => p.id === course.productId) || PRODUCTS[0];
          const chosenFmt = selectedFormats[course.id] || 'Streaming / Digital';
          const physicalExtra = chosenFmt === 'Physical Edition' ? 20 : 0;
          const discount = course.id === 'reiki-master' ? creditDiscount : 0;
          const finalPrice = Math.max(49, course.priceMin + physicalExtra - discount);

          const productForCart = {
            ...baseProduct,
            price: finalPrice,
            title:
              course.id === 'reiki-master' && creditDiscount > 0
                ? `${course.title} (Prior Degree Credit)`
                : course.title,
          };

          return (
            <article
              key={course.id}
              id={course.anchor}
              className="scroll-mt-28 rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
            >
              <div className="lg:col-span-4">
                <div className="aspect-[4/3] rounded-md bg-surface-container flex items-center justify-center p-6">
                  <img
                    src={course.img}
                    alt={course.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-auto object-contain rounded-xs shadow-md"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-gutter-md">
                <div>
                  <span className="font-label text-label-sm uppercase text-gold-text">{course.kicker}</span>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface mt-1">
                    {course.title}
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant mt-2 max-w-2xl">{course.description}</p>
                </div>

                {/* Attunements & Curriculum */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg py-4 border-y border-outline-variant">
                  <div>
                    <h3 className="font-title text-title-md text-on-surface mb-2">Included Attunements</h3>
                    <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
                      {course.attunements.map((att) => (
                        <li key={att} className="flex items-start gap-2">
                          <span className="material-symbols-outlined text-body-md text-primary mt-0.5" aria-hidden="true">
                            check_circle
                          </span>
                          <span>{att}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-title text-title-md text-on-surface mb-2">Materials &amp; Certification</h3>
                    <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
                      {course.curriculum.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="material-symbols-outlined text-body-md text-gold-text mt-0.5" aria-hidden="true">
                            menu_book
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Prior Degree Credit Selector for Reiki Master */}
                {course.id === 'reiki-master' && (
                  <div className="rounded-md bg-soft-sage/70 border border-outline-variant p-gutter-md flex flex-col gap-2">
                    <span className="font-label text-label-md text-on-soft-sage">
                      Prior Reiki Training Credit (1st or 2nd Degree)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { id: 'none', label: 'Full Certification (1st, 2nd & Master)' },
                          { id: 'degree1', label: 'Have 1st Degree (-$30)' },
                          { id: 'degree2', label: 'Have 1st & 2nd Degree (-$65)' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPriorCredit(opt.id)}
                          className={
                            priorCredit === opt.id
                              ? 'px-3.5 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer'
                              : 'px-3.5 py-1.5 rounded-full border border-outline-variant bg-surface-container-low text-on-surface font-label text-label-md cursor-pointer hover:border-primary'
                          }
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    <p className="font-body text-body-sm text-on-surface-variant">{course.priorCreditNote}</p>
                  </div>
                )}

                {/* Format + CTA Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-1">
                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap gap-2">
                      {['Streaming / Digital', 'Physical Edition'].map((fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setSelectedFormats((prev) => ({ ...prev, [course.id]: fmt }))}
                          className={
                            chosenFmt === fmt
                              ? 'px-3.5 py-1.5 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer'
                              : 'px-3.5 py-1.5 rounded-full border border-outline-variant bg-surface text-on-surface font-label text-label-md cursor-pointer hover:border-primary'
                          }
                        >
                          {fmt}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-headline text-headline-md text-primary tabular-nums">
                        ${finalPrice.toFixed(2)}
                      </span>
                      <span className="font-body text-body-md text-on-surface-variant line-through tabular-nums">
                        ${(course.origMin + physicalExtra).toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={(e) => addToCart(productForCart, chosenFmt, e.currentTarget)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        shopping_bag
                      </span>
                      <span>Enroll Now</span>
                    </button>
                    <a
                      href={`/product?id=${course.productId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(`/product?id=${course.productId}`);
                      }}
                      className="px-5 py-3 rounded-full border border-outline text-on-surface font-label text-label-lg hover:bg-soft-sage"
                    >
                      Course Details
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
};
