'use client';

import {
  CheckCircle2,
  ShieldCheck,
  Truck,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="bg-white px-6 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

        {/* Left Image */}
        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] shadow-2xl">
            <img
              src="/about-laundry.png"
              alt="Dust To Shine Laundry and Drycleaners"
              className="h-[420px] w-full object-cover sm:h-[520px]"
            />
          </div>

          {/* Floating Card */}
          <div className="absolute -bottom-6 left-6 rounded-2xl bg-white px-6 py-5 shadow-xl sm:left-8">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Sparkles size={24} />
              </div>

              <div>
                <p className="font-extrabold text-slate-900">
                  Premium Care
                </p>
                <p className="text-sm text-slate-500">
                  For every fabric
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div>
          <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-600">
            About Dust To Shine
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-950 sm:text-4xl md:text-5xl">
            Professional Care for
            <span className="text-blue-600"> Your Clothes</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Dust To Shine Laundry & Drycleaners provides professional laundry,
            dry cleaning and specialty cleaning services in Jaipur. We focus
            on quality cleaning, fabric care and convenient doorstep service.
          </p>

          <p className="mt-4 leading-7 text-slate-600">
            From everyday clothes to delicate garments, shoes, blankets,
            curtains, sofas and carpets, our goal is to make professional
            cleaning simple and convenient for every customer.
          </p>

          {/* Features */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-3">
              <CheckCircle2
                size={21}
                className="shrink-0 text-green-500"
              />
              <span className="font-semibold text-slate-800">
                Professional Cleaning
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Truck
                size={21}
                className="shrink-0 text-blue-600"
              />
              <span className="font-semibold text-slate-800">
                Doorstep Service
              </span>
            </div>

            <div className="flex items-center gap-3">
              <ShieldCheck
                size={21}
                className="shrink-0 text-blue-600"
              />
              <span className="font-semibold text-slate-800">
                Fabric-Safe Care
              </span>
            </div>

            <div className="flex items-center gap-3">
              <Sparkles
                size={21}
                className="shrink-0 text-yellow-500"
              />
              <span className="font-semibold text-slate-800">
                Premium Finish
              </span>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#booking"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Book a Pickup
              <ArrowRight size={18} />
            </a>

            <a
              href="tel:+918114466328"
              className="inline-flex items-center rounded-full border border-slate-300 px-7 py-4 font-bold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
            >
              Call Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}