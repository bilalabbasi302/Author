import React, { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { SITE_IMAGES } from '../data/catalog';

export const SessionsPage: React.FC = () => {
  const { hash, consultations, submitConsultation } = useStore();

  const [sessionType, setSessionType] = useState<'Healing Session' | 'Psychic Reading'>(
    hash === 'psychic' ? 'Psychic Reading' : 'Healing Session'
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredTime, setPreferredTime] = useState('Weekday Afternoon (PT)');
  const [intentions, setIntentions] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (hash === 'psychic') setSessionType('Psychic Reading');
    else if (hash === 'healing') setSessionType('Healing Session');
  }, [hash]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setFormError('Please provide your name and email address so Steve can reply.');
      return;
    }
    const created = submitConsultation({
      type: sessionType,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      preferredTime,
      intentions: intentions.trim(),
    });
    setFormError('');
    setSubmittedId(created.id);
    setName('');
    setEmail('');
    setPhone('');
    setIntentions('');
  };

  const selectAndScrollToForm = (type: 'Healing Session' | 'Psychic Reading') => {
    setSessionType(type);
    setSubmittedId(null);
    document.getElementById('consultation-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="pt-28 pb-section lg:pb-section-lg">
      {/* Page Intro */}
      <section className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin pb-12">
        <div className="max-w-2xl">
          <span className="font-label text-label-md uppercase text-gold-text">1-on-1 Private Guidance</span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mt-2">
            Healing Sessions &amp; Psychic Readings
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant mt-3">
            Connect directly with Steve Murray by phone, video, or in Las Vegas. Begin with a complimentary consultation to discuss your personal healing goals or spiritual questions.
          </p>
        </div>
      </section>

      {/* Two Sanctuary Cards */}
      <section className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 md:grid-cols-2 gap-gutter-lg pb-16">
        <article
          id="healing"
          className="scroll-mt-28 rounded-lg bg-soft-sage border border-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
        >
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
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-soft-sage">
              Healing Sessions with Steve Murray
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Experience a deeply restorative, one-on-one Reiki energy healing session tailored to your personal spiritual and emotional balance. Available in-person in Las Vegas or long-distance worldwide.
            </p>
            <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
              <li>· Chakra alignment, aura clearing &amp; gentle energetic restoration</li>
              <li>· Complimentary initial phone or email consultation</li>
              <li>· Complementary spiritual wellness practice (not a substitute for licensed medical care)</li>
            </ul>
          </div>
          <button
            type="button"
            onClick={() => selectAndScrollToForm('Healing Session')}
            className="self-start inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90 cursor-pointer"
          >
            <span>Book Free Healing Consultation</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </article>

        <article
          id="psychic"
          className="scroll-mt-28 rounded-lg bg-muted-lavender border border-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg"
        >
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
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-muted-lavender">
              Psychic Readings with Steve Murray
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Connect with clarity and compassion through a private psychic reading or spirit contact consultation. Discuss life transitions, intuitive direction, or loved ones in spirit.
            </p>
            <ul className="flex flex-col gap-1.5 font-body text-body-sm text-on-surface-variant">
              <li>· Clairvoyant life guidance, mediumship &amp; soul insight</li>
              <li>· Calm, grounded, non-judgmental conversation</li>
              <li>· Free 10-minute introductory consultation before booking</li>
            </ul>
          </div>
          <button
            type="button"
            onClick={() => selectAndScrollToForm('Psychic Reading')}
            className="self-start inline-flex items-center gap-2 px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90 cursor-pointer"
          >
            <span>Request Free Reading Consultation</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </article>
      </section>

      {/* Free Consultation Form */}
      <section id="consultation-form" className="max-w-3xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg lg:p-gutter-xl shadow-sm">
          <div className="mb-6">
            <span className="font-label text-label-md uppercase text-gold-text">Complimentary Consultation</span>
            <h2 className="font-display text-headline-lg text-on-surface mt-1">
              Request Your Free Consultation
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mt-1">
              Direct inquiries also welcome at <span className="text-primary font-medium">vegasspiritualist@gmail.com</span>.
            </p>
          </div>

          {submittedId ? (
            <div className="rounded-lg bg-soft-sage border border-outline-variant p-gutter-lg flex flex-col gap-3">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined" aria-hidden="true">
                  check_circle
                </span>
                <h3 className="font-headline text-headline-sm">Consultation Request Confirmed ({submittedId})</h3>
              </div>
              <p className="font-body text-body-md text-on-surface-variant">
                Thank you for reaching out. Steve Murray&apos;s office has logged your {sessionType.toLowerCase()} consultation request and will reply within 1 business day.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedId(null)}
                className="self-start px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="flex flex-wrap gap-2">
                {(['Healing Session', 'Psychic Reading'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setSessionType(type)}
                    className={
                      sessionType === type
                        ? 'px-4 py-2 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer'
                        : 'px-4 py-2 rounded-full border border-outline-variant bg-surface text-on-surface font-label text-label-md cursor-pointer'
                    }
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1" htmlFor="cons-name">
                    Full Name
                  </label>
                  <input
                    id="cons-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-md border border-outline-variant bg-surface text-body-md text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1" htmlFor="cons-email">
                    Email Address
                  </label>
                  <input
                    id="cons-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-md border border-outline-variant bg-surface text-body-md text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1" htmlFor="cons-phone">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="cons-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(555) 234-5678"
                    className="w-full px-4 py-2.5 rounded-md border border-outline-variant bg-surface text-body-md text-on-surface focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-md text-on-surface mb-1" htmlFor="cons-time">
                    Preferred Window
                  </label>
                  <select
                    id="cons-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-md border border-outline-variant bg-surface text-body-md text-on-surface focus:outline-none focus:border-primary"
                  >
                    <option value="Weekday Morning (PT)">Weekday Morning (PT)</option>
                    <option value="Weekday Afternoon (PT)">Weekday Afternoon (PT)</option>
                    <option value="Early Evening (PT)">Early Evening (PT)</option>
                    <option value="Weekend Consultation">Weekend Consultation</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-label text-label-md text-on-surface mb-1" htmlFor="cons-intentions">
                  Questions or Intentions
                </label>
                <textarea
                  id="cons-intentions"
                  rows={4}
                  value={intentions}
                  onChange={(e) => setIntentions(e.target.value)}
                  placeholder="Share briefly what you hope to focus on during your consultation..."
                  className="w-full px-4 py-2.5 rounded-md border border-outline-variant bg-surface text-body-md text-on-surface focus:outline-none focus:border-primary"
                />
              </div>

              {formError && <p className="font-body text-body-sm text-error">{formError}</p>}

              <button
                type="submit"
                className="self-start px-8 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90 cursor-pointer"
              >
                Request Free Consultation
              </button>
            </form>
          )}

          {consultations.length > 0 && (
            <div className="mt-8 pt-6 border-t border-outline-variant">
              <h3 className="font-title text-title-md text-on-surface mb-3">Your Recent Consultation Requests</h3>
              <div className="flex flex-col gap-2">
                {consultations.map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-md bg-surface border border-outline-variant text-body-sm"
                  >
                    <div>
                      <span className="font-medium text-on-surface">{c.type}</span> ·{' '}
                      <span className="text-on-surface-variant">{c.preferredTime}</span>
                    </div>
                    <span className="font-label text-label-sm text-primary">
                      {c.id} · {c.createdAt}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
