"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Users, Award, BookOpen } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f4f7f3]">
      <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#e9b949]/10 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#1f6f50]/10 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1f6f50]/20 bg-white px-4 py-2 text-sm font-semibold text-[#1f6f50] shadow-sm">
            <Award size={16} />
            Inspiring Excellence Since 2014
          </div>

          <h1 className="max-w-2xl text-5xl font-bold leading-[1.08] text-[#12372a] md:text-6xl lg:text-7xl">
            Where Young Minds
            <span className="block text-[#1f6f50]">Learn & Flourish.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 md:text-lg">
            Empowering students with knowledge, confidence and character
            through a nurturing environment built for tomorrow&apos;s leaders.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/admissions"
              className="flex items-center justify-center gap-2 rounded-full bg-[#12372a] px-7 py-4 font-semibold text-white shadow-lg shadow-green-950/10 hover:-translate-y-1 hover:bg-[#1f6f50]"
            >
              Explore Admissions
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/about"
              className="flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-7 py-4 font-semibold text-[#12372a] hover:border-[#1f6f50]"
            >
              <Play size={17} />
              Discover Our School
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-gray-200 pt-8">
            <div className="flex items-center gap-3">
              <Users className="text-[#1f6f50]" />
              <div>
                <strong className="block text-xl text-[#12372a]">500+</strong>
                <span className="text-xs text-gray-500">Students</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <BookOpen className="text-[#1f6f50]" />
              <div>
                <strong className="block text-xl text-[#12372a]">30+</strong>
                <span className="text-xs text-gray-500">Educators</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Award className="text-[#1f6f50]" />
              <div>
                <strong className="block text-xl text-[#12372a]">10+</strong>
                <span className="text-xs text-gray-500">Years</span>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative h-[450px] overflow-hidden rounded-[2rem] shadow-2xl md:h-[600px]">
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=85"
              alt="Students learning in classroom"
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#12372a]/40 to-transparent" />
          </div>

          <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white p-5 shadow-xl md:-left-10">
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
              Our Mission
            </p>
            <p className="mt-1 font-serif text-lg font-bold text-[#12372a]">
              Learn • Lead • Inspire
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}