'use client';

import {
  Zap,
  Building2,
  Hotel,
  UtensilsCrossed,
  Scissors,
  ArrowRight,
} from 'lucide-react';

const programs = [
  {
    title: 'Express Laundry',
    description:
      'Priority laundry service for customers who need their clothes cleaned and ready quickly.',
    image: '/express-laundry.png',
    icon: Zap,
  },
  {
    title: 'Corporate Laundry',
    description:
      'Professional bulk laundry solutions for offices, staff uniforms and corporate requirements.',
    image: '/corporate-laundry.png',
    icon: Building2,
  },
  {
    title: 'Hotel Laundry',
    description:
      'Professional cleaning for hotel bedsheets, towels, linen, uniforms and other essentials.',
    image: '/hotel-laundry.png',
    icon: Hotel,
  },
  {
    title: 'Restaurant Laundry',
    description:
      'Hygienic cleaning for chef uniforms, aprons, table linen, napkins and restaurant fabrics.',
    image: '/restaurant-laundry.png',
    icon: UtensilsCrossed,
  },
  {
    title: 'Salon Laundry',
    description:
      'Fresh and hygienic cleaning for salon towels, capes, uniforms, sheets and spa linen.',
    image: '/salon-laundry.png',
    icon: Scissors,
  },
];

export default function SpecialPrograms() {
  return (
    <section
      id="special-programs"
      className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 px-6 py-24 text-white"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-yellow-300">
            Special Programs
          </span>

          <h2 className="mt-5 text-3xl font-extrabold sm:text-4xl md:text-5xl">
            Laundry Solutions for Every Business
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-blue-100 sm:text-lg">
            Reliable professional laundry solutions for businesses that need
            consistent quality, hygiene and convenient service.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((program) => {
            const Icon = program.icon;

            return (
              <article
                key={program.title}
                className="group overflow-hidden rounded-[1.75rem] border border-white/15 bg-white/10 shadow-lg backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:bg-white/15"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                  <div className="absolute left-4 top-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-700 shadow-lg">
                    <Icon size={24} />
                  </div>
                </div>

                <div className="p-7">
                  <h3 className="text-xl font-extrabold">
                    {program.title}
                  </h3>

                  <p className="mt-3 min-h-[84px] leading-7 text-blue-100">
                    {program.description}
                  </p>

                  <a
  href={`https://wa.me/918114466328?text=${encodeURIComponent(
    `Hello Dust To Shine Laundry, I want a quote for ${program.title}.`
  )}`}
  target="_blank"
  rel="noopener noreferrer"
  className="mt-5 inline-flex items-center gap-2 font-bold text-yellow-300 transition group-hover:gap-3"
>
  Get a Quote
  <ArrowRight size={18} />
</a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-blue-100">
            Need a customized bulk laundry plan for your business?
          </p>

          <a
            href="tel:+918114466328"
            className="mt-5 inline-flex rounded-full bg-yellow-400 px-8 py-4 font-bold text-slate-950 shadow-lg transition hover:-translate-y-1 hover:bg-yellow-300"
          >
            Call for Business Enquiry
          </a>
        </div>
      </div>
    </section>
  );
}