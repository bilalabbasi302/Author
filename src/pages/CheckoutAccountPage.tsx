import React, { useEffect, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { BONUS_SINGLE_TITLES } from '../data/catalog';

export const CheckoutAccountPage: React.FC = () => {
  const {
    hash,
    navigate,
    cart,
    updateQty,
    cartSubtotal,
    orders,
    placeOrder,
    redeemedCodes,
    consultations,
  } = useStore();

  const [activeTab, setActiveTab] = useState<'checkout' | 'account'>(hash === 'account' ? 'account' : 'checkout');
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [cityPostal, setCityPostal] = useState('');
  const [shippingRegion, setShippingRegion] = useState<'USA' | 'International'>('USA');
  const [selectedBonuses, setSelectedBonuses] = useState<string[]>([]);
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (hash === 'account') setActiveTab('account');
    else setActiveTab('checkout');
  }, [hash]);

  const bonusLimit = cartSubtotal >= 99 ? 4 : cartSubtotal >= 49 ? 2 : 0;
  const hasPhysicalItems = cart.some((item) => item.format === 'Physical Edition');
  const shippingCost = !hasPhysicalItems || shippingRegion === 'USA' ? 0 : 14.95;
  const orderTotal = cartSubtotal + shippingCost;

  const toggleBonus = (title: string) => {
    setSelectedBonuses((prev) => {
      if (prev.includes(title)) return prev.filter((t) => t !== title);
      if (prev.length >= bonusLimit) return [...prev.slice(1), title];
      return [...prev, title];
    });
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) {
      setFormError('Your cart is empty. Add a book, DVD, or course before checking out.');
      return;
    }
    if (!customerName.trim() || !email.trim()) {
      setFormError('Please enter your full name and email address.');
      return;
    }
    const order = placeOrder({
      customerName: customerName.trim(),
      email: email.trim(),
      shippingRegion,
      items: cart,
      bonusTitles: selectedBonuses.slice(0, bonusLimit),
      subtotal: cartSubtotal,
      shipping: shippingCost,
      total: orderTotal,
    });
    setFormError('');
    setConfirmedOrderId(order.id);
    setSelectedBonuses([]);
  };

  return (
    <main className="pt-28 pb-section lg:pb-section-lg">
      <div className="max-w-[1360px] mx-auto px-gutter-md lg:px-page-margin">
        {/* Header + Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md pb-8 border-b border-outline-variant mb-10">
          <div>
            <span className="font-label text-label-md uppercase text-gold-text">33% Off · Free USA Shipping</span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-surface mt-2">
              {activeTab === 'checkout' ? 'Cart & Checkout' : 'Customer Account'}
            </h1>
          </div>
          <div className="flex items-center gap-2 p-1 rounded-full bg-surface-container border border-outline-variant self-start">
            <button
              type="button"
              onClick={() => {
                setActiveTab('checkout');
                navigate('/checkout');
              }}
              className={
                activeTab === 'checkout'
                  ? 'px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer'
                  : 'px-5 py-2 rounded-full text-on-surface font-label text-label-md cursor-pointer hover:text-primary'
              }
            >
              Cart &amp; Checkout
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('account');
                navigate('/checkout#account');
              }}
              className={
                activeTab === 'account'
                  ? 'px-5 py-2 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer'
                  : 'px-5 py-2 rounded-full text-on-surface font-label text-label-md cursor-pointer hover:text-primary'
              }
            >
              Order History &amp; Codes ({orders.length})
            </button>
          </div>
        </div>

        {activeTab === 'checkout' ? (
          confirmedOrderId ? (
            <div className="max-w-2xl mx-auto rounded-xl bg-soft-sage border border-outline-variant p-gutter-xl text-center flex flex-col items-center gap-4">
              <span className="material-symbols-outlined text-display-lg text-primary" aria-hidden="true">
                verified
              </span>
              <h2 className="font-display text-headline-lg text-on-soft-sage">
                Order {confirmedOrderId} Confirmed
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Thank you for studying with Steve Murray. Your receipt and streaming access links are ready in your Customer Account tab.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmedOrderId(null);
                    setActiveTab('account');
                    navigate('/checkout#account');
                  }}
                  className="px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg cursor-pointer"
                >
                  View Order Receipt
                </button>
                <a
                  href="/shop"
                  onClick={(e) => {
                    e.preventDefault();
                    setConfirmedOrderId(null);
                    navigate('/shop');
                  }}
                  className="px-6 py-3 rounded-full border border-outline bg-surface-container-low text-on-surface font-label text-label-lg"
                >
                  Continue Shopping
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              {/* Left: Cart Items + Bonus Selector */}
              <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
                <div className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg">
                  <h2 className="font-headline text-headline-md text-on-surface mb-4">Your Selected Programs</h2>
                  {cart.length === 0 ? (
                    <div className="py-10 text-center flex flex-col items-center gap-4">
                      <p className="font-body text-body-md text-on-surface-variant">
                        Your shopping bag is currently empty.
                      </p>
                      <a
                        href="/shop"
                        onClick={(e) => {
                          e.preventDefault();
                          navigate('/shop');
                        }}
                        className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-label-md"
                      >
                        Browse Books &amp; Courses
                      </a>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {cart.map((item, idx) => (
                        <div
                          key={`${item.id}-${item.format}`}
                          className="flex items-center gap-4 p-3 rounded-md bg-surface border border-outline-variant"
                        >
                          <img
                            src={item.img}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="w-14 h-20 object-cover rounded-xs shrink-0 bg-surface-container"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="font-title text-title-md text-on-surface truncate">{item.title}</p>
                            <p className="font-body text-body-sm text-on-surface-variant">{item.format}</p>
                            <p className="font-label text-label-md text-primary tabular-nums mt-0.5">
                              ${(item.price * item.qty).toFixed(2)}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => updateQty(idx, -1)}
                              aria-label={`Remove one ${item.title}`}
                              className="w-8 h-8 rounded-full border border-outline-variant hover:bg-soft-sage cursor-pointer"
                            >
                              -
                            </button>
                            <span className="w-7 text-center font-label text-label-md tabular-nums">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(idx, 1)}
                              aria-label={`Add one ${item.title}`}
                              className="w-8 h-8 rounded-full border border-outline-variant hover:bg-soft-sage cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bonus Free Single Titles Selector */}
                <div className="rounded-xl bg-soft-sage border border-outline-variant p-gutter-lg flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-headline text-headline-sm text-on-soft-sage">Free Bonus Single Titles</h2>
                    <span className="font-label text-label-sm uppercase text-primary tabular-nums">
                      {bonusLimit > 0 ? `${selectedBonuses.length} / ${bonusLimit} Selected` : 'Spend $49+ to Unlock'}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {bonusLimit === 4
                      ? 'Your order qualifies for 4 Free Single Titles! Choose your 4 complimentary digital downloads below:'
                      : bonusLimit === 2
                      ? 'Your order qualifies for 2 Free Single Titles! Choose 2 below (or add $' +
                        (99 - cartSubtotal).toFixed(2) +
                        ' more for 4 free titles):'
                      : `Add $${Math.max(0, 49 - cartSubtotal).toFixed(2)} more to unlock 2 Free Single Titles ($99+ unlocks 4 Free Single Titles).`}
                  </p>
                  {bonusLimit > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {BONUS_SINGLE_TITLES.map((title) => {
                        const chosen = selectedBonuses.includes(title);
                        return (
                          <button
                            key={title}
                            type="button"
                            onClick={() => toggleBonus(title)}
                            className={
                              chosen
                                ? 'text-left px-3.5 py-2 rounded-md bg-primary text-on-primary font-body text-body-sm cursor-pointer flex items-center justify-between'
                                : 'text-left px-3.5 py-2 rounded-md bg-surface-container-low border border-outline-variant text-on-surface font-body text-body-sm cursor-pointer hover:border-primary flex items-center justify-between'
                            }
                          >
                            <span className="truncate">{title}</span>
                            {chosen && (
                              <span className="material-symbols-outlined text-body-md shrink-0" aria-hidden="true">
                                check
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Shipping & Order Form */}
              <div className="lg:col-span-5">
                <form
                  onSubmit={handleCheckout}
                  className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-sm"
                >
                  <h2 className="font-headline text-headline-md text-on-surface">Shipping &amp; Order Summary</h2>

                  <div className="flex gap-2">
                    {(['USA', 'International'] as const).map((region) => (
                      <button
                        key={region}
                        type="button"
                        onClick={() => setShippingRegion(region)}
                        className={
                          shippingRegion === region
                            ? 'flex-1 py-2 px-3 rounded-full bg-primary text-on-primary font-label text-label-md cursor-pointer'
                            : 'flex-1 py-2 px-3 rounded-full border border-outline-variant bg-surface text-on-surface font-label text-label-md cursor-pointer'
                        }
                      >
                        {region === 'USA' ? 'USA (Free Shipping)' : 'International (Flat Rate)'}
                      </button>
                    ))}
                  </div>

                  <div>
                    <label className="block font-label text-label-md text-on-surface mb-1" htmlFor="chk-name">
                      Full Name
                    </label>
                    <input
                      id="chk-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Student / Recipient Name"
                      className="w-full px-4 py-2.5 rounded-md border border-outline-variant bg-surface text-body-md text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block font-label text-label-md text-on-surface mb-1" htmlFor="chk-email">
                      Email (for Streaming Access &amp; Receipt)
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-md border border-outline-variant bg-surface text-body-md text-on-surface focus:outline-none focus:border-primary"
                    />
                  </div>

                  {hasPhysicalItems && (
                    <>
                      <div>
                        <label className="block font-label text-label-md text-on-surface mb-1" htmlFor="chk-addr">
                          Street Address
                        </label>
                        <input
                          id="chk-addr"
                          type="text"
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="123 Sanctuary Lane"
                          className="w-full px-4 py-2.5 rounded-md border border-outline-variant bg-surface text-body-md text-on-surface focus:outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block font-label text-label-md text-on-surface mb-1" htmlFor="chk-city">
                          City, State &amp; Postal Code
                        </label>
                        <input
                          id="chk-city"
                          type="text"
                          value={cityPostal}
                          onChange={(e) => setCityPostal(e.target.value)}
                          placeholder="Las Vegas, NV 89101"
                          className="w-full px-4 py-2.5 rounded-md border border-outline-variant bg-surface text-body-md text-on-surface focus:outline-none focus:border-primary"
                        />
                      </div>
                    </>
                  )}

                  <div className="border-t border-outline-variant pt-4 flex flex-col gap-2 text-body-md">
                    <div className="flex justify-between text-on-surface-variant">
                      <span>Subtotal (33% Off Applied)</span>
                      <span className="tabular-nums">${cartSubtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-on-surface-variant">
                      <span>Shipping ({hasPhysicalItems ? shippingRegion : 'Digital Delivery'})</span>
                      <span className="tabular-nums">{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between font-headline text-headline-md text-primary pt-2 border-t border-outline-variant">
                      <span>Total</span>
                      <span className="tabular-nums">${orderTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  {formError && <p className="font-body text-body-sm text-error">{formError}</p>}

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-primary text-on-primary font-label text-label-lg hover:opacity-90 shadow-md cursor-pointer"
                  >
                    Complete Order
                  </button>
                </form>
              </div>
            </div>
          )
        ) : (
          /* Customer Account Tab */
          <div id="account" className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
            <div className="lg:col-span-8 flex flex-col gap-6">
              <div className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg">
                <h2 className="font-headline text-headline-md text-on-surface mb-4">Your Order History</h2>
                {orders.length === 0 ? (
                  <p className="font-body text-body-md text-on-surface-variant py-6">
                    No orders placed yet. Any orders you complete will appear here with instant digital access and bonus titles.
                  </p>
                ) : (
                  <div className="flex flex-col gap-4">
                    {orders.map((ord) => (
                      <div key={ord.id} className="rounded-md bg-surface border border-outline-variant p-gutter-md flex flex-col gap-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-outline-variant">
                          <span className="font-title text-title-md text-on-surface">
                            Order {ord.id} · {ord.date}
                          </span>
                          <span className="font-headline text-headline-sm text-primary tabular-nums">
                            ${ord.total.toFixed(2)}
                          </span>
                        </div>
                        <ul className="font-body text-body-sm text-on-surface-variant flex flex-col gap-1">
                          {ord.items.map((item) => (
                            <li key={`${item.id}-${item.format}`}>
                              {item.qty}× {item.title} ({item.format})
                            </li>
                          ))}
                        </ul>
                        {ord.bonusTitles.length > 0 && (
                          <p className="font-body text-body-sm text-primary">
                            Free Bonus Titles: {ord.bonusTitles.join(', ')}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-6">
              <div className="rounded-xl bg-soft-sage border border-outline-variant p-gutter-lg">
                <h2 className="font-headline text-headline-sm text-on-soft-sage mb-2">Unlocked Book Codes</h2>
                {redeemedCodes.length === 0 ? (
                  <p className="font-body text-body-sm text-on-surface-variant">
                    No book codes redeemed yet. Visit the{' '}
                    <a
                      href="/product?id=21st-century-reiki"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('/product?id=21st-century-reiki');
                      }}
                      className="text-primary underline"
                    >
                      21st Century Reiki page
                    </a>{' '}
                    to unlock your 3 free files.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2 font-body text-body-sm text-on-soft-sage">
                    {redeemedCodes.map((c) => (
                      <div key={c} className="p-2.5 rounded-md bg-surface-container-low border border-outline-variant">
                        Code <span className="font-semibold">{c}</span> — 3 Companion Files Unlocked
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-xl bg-surface-container-low border border-outline-variant p-gutter-lg">
                <h2 className="font-headline text-headline-sm text-on-surface mb-2">Consultation Requests</h2>
                {consultations.length === 0 ? (
                  <p className="font-body text-body-sm text-on-surface-variant">
                    No private session consultations requested yet.
                  </p>
                ) : (
                  <div className="flex flex-col gap-2 font-body text-body-sm">
                    {consultations.map((c) => (
                      <div key={c.id} className="p-2.5 rounded-md bg-surface border border-outline-variant">
                        <p className="font-medium text-on-surface">{c.type}</p>
                        <p className="text-on-surface-variant">
                          {c.preferredTime} · {c.createdAt}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
