'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Menu, Phone, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    ['Home', '#home'],
    ['About Us', '#about'],
    ['Services', '#services'],
    ['Programs', '#special-programs'],
    ['Pricing', '#prices'],
    ['Why Us', '#why-us'],
    ['FAQ', '#faq'],
    ['Contact', '#contact'],
  ];

  return (
    <>
      {/* Offer Bar */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-600 to-orange-500 px-4 py-2 text-center text-xs font-semibold text-white sm:text-sm">
        ✨ Flat 20% OFF on your first 3 orders | Use code: FIRSTCLEAN20
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/90 px-3 py-2 backdrop-blur-xl sm:px-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm">

          {/* Logo */}
          <a href="#home" className="flex shrink-0 items-center gap-3">
            <div className="rounded-xl bg-gradient-to-br from-blue-600 to-orange-400 p-1">
              <Image
                src="/logo.png"
                alt="Dust To Shine Laundry"
                width={46}
                height={46}
                className="rounded-lg bg-white object-cover"
              />
            </div>

            <div className="hidden leading-tight sm:block">
              <h2 className="text-base font-extrabold text-slate-900">
                Dust To Shine
              </h2>

              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-blue-600">
                Laundry & Drycleaners
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map(([label, href], index) => (
              <a
                key={label}
                href={href}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  index === 0
                    ? 'bg-blue-50 font-semibold text-blue-700'
                    : 'font-medium text-slate-600 hover:bg-blue-50 hover:text-blue-700'
                }`}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Desktop Right */}
          <div className="hidden items-center gap-3 xl:flex">
            <a
              href="tel:+918114466328"
              className="flex items-center gap-2"
            >
              <div className="rounded-full bg-blue-50 p-2 text-blue-600">
                <Phone size={18} />
              </div>

              <div className="leading-tight">
                <p className="text-sm font-bold text-slate-800">
                  81144 66328
                </p>

                <p className="text-[9px] font-medium uppercase tracking-wide text-slate-400">
                  Call us
                </p>
              </div>
            </a>

            <a
              href="#booking"
              className="flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-blue-700"
            >
              Book Pickup
              <ArrowRight size={17} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden"
            aria-label="Open navigation menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-slate-200 bg-white p-5 shadow-xl lg:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700"
                >
                  {label}
                </a>
              ))}

              <div className="my-2 border-t border-slate-100" />

              <a
                href="tel:+918114466328"
                className="flex items-center justify-center gap-2 rounded-xl border border-blue-200 px-4 py-3 font-semibold text-blue-700"
              >
                <Phone size={18} />
                Call 8114466328
              </a>

              <a
                href="#booking"
                onClick={() => setMenuOpen(false)}
                className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 font-bold text-white"
              >
                Book Pickup
                <ArrowRight size={18} />
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}