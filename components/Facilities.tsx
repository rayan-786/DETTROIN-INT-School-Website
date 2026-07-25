"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  FlaskConical,
  Monitor,
  Palette,
  Trophy,
  ShieldCheck,
} from "lucide-react";

const facilities = [
  {
    icon: BookOpen,
    title: "Modern Library",
    text: "A rich collection of books and resources that inspire lifelong reading.",
  },
  {
    icon: FlaskConical,
    title: "Science Labs",
    text: "Hands-on experiments that turn scientific concepts into experiences.",
  },
  {
    icon: Monitor,
    title: "Smart Classrooms",
    text: "Technology-enabled classrooms designed for interactive learning.",
  },
  {
    icon: Trophy,
    title: "Sports & Fitness",
    text: "Activities that build fitness, teamwork, discipline and confidence.",
  },
  {
    icon: Palette,
    title: "Arts & Creativity",
    text: "Dedicated opportunities for students to explore art, music and creativity.",
  },
  {
    icon: ShieldCheck,
    title: "Safe Campus",
    text: "A secure and supportive environment where every child feels at home.",
  },
];

export default function Facilities() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        <div className="mb-14 max-w-2xl">
          <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
            Campus Facilities
          </p>

          <h2 className="mt-3 text-4xl font-bold text-[#12372a] md:text-5xl">
            Everything Students Need to Thrive
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map(({ icon: Icon, title, text }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className="rounded-2xl border border-gray-100 p-7 transition hover:border-[#1f6f50]/30 hover:shadow-lg"
            >
              <Icon className="mb-5 text-[#1f6f50]" size={30} />

              <h3 className="text-xl font-bold text-[#12372a]">{title}</h3>

              <p className="mt-3 leading-7 text-gray-600">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}