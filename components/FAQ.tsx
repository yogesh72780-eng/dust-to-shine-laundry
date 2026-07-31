"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Laundry pickup kaise book karein?",
    answer:
      "Aap Call Now ya WhatsApp button par click karke apna naam, address aur service bhej sakte hain.",
  },
  {
    question: "Pickup aur delivery free hai?",
    answer:
      "Selected areas aur minimum order ke liye doorstep pickup aur delivery available hai. Exact details call ya WhatsApp par confirm karein.",
  },
  {
    question: "Kapde kitne din me deliver hote hain?",
    answer:
      "Normal laundry generally 2–3 din me deliver hoti hai. Urgent service availability ke hisaab se confirm ki ja sakti hai.",
  },
  {
    question: "Kya shoes aur blankets bhi clean hote hain?",
    answer:
      "Haan, hum shoes, blankets, quilts, carpets, sofas aur delicate garments ki professional cleaning karte hain.",
  },
  {
    question: "Payment kaise kar sakte hain?",
    answer:
      "Aap cash ya available digital payment methods se payment kar sakte hain.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-sky-600">
            Frequently Asked Questions
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
            Common Questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Laundry booking aur delivery se jude common questions ke answers.
          </p>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-slate-900">
                    {item.question}
                  </span>

                  <ChevronDown
                    size={22}
                    className={`shrink-0 text-sky-600 transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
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
      </div>
    </section>
  );
}