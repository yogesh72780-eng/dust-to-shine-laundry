import { MapPin, Navigation } from 'lucide-react';

export default function MapSection() {
  return (
    <section className="bg-slate-50 px-6 py-24">
      <div className="mx-auto max-w-7xl">

        {/* Heading */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-600">
            <MapPin size={15} />
            Our Location
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-950 sm:text-4xl md:text-5xl">
            Visit Dust To Shine Laundry
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            S1, Behind Poddar International College, Mansarovar,
            Jaipur – 302020
          </p>

          {/* Google Maps Button */}
          <a
            href="https://share.google/n4oYXQXxjqfJa1j5q"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-bold text-white shadow-md transition hover:-translate-y-1 hover:bg-blue-700"
          >
            <Navigation size={18} />
            Get Directions
          </a>
        </div>

        {/* Google Map */}
        <div className="mt-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-2 shadow-xl">
          <iframe
            title="Dust To Shine Laundry Location"
            src="https://www.google.com/maps?q=S1%2C%20Behind%20Poddar%20International%20College%2C%20Mansarovar%2C%20Jaipur%20302020&output=embed"
            width="100%"
            height="480"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-[1.6rem] border-0"
          />
        </div>

        {/* Address Bottom */}
        <div className="mx-auto mt-6 flex max-w-2xl items-start justify-center gap-3 text-center text-sm text-slate-500">
          <MapPin
            size={18}
            className="mt-0.5 shrink-0 text-blue-600"
          />

          <p>
            S1, Behind Poddar International College, Mansarovar,
            Jaipur – 302020
          </p>
        </div>
      </div>
    </section>
  );
}