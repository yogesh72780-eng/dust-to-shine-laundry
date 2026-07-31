"use client";

import {
  Shirt,
  Sparkles,
  Sofa,
  Footprints,
  BedDouble,
  Car,
} from "lucide-react";

const services = [
  {
    title: "Laundry",
    description: "Wash, fold and ironing service for daily clothes.",
    icon: Shirt,
  },
  {
    title: "Dry Cleaning",
    description: "Premium dry cleaning for delicate and expensive garments.",
    icon: Sparkles,
  },
  {
    title: "Sofa Cleaning",
    description: "Deep cleaning service for sofas and upholstered furniture.",
    icon: Sofa,
  },
  {
    title: "Shoes Cleaning",
    description: "Professional cleaning for sports, casual and premium shoes.",
    icon: Footprints,
  },
  {
    title: "Blanket Cleaning",
    description: "Hygienic washing and dry cleaning for blankets and quilts.",
    icon: BedDouble,
  },
  {
    title: "Car Cleaning",
    description: "Interior and exterior car cleaning service.",
    icon: Car,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-slate-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-sky-600">
            Our Services
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
            Complete Cleaning Solutions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Professional laundry, dry cleaning and home cleaning services with
            doorstep pickup and delivery.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                  <Icon size={28} />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {service.description}
                </p>

                <button className="mt-5 font-semibold text-sky-600">
                  View Details →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}