'use client';

import { motion } from 'framer-motion';
import { Shirt, Sparkles, WashingMachine, Wind } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="overflow-hidden bg-gradient-to-r from-sky-600 to-cyan-500 text-white"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 font-semibold uppercase tracking-[0.25em] text-yellow-300"
          >
            Doorstep Laundry Service
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold leading-tight md:text-6xl"
          >
            Fresh Clothes,
            <span className="block text-yellow-300">
              Delivered to Your Door
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mt-6 max-w-xl text-lg leading-8 text-sky-50"
          >
            Premium laundry and dry-cleaning services in Jaipur with safe
            cleaning, professional finishing and doorstep pickup and delivery.
          </motion.p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="tel:8114466328"
              className="rounded-xl bg-yellow-400 px-6 py-3 font-semibold text-black transition hover:scale-105"
            >
              Book Pickup
            </a>

            <a
              href="#services"
              className="rounded-xl border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-sky-600"
            >
              View Services
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto flex h-[380px] w-full max-w-md items-center justify-center"
        >
          <div className="absolute h-72 w-72 rounded-full bg-white/15 blur-sm" />

          <div className="relative z-10 flex h-64 w-64 flex-col items-center justify-center rounded-[3rem] border border-white/40 bg-white p-8 text-sky-600 shadow-2xl">
            <WashingMachine size={110} strokeWidth={1.5} />

            <div className="mt-5 flex gap-3">
              <Shirt size={32} />
              <Sparkles size={32} />
              <Wind size={32} />
            </div>
          </div>

          <div className="absolute left-0 top-10 rounded-2xl bg-white p-4 text-sky-600 shadow-xl">
            <Sparkles size={30} />
          </div>

          <div className="absolute bottom-8 right-0 rounded-2xl bg-yellow-400 p-4 text-slate-900 shadow-xl">
            <Shirt size={30} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
