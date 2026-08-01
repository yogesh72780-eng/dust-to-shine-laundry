'use client';

import { useState } from 'react';
import { CalendarDays, Clock3, MapPin, Phone, User, WashingMachine } from 'lucide-react';

export default function BookingForm() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: '',
    address: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `Hello Dust To Shine Laundry,

I want to book a pickup.

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Pickup Date: ${form.date}
Pickup Time: ${form.time}
Address: ${form.address}`;

    const whatsappUrl = `https://wa.me/918114466328?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="booking" className="bg-slate-50 px-6 py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-600">
            Book a Pickup
          </span>

          <h2 className="mt-5 text-3xl font-extrabold text-slate-950 sm:text-4xl md:text-5xl">
            Schedule Your Laundry Pickup
          </h2>

          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Fill in your details and send your pickup request directly on
            WhatsApp.
          </p>

          <div className="mt-8 space-y-5">
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-blue-100 p-3 text-blue-600">
                <WashingMachine size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-900">Choose Your Service</p>
                <p className="text-sm text-slate-500">
                  Laundry, dry cleaning and more.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-blue-100 p-3 text-blue-600">
                <CalendarDays size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-900">Choose Pickup Time</p>
                <p className="text-sm text-slate-500">
                  Select a convenient date and time.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-blue-100 p-3 text-blue-600">
                <MapPin size={24} />
              </div>
              <div>
                <p className="font-bold text-slate-900">Doorstep Pickup</p>
                <p className="text-sm text-slate-500">
                  We collect directly from your address.
                </p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-xl sm:p-9"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Name
              </label>
              <div className="relative">
                <User
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Mobile Number
              </label>
              <div className="relative">
                <Phone
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Mobile number"
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Service
              </label>
              <select
                name="service"
                required
                value={form.service}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500"
              >
                <option value="">Select a service</option>
                <option>Wash & Fold</option>
                <option>Wash & Iron</option>
                <option>Dry Cleaning</option>
                <option>Shoe Cleaning</option>
                <option>Sofa Cleaning</option>
                <option>Carpet Cleaning</option>
                <option>Blanket Cleaning</option>
                <option>Curtain Cleaning</option>
                <option>Car Interior Cleaning</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Pickup Date
              </label>
              <div className="relative">
                <CalendarDays
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="date"
                  name="date"
                  required
                  value={form.date}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Pickup Time
              </label>
              <div className="relative">
                <Clock3
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="time"
                  name="time"
                  required
                  value={form.time}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Pickup Address
              </label>
              <textarea
                name="address"
                required
                rows={4}
                value={form.address}
                onChange={handleChange}
                placeholder="Enter complete pickup address"
                className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-blue-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Send Pickup Request on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}