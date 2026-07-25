"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, GraduationCap, ArrowRight } from "lucide-react";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Academics", href: "/academics" },
  { name: "Admissions", href: "/admissions" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">

        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#12372a] text-white">
            <GraduationCap size={25} />
          </div>

          <div>
            <p className="font-serif text-lg font-bold leading-tight text-[#12372a]">
              Excellence
            </p>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-500">
              International School
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-700 hover:text-[#1f6f50]"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <Link
          href="/admissions"
          className="hidden items-center gap-2 rounded-full bg-[#12372a] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1f6f50] lg:flex"
        >
          Apply Now
          <ArrowRight size={16} />
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-[#12372a] lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t bg-white px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 font-medium text-gray-700 hover:bg-gray-50"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/admissions"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-xl bg-[#12372a] px-5 py-3 text-center font-semibold text-white"
            >
              Apply for Admission
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}