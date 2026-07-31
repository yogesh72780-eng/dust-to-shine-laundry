'use client';

import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <>
      <section id="contact" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="font-semibold uppercase tracking-widest text-sky-600">
                Contact Us
              </p>

              <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
                Schedule Your Laundry Pickup
              </h2>

              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                Call or WhatsApp us to book laundry, dry cleaning, sofa,
                blanket, carpet, shoes and car cleaning services.
              </p>

              <div className="mt-9 space-y-5">
                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-sky-100 p-3 text-sky-600">
                    <Phone size={24} />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">Phone Number</p>
                    <a
                      href="tel:8114466328"
                      className="text-slate-600 hover:text-sky-600"
                    >
                      +91 81144 66328
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-sky-100 p-3 text-sky-600">
                    <MapPin size={24} />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">Our Address</p>
                    <p className="text-slate-600">
                      S1, Behind Poddar International College, Mansarovar,
                      Jaipur – 302020
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="rounded-xl bg-sky-100 p-3 text-sky-600">
                    <Clock size={24} />
                  </div>

                  <div>
                    <p className="font-semibold text-slate-900">
                      Opening Hours
                    </p>
                    <p className="text-slate-600">
                      Monday to Sunday: 8:00 AM – 9:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] bg-sky-600 p-8 text-white shadow-2xl md:p-12">
              <h3 className="text-3xl font-bold">Book a Pickup Today</h3>

              <p className="mt-4 leading-7 text-sky-50">
                Get clean, fresh and professionally finished clothes delivered
                directly to your doorstep.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="tel:8114466328"
                  className="flex items-center justify-center gap-3 rounded-xl bg-yellow-400 px-6 py-4 font-bold text-black transition hover:scale-105"
                >
                  <Phone size={22} />
                  Call Now
                </a>

                <a
                  href="https://wa.me/918114466328?text=Hello%20Dust%20To%20Shine%20Laundry,%20I%20want%20to%20book%20a%20pickup."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 rounded-xl bg-green-500 px-6 py-4 font-bold text-white transition hover:scale-105"
                >
                  <MessageCircle size={22} />
                  Book on WhatsApp
                </a>
              </div>

              <p className="mt-8 text-center text-sm text-sky-100">
                Dust To Shine Laundry & Drycleaners
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 px-6 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
          <div>
            <h2 className="text-xl font-bold text-sky-400">
              Dust To Shine Laundry
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Laundry & Drycleaners, Mansarovar, Jaipur
            </p>
          </div>

          <p className="text-sm text-slate-400">
            © 2026 Dust To Shine Laundry. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
