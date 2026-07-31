'use client';

import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Rahul Sharma',
    review:
      'Excellent laundry service. Clothes were perfectly cleaned and delivered on time.',
  },
  {
    name: 'Priya Mehta',
    review:
      'Very professional dry cleaning. My saree looked brand new after cleaning.',
  },
  {
    name: 'Amit Verma',
    review:
      'Fast pickup and delivery. Highly recommended for busy professionals.',
  },
];

export default function Testimonials() {
  return (
    <section className="bg-slate-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h2 className="text-4xl font-bold">Happy Customers</h2>
          <p className="mt-4 text-gray-600">
            Trusted by hundreds of customers across Jaipur.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {reviews.map((item) => (
            <div key={item.name} className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="flex mb-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star
                    key={i}
                    size={20}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-600 leading-7">
  &ldquo;{item.review}&rdquo;
</p>

              <h3 className="mt-6 font-bold text-lg">{item.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
