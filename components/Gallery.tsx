"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const images = [
  "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=900&q=80",
];

export default function Gallery() {
  return (
    <section className="bg-[#f7f8f5] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
              Campus Life
            </p>
            <h2 className="mt-3 text-4xl font-bold text-[#12372a] md:text-5xl">
              Moments That Matter
            </h2>
          </div>

          <Link
            href="/gallery"
            className="flex items-center gap-2 font-semibold text-[#1f6f50]"
          >
            Explore Gallery <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {images.map((image, index) => (
            <motion.div
              key={image}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group overflow-hidden rounded-2xl ${
                index === 0 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <img
                src={image}
                alt={`School campus life ${index + 1}`}
                className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}