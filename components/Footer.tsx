'use client';

import {
  Phone,
  MapPin,
  MessageCircle,
  Clock3,
  ArrowRight,
  Mail,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Company */}
          <div>
            <h2 className="text-2xl font-extrabold text-white">
              Dust To Shine
            </h2>

            <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-blue-400">
              Laundry & Drycleaners
            </p>

            <p className="mt-5 leading-7 text-slate-400">
              Professional laundry, dry cleaning and specialty cleaning
              services with convenient doorstep pickup and delivery in Jaipur.
            </p>

            <a
              href="#booking"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
            >
              Book Pickup
              <ArrowRight size={17} />
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3 text-slate-400">
              <li>
                <a
                  href="#home"
                  className="transition hover:text-white"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#services"
                  className="transition hover:text-white"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="#prices"
                  className="transition hover:text-white"
                >
                  Pricing
                </a>
              </li>

              <li>
                <a
                  href="#why-us"
                  className="transition hover:text-white"
                >
                  Why Choose Us
                </a>
              </li>

              <li>
                <a
                  href="#faq"
                  className="transition hover:text-white"
                >
                  FAQ
                </a>
              </li>

              <li>
                <a
                  href="#contact"
                  className="transition hover:text-white"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold">
              Our Services
            </h3>

            <ul className="mt-5 space-y-3 text-slate-400">
              <li>Wash & Fold</li>
              <li>Wash & Iron</li>
              <li>Dry Cleaning</li>
              <li>Shoe Cleaning</li>
              <li>Sofa Cleaning</li>
              <li>Carpet Cleaning</li>
              <li>Blanket Cleaning</li>
              <li>Curtain Cleaning</li>
              <li>Car Interior Cleaning</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold">
              Contact Us
            </h3>

            <div className="mt-5 space-y-5 text-slate-400">

              {/* Phone */}
              <a
                href="tel:+918114466328"
                className="flex items-start gap-3 transition hover:text-white"
              >
                <Phone
                  size={19}
                  className="mt-1 shrink-0 text-blue-400"
                />

                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Call Us
                  </p>

                  <p className="mt-1">
                    +91 81144 66328
                  </p>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/918114466328?text=Hello%20Dust%20To%20Shine%20Laundry"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition hover:text-white"
              >
                <MessageCircle
                  size={19}
                  className="mt-1 shrink-0 text-green-400"
                />

                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    WhatsApp
                  </p>

                  <p className="mt-1">
                    Chat With Us
                  </p>
                </div>
              </a>

              {/* Email */}
              <a
                href="mailto:dusttoshinelaundrydrycleaners@gmail.com"
                className="flex items-start gap-3 transition hover:text-white"
              >
                <Mail
                  size={19}
                  className="mt-1 shrink-0 text-blue-400"
                />

                <div className="min-w-0">
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Email
                  </p>

                  <p className="mt-1 break-all text-sm">
                    dusttoshinelaundrydrycleaners@gmail.com
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin
                  size={19}
                  className="mt-1 shrink-0 text-blue-400"
                />

                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Address
                  </p>

                  <p className="mt-1 leading-6">
                    S1, Behind Poddar International College,
                    Mansarovar, Jaipur – 302020
                  </p>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-3">
                <Clock3
                  size={19}
                  className="mt-1 shrink-0 text-blue-400"
                />

                <div>
                  <p className="text-xs uppercase tracking-wider text-slate-500">
                    Opening Hours
                  </p>

                  <p className="mt-1">
                    Mon – Sun: 8 AM – 9 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 border-t border-slate-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 md:flex-row md:text-left">
            <p>
              © 2026 Dust To Shine Laundry & Drycleaners. All rights reserved.
            </p>

            <p>
              Professional Laundry Service in Jaipur
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}