'use client';

import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Phone,
  Shirt,
  Sparkles,
  WashingMachine,
  Wind,
} from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-sky-700 via-sky-600 to-cyan-500 text-white"
    >
      {/* Background decoration */}
      <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-yellow-300/20 blur-3xl" />

      <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
        {/* Left content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-yellow-300 backdrop-blur"
          >
            <Sparkles size={17} />
            Doorstep Laundry Service
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="max-w-3xl text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-7xl"
          >
            Fresh Clothes,
            <span className="mt-2 block text-yellow-300">
              Delivered to Your Door
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="mt-6 max-w-xl text-lg leading-8 text-sky-50 sm:text-xl"
          >
            Premium laundry and dry-cleaning services in Jaipur with safe
            cleaning, professional finishing and doorstep pickup and delivery.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-7 grid gap-3 text-sm sm:grid-cols-2 sm:text-base"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-yellow-300" size={20} />
              Free doorstep pickup
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-yellow-300" size={20} />
              Professional cleaning
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-yellow-300" size={20} />
              Affordable pricing
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-yellow-300" size={20} />
              Fast delivery
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="https://wa.me/918114466328?text=Hello%20Dust%20To%20Shine%20Laundry,%20I%20want%20to%20book%20a%20pickup."
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-yellow-400 px-7 py-3.5 font-bold text-slate-900 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-yellow-300"
            >
              Book Free Pickup
            </a>

            <a
              href="tel:+918114466328"
              className="flex items-center gap-2 rounded-xl border border-white/70 px-7 py-3.5 font-semibold transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-sky-700"
            >
              <Phone size={20} />
              Call Now
            </a>
          </motion.div>
        </div>

        {/* Right graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto flex h-[420px] w-full max-w-lg items-center justify-center"
        >
          <motion.div
            animate={{ scale: [1, 1.06, 1] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute h-80 w-80 rounded-full bg-white/15"
          />

          <div className="relative z-10 flex h-72 w-72 flex-col items-center justify-center rounded-[3.5rem] border border-white/50 bg-white p-8 text-sky-600 shadow-2xl sm:h-80 sm:w-80">
            <WashingMachine size={125} strokeWidth={1.4} />

            <div className="mt-6 flex items-center gap-4">
              <Shirt size={34} />
              <Sparkles size={34} />
              <Wind size={34} />
            </div>

            <p className="mt-5 text-center font-bold text-slate-700">
              Wash • Iron • Dry Clean
            </p>
          </div>

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute left-0 top-12 rounded-2xl bg-white p-4 text-sky-600 shadow-xl"
          >
            <Sparkles size={32} />
          </motion.div>

          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            className="absolute bottom-8 right-0 rounded-2xl bg-yellow-400 p-4 text-slate-900 shadow-xl"
          >
            <Shirt size={32} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}