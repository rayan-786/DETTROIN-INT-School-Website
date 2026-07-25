"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function About() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="overflow-hidden rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=85"
              alt="Students at school"
              className="h-[500px] w-full object-cover"
            />
          </div>

          <div className="absolute -bottom-7 right-4 rounded-2xl bg-[#e9b949] p-6 shadow-xl md:right-[-20px]">
            <p className="text-4xl font-bold text-[#12372a]">10+</p>
            <p className="text-sm font-semibold text-[#12372a]">
              Years of Excellence
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-3 font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
            About Our School
          </p>

          <h2 className="text-4xl font-bold leading-tight text-[#12372a] md:text-5xl">
            Building Bright Futures Through Quality Education
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            We believe education goes beyond textbooks. Our learning
            environment encourages curiosity, creativity, confidence and
            strong values that prepare every child for the future.
          </p>

          <div className="mt-7 space-y-4">
            {[
              "Student-centered learning environment",
              "Experienced and dedicated educators",
              "Focus on academics, creativity and character",
              "Safe, inclusive and supportive campus",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2
                  size={20}
                  className="shrink-0 text-[#1f6f50]"
                />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="mt-8 inline-block rounded-full bg-[#12372a] px-7 py-3.5 font-semibold text-white hover:bg-[#1f6f50]"
          >
            Learn More About Us
          </Link>
        </motion.div>
      </div>
    </section>
  );
}