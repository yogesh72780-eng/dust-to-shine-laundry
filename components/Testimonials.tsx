'use client';

import { Star, Quote, BadgeCheck } from 'lucide-react';

const reviews = [
  {
    name: 'Rahul Sharma',
    initial: 'R',
    review:
      'Excellent laundry service. Clothes were perfectly cleaned, neatly packed and delivered on time.',
  },
  {
    name: 'Priya Mehta',
    initial: 'P',
    review:
      'Very professional dry cleaning service. My saree was cleaned beautifully and looked fresh again.',
  },
  {
    name: 'Amit Verma',
    initial: 'A',
    review:
      'Fast pickup and delivery with great service. Very convenient for regular laundry.',
  },
  {
    name: 'Neha Gupta',
    initial: 'N',
    review:
      'I tried their wash and iron service and was really happy with the finishing and packaging.',
  },
  {
    name: 'Rohit Jain',
    initial: 'R',
    review:
      'Good experience with sofa cleaning. The team was professional and the sofa looked much cleaner.',
  },
  {
    name: 'Simran Kaur',
    initial: 'S',
    review:
      'Easy doorstep pickup and excellent cleaning quality. I would definitely use the service again.',
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="text-center">
          <span className="inline-flex rounded-full bg-yellow-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-yellow-600">
            Customer Reviews
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-950 sm:text-4xl md:text-5xl">
            Loved by Our Customers
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            See what customers say about their Dust To Shine laundry
            experience.
          </p>

          {/* Rating summary */}
          <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-3 shadow-sm">
            <span className="text-xl font-extrabold text-slate-900">
              5.0
            </span>

            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={18}
                  className="fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>

            <span className="text-sm font-medium text-slate-500">
              Customer Rating
            </span>
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((item) => (
            <article
              key={item.name}
              className="group relative rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <Quote
                size={38}
                className="absolute right-6 top-6 text-blue-100"
              />

              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="mt-6 min-h-[112px] leading-7 text-slate-600">
                &ldquo;{item.review}&rdquo;
              </p>

              <div className="mt-6 flex items-center gap-4 border-t border-slate-100 pt-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-lg font-bold text-white">
                  {item.initial}
                </div>

                <div>
                  <div className="flex items-center gap-1">
                    <h3 className="font-bold text-slate-900">
                      {item.name}
                    </h3>

                    <BadgeCheck
                      size={16}
                      className="text-blue-500"
                    />
                  </div>

                  <p className="mt-1 text-xs text-slate-500">
                    Happy Customer
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="#booking"
            className="inline-flex rounded-full bg-blue-600 px-8 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-700"
          >
            Book Your First Pickup
          </a>
        </div>
      </div>
    </section>
  );
}