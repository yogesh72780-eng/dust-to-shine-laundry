'use client';

import {
  Truck,
  Clock3,
  ShieldCheck,
  Sparkles,
  BadgeIndianRupee,
  HeartHandshake,
} from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: 'Free Pickup & Delivery',
    text: 'Convenient doorstep pickup and delivery service across Jaipur.',
  },
  {
    icon: Clock3,
    title: 'Fast Turnaround',
    text: 'Quick and reliable service to get your clothes back on time.',
  },
  {
    icon: ShieldCheck,
    title: 'Fabric Safe Cleaning',
    text: 'Fabric-friendly detergents and professional care for every garment.',
  },
  {
    icon: Sparkles,
    title: 'Premium Finish',
    text: 'Fresh, clean and professionally finished clothes every time.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Affordable Pricing',
    text: 'Transparent and competitive pricing without compromising on quality.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction',
    text: 'We focus on reliable service and a hassle-free cleaning experience.',
  },
];

export default function Process() {
  return (
    <section id="why-us" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-7xl">

        <div className="text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-600">
            Why Choose Us
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-950 sm:text-4xl md:text-5xl">
            Why Choose Dust To Shine?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Professional cleaning, convenient doorstep service and reliable
            care for everything you trust us with.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-[1.75rem] border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50 text-blue-600 transition duration-300 group-hover:scale-110">
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-slate-950">
                  {item.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#booking"
            className="inline-flex rounded-full bg-blue-600 px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Book Your Pickup
          </a>
        </div>

      </div>
    </section>
  );
}