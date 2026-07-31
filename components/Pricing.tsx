'use client';

import { Check } from 'lucide-react';

const plans = [
  {
    title: 'Wash & Fold',
    price: '₹55',
    unit: '/kg',
    features: [
      'Machine wash',
      'Fabric-safe detergent',
      'Neat folding',
      'Doorstep pickup',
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
      'Doorstep delivery',
    ],
  },
  {
    title: 'Dry Cleaning',
    price: '₹129',
    unit: ' onwards',
    features: [
      'Delicate garment care',
      'Stain treatment',
      'Professional finishing',
      'Safe packaging',
    ],
  },
];

export default function Pricing() {
  return (
    <section id="prices" className="bg-slate-900 px-6 py-20 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-yellow-400">
            Affordable Pricing
          </p>

          <h2 className="mt-3 text-3xl font-bold md:text-5xl">
            Simple Plans, Premium Care
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Choose the service that suits your laundry needs.
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.title}
              className={`relative rounded-3xl p-8 ${
                plan.popular
                  ? 'bg-sky-600 shadow-2xl'
                  : 'border border-slate-700 bg-slate-800'
              }`}
            >
              {plan.popular && (
                <span className="absolute right-5 top-5 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black">
                  MOST POPULAR
                </span>
              )}

              <h3 className="text-2xl font-bold">{plan.title}</h3>

              <div className="mt-5 flex items-end gap-1">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className="mb-1 text-slate-200">{plan.unit}</span>
              </div>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check size={20} className="text-yellow-400" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="tel:8114466328"
                className={`mt-8 block rounded-xl px-5 py-3 text-center font-semibold ${
                  plan.popular
                    ? 'bg-yellow-400 text-black'
                    : 'bg-white text-slate-900'
                }`}
              >
                Book Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
