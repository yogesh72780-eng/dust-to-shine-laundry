'use client';

import { Phone, MapPin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Company */}
          <div>
            <h2 className="text-2xl font-bold text-sky-400">Dust To Shine</h2>

            <p className="mt-3 text-slate-300">
              Premium Laundry & Drycleaners in Jaipur with Free Pickup &
              Delivery.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 text-xl font-semibold">Our Services</h3>

            <ul className="space-y-2 text-slate-300">
              <li>Wash & Fold</li>
              <li>Wash & Iron</li>
              <li>Dry Cleaning</li>
              <li>Sofa Cleaning</li>
              <li>Shoe Cleaning</li>
              <li>Blanket Cleaning</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 text-xl font-semibold">Contact</h3>

            <div className="space-y-4 text-slate-300">
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 8114466328</span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} />
                <span>
                  S1, Behind Poddar International College, Mansarovar, Jaipur -
                  302020
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>info@dusttoshine.com</span>
              </div>
            </div>
          </div>
        </div>

        <hr className="my-8 border-slate-700" />

        <div className="flex flex-col items-center justify-between gap-4 text-sm text-slate-400 md:flex-row">
          <p>
            © 2026 Dust To Shine Laundry & Drycleaners. All rights reserved.
          </p>

          <p>Made with ❤️ in Jaipur</p>
        </div>
      </div>
    </footer>
  );
}
