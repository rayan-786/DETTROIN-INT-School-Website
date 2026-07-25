"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Parent",
    text: "The school provides a wonderful balance of academics, creativity and personal development.",
  },
  {
    name: "Rahul Mehta",
    role: "Parent",
    text: "Teachers are supportive and the learning environment encourages children to become confident and curious.",
  },
  {
    name: "Ananya Verma",
    role: "Parent",
    text: "A safe and inspiring environment where students receive the opportunities they need to grow.",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">

        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
            Parent Stories
          </p>

          <h2 className="mt-3 text-4xl font-bold text-[#12372a] md:text-5xl">
            Trusted by Our Community
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-3xl border border-gray-100 p-8 shadow-sm"
            >
              <Quote size={32} className="text-[#e9b949]" />

              <div className="mt-5 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={16}
                    className="fill-[#e9b949] text-[#e9b949]"
                  />
                ))}
              </div>

              <p className="mt-5 leading-7 text-gray-600">
                &ldquo;{item.text}&rdquo;
              </p>

              <div className="mt-7 border-t border-gray-100 pt-5">
                <p className="font-bold text-[#12372a]">
                  {item.name}
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}