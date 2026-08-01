'use client';

import { CalendarCheck, Truck, Sparkles, PackageCheck } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Book a Pickup',
    description:
      'Choose your service and book a convenient pickup time from your doorstep.',
    icon: CalendarCheck,
  },
  {
    number: '02',
    title: 'We Collect',
    description:
      'Our pickup team collects your clothes and cleaning items safely.',
    icon: Truck,
  },
  {
    number: '03',
    title: 'We Clean',
    description:
      'Your items are professionally cleaned, treated and finished with care.',
    icon: Sparkles,
  },
  {
    number: '04',
    title: 'We Deliver',
    description:
      'Fresh, clean and neatly packed items are delivered back to your doorstep.',
    icon: PackageCheck,
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 px-6 py-24 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-yellow-300">
            How It Works
          </span>

          <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl md:text-5xl">
            Laundry Made Easy in 4 Steps
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-blue-50">
            From pickup to delivery, we make professional laundry care simple
            and convenient.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="relative rounded-[1.75rem] border border-white/20 bg-white/10 p-7 backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:bg-white/15"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-lg">
                    <Icon size={28} />
                  </div>

                  <span className="text-4xl font-black text-white/20">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-3 leading-7 text-blue-50">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#booking"
            className="inline-flex rounded-full bg-yellow-400 px-7 py-4 font-bold text-slate-950 shadow-lg transition hover:-translate-y-1 hover:bg-yellow-300"
          >
            Book Your Pickup
          </a>
        </div>
      </div>
    </section>
  );
}