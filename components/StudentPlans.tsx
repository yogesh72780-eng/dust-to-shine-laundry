'use client';

import { CheckCircle2, GraduationCap } from 'lucide-react';

const plans = [
  {
    title: 'Wash & Fold',
    price: '₹699',
    subtitle: 'Per Month',
    limit: 'Up to 15 Kg',
    features: [
      'Machine wash',
      'Fabric-safe detergent',
      'Neat folding',
      'Free pickup & delivery',
    ],
  },
  {
    title: 'Wash & Iron',
    price: '₹999',
    subtitle: 'Per Month',
    limit: 'Up to 15 Kg',
    popular: true,
    features: [
      'Machine wash',
      'Steam ironing',
      'Premium finishing',
      'Free pickup & delivery',
    ],
  },
];

export default function StudentPlans() {
  return (
    <section className="bg-sky-50 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-600 text-white">
            <GraduationCap size={32} />
          </div>

          <p className="mt-5 font-semibold uppercase tracking-widest text-sky-600">
            Special Student Packages
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
            Affordable Monthly Laundry Plans
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Best monthly laundry packages for students living in PGs, hostels
            and rented rooms in Jaipur.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.title}
              className={`relative rounded-3xl p-8 shadow-lg ${
                plan.popular
                  ? 'bg-sky-600 text-white'
                  : 'border border-sky-100 bg-white text-slate-900'
              }`}
            >
              {plan.popular && (
                <span className="absolute right-5 top-5 rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black">
                  BEST VALUE
                </span>
              )}

              <h3 className="text-2xl font-bold">{plan.title}</h3>

              <div className="mt-6">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span
                  className={`ml-2 ${
                    plan.popular ? 'text-sky-100' : 'text-slate-500'
                  }`}
                >
                  {plan.subtitle}
                </span>
              </div>

              <p
                className={`mt-2 font-semibold ${
                  plan.popular ? 'text-yellow-300' : 'text-sky-600'
                }`}
              >
                {plan.limit}
              </p>

              <ul className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <CheckCircle2
                      size={21}
                      className={
                        plan.popular ? 'text-yellow-300' : 'text-sky-600'
                      }
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/918114466328?text=Hello%20Dust%20To%20Shine%20Laundry,%20I%20want%20to%20book%20a%20student%20monthly%20plan."
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 block rounded-xl px-6 py-4 text-center font-bold transition hover:scale-105 ${
                  plan.popular
                    ? 'bg-yellow-400 text-black'
                    : 'bg-sky-600 text-white'
                }`}
              >
                Choose This Plan
              </a>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          Terms and pickup schedule can be confirmed on call or WhatsApp.
        </p>
      </div>
    </section>
  );
}
