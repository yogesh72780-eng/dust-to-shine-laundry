export default function MapSection() {
  return (
    <section className="bg-slate-50 px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="font-semibold uppercase tracking-widest text-sky-600">
            Our Location
          </p>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-5xl">
            Visit Dust To Shine Laundry
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            S1, Behind Poddar International College, Mansarovar, Jaipur – 302020
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
          <iframe
            title="Dust To Shine Laundry Location"
            src="https://www.google.com/maps?q=Poddar%20International%20College%20Mansarovar%20Jaipur&output=embed"
            width="100%"
            height="450"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="border-0"
          />
        </div>
      </div>
    </section>
  );
}