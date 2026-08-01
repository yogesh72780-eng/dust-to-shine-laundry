'use client';

import { Check, ArrowRight } from 'lucide-react';

const plans = [
  {
    title: 'Wash & Fold',
    price: '₹55',
    unit: '/kg',
    features: [
      'Machine wash',
      'Fabric-safe detergent',
      'Neat folding',
      'Doorstep pickup & delivery',
    ],
  },
  {
    title: 'Wash & Iron',
    price: '₹75',
    unit: '/kg',
    popular: true,
    features: [
      'Machine wash',
      'Steam ironing',
      'Premium finishing',
      'Doorstep pickup & delivery',
    ],
  },
  {
    title: 'Dry Cleaning',
    price: '₹129',
    unit: ' starting',
    features: [
      'Delicate garment care',
      'Stain treatment',
      'Professional finishing',
      'Safe packaging',
    ],
  },
  {
    title: 'Shoe Cleaning',
    price: '₹250',
    unit: ' starting',
    features: [
      'Deep shoe cleaning',
      'Sole cleaning',
      'Deodorizing treatment',
      'Professional finishing',
    ],
  },
  {
    title: 'Sofa Cleaning',
    price: '₹349',
    unit: '/seat',
    features: [
      'Deep extraction cleaning',
      'Stain treatment',
      'Dust & dirt removal',
      'Professional equipment',
    ],
  },
  {
    title: 'Carpet Cleaning',
    price: '₹25',
    unit: '/sq ft',
    features: [
      'Deep carpet cleaning',
      'Stain treatment',
      'Dust removal',
      'Odour treatment',
    ],
  },
  {
    title: 'Blanket Cleaning',
    price: '₹299',
    unit: ' starting',
    features: [
      'Blanket & quilt cleaning',
      'Hygienic deep wash',
      'Fabric-safe treatment',
      'Fresh finishing',
    ],
  },
  {
    title: 'Curtain Cleaning',
    price: '₹119',
    unit: '/kg',
    features: [
      'Deep curtain cleaning',
      'Dust removal',
      'Fabric-safe cleaning',
      'Fresh finishing',
    ],
  },
  {
    title: 'Car Interior Cleaning',
    price: '₹1499',
    unit: ' starting',
    features: [
      'Seat deep cleaning',
      'Carpet & mat cleaning',
      'Dashboard cleaning',
      'Interior detailing',
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="prices"
      className="bg-slate-950 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="text-center">
          <span className="inline-flex rounded-full bg-yellow-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-yellow-400">
            Affordable Pricing
          </span>

          <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl md:text-5xl">
            Simple Pricing, Premium Care
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Professional cleaning services at transparent and affordable prices.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.title}
              className={`relative rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-2 ${
                plan.popular
                  ? 'bg-gradient-to-br from-blue-600 to-blue-700 shadow-2xl'
                  : 'border border-slate-800 bg-slate-900 hover:border-slate-700'
              }`}
            >
              {plan.popular && (
                <span className="absolute right-5 top-5 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-slate-950">
                  MOST POPULAR
                </span>
              )}

              <h3 className="text-xl font-bold">
                {plan.title}
              </h3>

              <div className="mt-6 flex flex-wrap items-end gap-1">
                <span className="text-4xl font-extrabold sm:text-5xl">
                  {plan.price}
                </span>

                <span className="mb-1 text-sm text-slate-300">
                  {plan.unit}
                </span>
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm text-slate-200"
                  >
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yellow-400/10">
                      <Check
                        size={15}
                        className="text-yellow-400"
                      />
                    </div>

                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#booking"
                className={`mt-8 flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-bold transition ${
                  plan.popular
                    ? 'bg-yellow-400 text-slate-950 hover:bg-yellow-300'
                    : 'bg-white text-slate-950 hover:bg-slate-100'
                }`}
              >
                Book Now
                <ArrowRight size={17} />
              </a>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-slate-400">
          * Final price may vary depending on fabric, size, stains and cleaning requirements.
        </p>
      </div>
    </section>
  );
}
