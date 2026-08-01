'use client';

import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Wash & Fold',
    description:
      'Freshly washed, neatly folded and packed — ready to wear right out of the bag.',
    price: '₹55/kg',
    image: '/wash-fold.png',
  },
  {
    title: 'Wash & Iron',
    description:
      'Perfectly cleaned and pressed for a crisp finish on daily wear and workwear.',
    price: '₹75/kg',
    image: '/wash-iron.png',
  },
  {
    title: 'Dry Cleaning',
    description:
      'Premium dry cleaning for suits, sarees, lehengas and delicate garments.',
    price: 'Starting ₹129',
    image: '/dry-cleaning.png',
  },
  {
    title: 'Shoe Cleaning',
    description:
      'Deep cleaning and deodorizing for sports, casual and premium footwear.',
    price: 'Starting ₹250',
    image: '/shoe-cleaning.png',
  },
  {
    title: 'Sofa Cleaning',
    description:
      'Professional deep extraction cleaning for sofas and upholstered furniture.',
    price: '₹349/seat',
    image: '/sofa-cleaning.png',
  },
  {
    title: 'Carpet Cleaning',
    description:
      'Deep cleaning for carpets and rugs to remove dirt, stains and odours.',
    price: '₹25/sq ft',
    image: '/carpet-cleaning.png',
  },
  {
    title: 'Blanket Cleaning',
    description:
      'Hygienic deep cleaning for blankets, quilts and heavy winter bedding.',
    price: 'Starting ₹299',
    image: '/blanket-cleaning.png',
  },
  {
    title: 'Curtain Cleaning',
    description:
      'Professional curtain cleaning for fresh, dust-free and hygienic interiors.',
    price: '₹119/kg',
    image: '/curtain-cleaning.png',
  },
  {
    title: 'Car Interior Cleaning',
    description:
      'Deep interior cleaning for seats, mats, dashboard and upholstery.',
    price: 'Starting ₹1499',
    image: '/car-cleaning.png',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="text-center">
          <span className="inline-flex rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-600">
            Our Services
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-950 sm:text-4xl md:text-5xl">
            Premium care for every fabric
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            From everyday laundry to specialty cleaning, we handle every item
            with professional care and attention.
          </p>
        </div>

        {/* Service Cards */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="group overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Price */}
                <div className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-2 text-sm font-bold text-blue-700 shadow-md">
                  {service.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-extrabold text-slate-950">
                  {service.title}
                </h3>

                <p className="mt-3 min-h-[84px] leading-7 text-slate-600">
                  {service.description}
                </p>

                <a
                  href="#booking"
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-600 transition group-hover:gap-3"
                >
                  Book This Service
                  <ArrowRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}