'use client';

import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle, ShieldCheck, Truck, Tag, Clock3 } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-8 lg:py-20">
        {/* Left */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700"
          >
            ✨ Premium Laundry & Dry Cleaning
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-extrabold leading-[1.05] text-slate-950 sm:text-6xl"
          >
            Fresh. Clean.
            <span className="block bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
              Delivered to You.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-8 text-slate-600"
          >
            Professional care for your clothes with doorstep pickup & delivery.
            Because you deserve more than clean.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <a
              href="#booking"
              className="flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-blue-700"
            >
              Book a Pickup
              <ArrowRight size={18} />
            </a>

            <a
              href="https://wa.me/918114466328"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 font-semibold text-slate-800 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <MessageCircle size={18} className="text-green-500" />
              Chat on WhatsApp
            </a>
          </motion.div>

          <div className="mt-10 border-t border-slate-200 pt-6">
            <p className="font-semibold text-slate-800">
              Loved by happy customers
            </p>
            <p className="mt-1 text-sm text-slate-500">
              ⭐⭐⭐⭐⭐ Professional laundry care in Jaipur
            </p>
          </div>
        </div>

        {/* Right image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="overflow-hidden rounded-[2rem] bg-slate-100 shadow-xl">
            <img
              src="/hero-laundry.png"
              alt="Professional laundry service"
              className="h-[460px] w-full object-cover"
            />
          </div>

          <div className="absolute -left-5 top-24 rounded-2xl bg-white px-4 py-3 shadow-xl">
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-blue-600" size={24} />
              <div>
                <p className="font-bold text-slate-900">100% Safe</p>
                <p className="text-xs text-slate-500">Your clothes are in safe hands</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-4 bottom-24 rounded-2xl bg-white px-4 py-3 shadow-xl">
            <div className="flex items-center gap-3">
              <Truck className="text-blue-600" size={24} />
              <div>
                <p className="font-bold text-slate-900">On-Time Delivery</p>
                <p className="text-xs text-slate-500">Reliable doorstep service</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Feature strip */}
      <div className="border-y border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div className="flex items-center gap-3">
            <Truck className="text-blue-600" />
            <div>
              <p className="font-semibold text-slate-900">Free Pickup</p>
              <p className="text-xs text-slate-500">At your doorstep</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Clock3 className="text-blue-600" />
            <div>
              <p className="font-semibold text-slate-900">Fast Delivery</p>
              <p className="text-xs text-slate-500">Quick turnaround</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ShieldCheck className="text-blue-600" />
            <div>
              <p className="font-semibold text-slate-900">Quality Assured</p>
              <p className="text-xs text-slate-500">Professional care</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Tag className="text-blue-600" />
            <div>
              <p className="font-semibold text-slate-900">Affordable Prices</p>
              <p className="text-xs text-slate-500">Best value for money</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}