'use client';

import { Truck, Clock3, ShieldCheck, Sparkles } from 'lucide-react';

const features = [
  {
    icon: Truck,
    title: 'Free Pickup & Delivery',
    text: 'Doorstep pickup and delivery across Jaipur.',
  },
  {
    icon: Clock3,
    title: 'Same Day Service',
    text: 'Fast turnaround for urgent laundry requirements.',
  },
  {
    icon: ShieldCheck,
    title: 'Fabric Safe',
    text: 'Premium detergents and expert garment care.',
  },
  {
    icon: Sparkles,
    title: 'Premium Finish',
    text: 'Fresh, clean and perfectly ironed clothes every time.',
  },
];

export default function Process() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold">Why Choose Dust To Shine?</h2>

          <p className="mt-4 text-gray-600">
            We provide premium laundry and dry cleaning services with
            professional quality and affordable prices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-14">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border p-8 hover:shadow-xl transition"
              >
                <div className="w-16 h-16 rounded-2xl bg-sky-100 flex items-center justify-center text-sky-600">
                  <Icon size={30} />
                </div>

                <h3 className="mt-6 text-xl font-bold">{item.title}</h3>

                <p className="mt-3 text-gray-600">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
