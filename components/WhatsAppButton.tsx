'use client';

import { MessageCircle, Phone } from 'lucide-react';

export default function WhatsAppButton() {
  return (
    <div className="fixed bottom-4 right-3 z-50 flex flex-col gap-2 sm:bottom-6 sm:right-6 sm:gap-3">

      {/* Call */}
      <a
        href="tel:+918114466328"
        aria-label="Call Dust To Shine Laundry"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl transition hover:scale-110 sm:h-14 sm:w-14"
      >
        <Phone size={22} />
      </a>

      {/* WhatsApp */}
      <a
        href="https://wa.me/918114466328?text=Hello%20Dust%20To%20Shine%20Laundry,%20I%20want%20to%20book%20a%20pickup."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition hover:scale-110 sm:h-14 sm:w-14"
      >
        <MessageCircle size={23} />
      </a>

    </div>
  );
}