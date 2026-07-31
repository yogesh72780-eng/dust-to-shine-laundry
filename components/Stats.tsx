"use client";

import { motion } from "framer-motion";
import { Users, Shirt, Star, Truck } from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "1000+",
    label: "Happy Customers",
  },
  {
    icon: Shirt,
    number: "50,000+",
    label: "Clothes Cleaned",
  },
  {
    icon: Star,
    number: "4.9/5",
    label: "Customer Rating",
  },
  {
    icon: Truck,
    number: "Free",
    label: "Pickup & Delivery",
  },
];

export default function Stats() {
  return (
    <section className="bg-white px-6 py-12">
      <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-sm"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                <Icon size={28} />
              </div>

              <h3 className="mt-4 text-3xl font-bold text-slate-900">
                {item.number}
              </h3>

              <p className="mt-2 text-slate-600">{item.label}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}