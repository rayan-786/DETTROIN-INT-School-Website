import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="px-5 py-16 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#12372a] px-6 py-16 text-center md:px-12 md:py-20">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#e9b949]/10" />
        <div className="absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-white/5" />

        <div className="relative mx-auto max-w-3xl">
          <p className="font-semibold uppercase tracking-[0.2em] text-[#e9b949]">
            Admissions Open
          </p>

          <h2 className="mt-4 text-4xl font-bold text-white md:text-5xl">
            Give Your Child a Strong Start for a Bright Future
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-white/70">
            Discover a learning environment designed to inspire curiosity,
            confidence and lifelong success.
          </p>

          <Link
            href="/admissions"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e9b949] px-7 py-4 font-bold text-[#12372a] hover:-translate-y-1"
          >
            Start Your Admission
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}