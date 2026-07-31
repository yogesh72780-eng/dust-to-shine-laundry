'use client';
import Image from 'next/image';

import { useState } from 'react';
import { Menu, Phone, Shirt, X } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="flex items-center gap-3">
          <div className="rounded-xl bg-sky-600 p-2 text-white">
            <Image
              src="/logo.png"
              alt="Dust To Shine Laundry"
              width={50}
              height={50}
              className="rounded-full"
            />
          </div>

          <div>
            <h2 className="text-lg font-bold text-sky-700">Dust To Shine</h2>
            <p className="text-xs text-gray-500">Laundry & Drycleaners</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          <a href="#home" className="font-medium hover:text-sky-600">
            Home
          </a>
          <a href="#services" className="font-medium hover:text-sky-600">
            Services
          </a>
          <a href="#prices" className="font-medium hover:text-sky-600">
            Prices
          </a>
          <a href="#contact" className="font-medium hover:text-sky-600">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:8114466328"
            className="hidden items-center gap-2 rounded-xl bg-yellow-400 px-4 py-2 font-semibold text-black sm:flex"
          >
            <Phone size={18} />
            8114466328
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-slate-200 p-2 text-slate-700 md:hidden"
            aria-label="Open menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t bg-white px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-4">
            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
              className="font-medium"
            >
              Home
            </a>

            <a
              href="#services"
              onClick={() => setMenuOpen(false)}
              className="font-medium"
            >
              Services
            </a>

            <a
              href="#prices"
              onClick={() => setMenuOpen(false)}
              className="font-medium"
            >
              Prices
            </a>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="font-medium"
            >
              Contact
            </a>

            <a
              href="tel:8114466328"
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-yellow-400 px-4 py-3 font-semibold text-black"
            >
              <Phone size={18} />
              Call 8114466328
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
