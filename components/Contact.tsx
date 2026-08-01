'use client';

import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  ArrowRight,
} from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Left Side */}
          <div>
            <span className="inline-flex rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-600">
              Contact Us
            </span>

            <h2 className="mt-5 text-3xl font-extrabold text-slate-950 sm:text-4xl md:text-5xl">
              We&apos;re Ready to Help
            </h2>

            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
              Need laundry, dry cleaning or professional cleaning services?
              Call, WhatsApp or book a doorstep pickup today.
            </p>

            <div className="mt-10 space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Phone size={22} />
                </div>

                <div>
                  <p className="font-bold text-slate-900">
                    Call Us
                  </p>

                  <a
                    href="tel:+918114466328"
                    className="mt-1 inline-block text-slate-600 transition hover:text-blue-600"
                  >
                    +91 81144 66328
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <MapPin size={22} />
                </div>

                <div>
                  <p className="font-bold text-slate-900">
                    Visit Us
                  </p>

                  <p className="mt-1 max-w-md leading-7 text-slate-600">
                    S1, Behind Poddar International College,
                    Mansarovar, Jaipur – 302020
                  </p>
                </div>
              </div>

              {/* Timing */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Clock size={22} />
                </div>

                <div>
                  <p className="font-bold text-slate-900">
                    Opening Hours
                  </p>

                  <p className="mt-1 text-slate-600">
                    Monday – Sunday
                  </p>

                  <p className="text-slate-600">
                    8:00 AM – 9:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card */}
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 p-8 text-white shadow-2xl sm:p-10 lg:p-12">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-2xl" />

            <div className="relative">
              <span className="inline-flex rounded-full bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-yellow-300">
                Doorstep Service
              </span>

              <h3 className="mt-6 text-3xl font-extrabold sm:text-4xl">
                Schedule Your Pickup Today
              </h3>

              <p className="mt-4 leading-7 text-blue-50">
                Fresh, clean and professionally finished clothes delivered
                conveniently to your doorstep.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="#booking"
                  className="flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-6 py-4 font-bold text-slate-950 transition hover:-translate-y-1 hover:bg-yellow-300"
                >
                  Book a Pickup
                  <ArrowRight size={19} />
                </a>

                <a
                  href="https://wa.me/918114466328?text=Hello%20Dust%20To%20Shine%20Laundry,%20I%20want%20to%20book%20a%20pickup."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-green-500 px-6 py-4 font-bold text-white transition hover:-translate-y-1 hover:bg-green-600"
                >
                  <MessageCircle size={20} />
                  WhatsApp Us
                </a>

                <a
                  href="tel:+918114466328"
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-4 font-bold text-white transition hover:bg-white hover:text-blue-700"
                >
                  <Phone size={20} />
                  Call Now
                </a>
              </div>

              <p className="mt-7 text-center text-sm text-blue-100">
                Dust To Shine Laundry & Drycleaners
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}