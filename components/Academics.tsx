"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Baby, BookOpen, GraduationCap } from "lucide-react";

const programs = [
  {
    icon: Baby,
    title: "Pre-Primary",
    age: "Early Years",
    description:
      "A joyful learning environment focused on creativity, communication and foundational skills.",
  },
  {
    icon: BookOpen,
    title: "Primary School",
    age: "Grades I – V",
    description:
      "Building strong academic foundations through engaging and activity-based learning.",
  },
  {
    icon: GraduationCap,
    title: "Middle School",
    age: "Grades VI – VIII",
    description:
      "Developing independent thinkers through academics, collaboration and real-world learning.",
  },
];

export default function Academics() {
  return (
    <section className="bg-[#f7f8f5] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
            Our Academics
          </p>

          <h2 className="mt-3 text-4xl font-bold text-[#12372a] md:text-5xl">
            Learning Designed for Every Stage
          </h2>

          <p className="mt-5 leading-7 text-gray-600">
            Our academic programs encourage students to explore, question,
            discover and grow.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {programs.map(({ icon: Icon, title, age, description }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              whileHover={{ y: -8 }}
              className="group rounded-[1.5rem] border border-gray-100 bg-white p-8 shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#12372a]/10 text-[#12372a] group-hover:bg-[#12372a] group-hover:text-white">
                <Icon size={27} />
              </div>

              <span className="text-xs font-bold uppercase tracking-wider text-[#1f6f50]">
                {age}
              </span>

              <h3 className="mt-2 text-2xl font-bold text-[#12372a]">
                {title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">{description}</p>

              <button className="mt-6 flex items-center gap-2 font-semibold text-[#1f6f50]">
                Learn More <ArrowUpRight size={17} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}