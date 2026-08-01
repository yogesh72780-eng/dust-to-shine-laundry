'use client';

import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

const faqs = [
  {
    question: 'How can I book a laundry pickup?',
    answer:
      'You can book directly through our Book a Pickup form or WhatsApp. Select your service, pickup date and time, enter your address and send the request.',
  },
  {
    question: 'Do you provide doorstep pickup and delivery?',
    answer:
      'Yes, doorstep pickup and delivery is available in our service areas in Jaipur. Availability may depend on your location and order requirements.',
  },
  {
    question: 'How long does laundry take?',
    answer:
      'Regular laundry generally takes around 2–3 days. Express service may also be available depending on the service and workload.',
  },
  {
    question: 'What laundry and cleaning services do you provide?',
    answer:
      'We provide Wash & Fold, Wash & Iron, Dry Cleaning, Shoe Cleaning, Sofa Cleaning, Carpet Cleaning, Blanket Cleaning, Curtain Cleaning and Car Interior Cleaning.',
  },
  {
    question: 'Do you clean delicate and premium clothes?',
    answer:
      'Yes. We provide professional care for sarees, suits, lehengas and other delicate garments. Cleaning methods are selected according to the fabric and garment.',
  },
  {
    question: 'Do you provide laundry services for businesses?',
    answer:
      'Yes. We offer customized laundry solutions for hotels, restaurants, salons and corporate requirements. You can request a quote through WhatsApp.',
  },
  {
    question: 'What payment methods are available?',
    answer:
      'You can pay using available cash or digital payment options. Payment details can be confirmed while placing your order.',
  },
  {
    question: 'How much does laundry service cost?',
    answer:
      'Wash & Fold starts at ₹55/kg and Wash & Iron at ₹75/kg. Dry cleaning and specialty cleaning prices depend on the item, fabric, size and cleaning requirement.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-4xl">

        {/* Heading */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-600">
            <HelpCircle size={15} />
            Frequently Asked Questions
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-950 sm:text-4xl md:text-5xl">
            Got Questions?
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Everything you need to know about our laundry, dry cleaning,
            pickup and delivery services.
          </p>
        </div>

        {/* FAQ */}
        <div className="mt-14 space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border bg-white transition duration-300 ${
                  isOpen
                    ? 'border-blue-200 shadow-md'
                    : 'border-slate-200 shadow-sm'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                >
                  <span
                    className={`font-bold ${
                      isOpen ? 'text-blue-700' : 'text-slate-900'
                    }`}
                  >
                    {item.question}
                  </span>

                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
                      isOpen
                        ? 'bg-blue-600 text-white'
                        : 'bg-blue-50 text-blue-600'
                    }`}
                  >
                    <ChevronDown
                      size={19}
                      className={`transition duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 px-6 py-5 leading-7 text-slate-600">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* WhatsApp Help */}
        <div className="mt-10 rounded-3xl bg-blue-600 p-7 text-center text-white sm:p-8">
          <h3 className="text-xl font-bold">
            Still have a question?
          </h3>

          <p className="mt-2 text-blue-100">
            Chat with us directly on WhatsApp and we&apos;ll help you.
          </p>

          <a
            href="https://wa.me/918114466328?text=Hello%20Dust%20To%20Shine%20Laundry,%20I%20have%20a%20question."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-bold text-blue-700 transition hover:-translate-y-1"
          >
            <MessageCircle size={19} />
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}