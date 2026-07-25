import Link from "next/link";
import {
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Globe,
  MessageCircle,
  ArrowRight,
} from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0b261d] text-white">
      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8 lg:py-20">

        {/* School Info */}
        <div>
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e9b949] text-[#12372a]">
              <GraduationCap size={27} />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                Excellence
              </h3>

              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50">
                International School
              </p>
            </div>
          </Link>

          <p className="mt-6 max-w-sm leading-7 text-white/60">
            Inspiring young minds through quality education, strong values,
            creativity and meaningful learning experiences.
          </p>

          {/* Social Links */}
          <div className="mt-6 flex flex-wrap gap-3">

            {/* Official Website */}
            <a
              href="https://excellenceinternationalschool.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Official Website"
              title="Official Website"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition duration-300 hover:-translate-y-1 hover:bg-[#e9b949] hover:text-[#12372a]"
            >
              <Globe size={19} />
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/ExcllenceInternationalSchool/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              title="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition duration-300 hover:-translate-y-1 hover:bg-[#e9b949] hover:text-[#12372a]"
            >
              <FaFacebookF size={18} />
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/popular/excellence-international-school/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition duration-300 hover:-translate-y-1 hover:bg-[#e9b949] hover:text-[#12372a]"
            >
              <FaInstagram size={19} />
            </a>

            {/* Contact */}
            <Link
              href="/contact"
              aria-label="Contact School"
              title="Contact School"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition duration-300 hover:-translate-y-1 hover:bg-[#e9b949] hover:text-[#12372a]"
            >
              <MessageCircle size={19} />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Quick Links
          </h3>

          <div className="flex flex-col gap-4">
            {[
              ["About Us", "/about"],
              ["Academics", "/academics"],
              ["Admissions", "/admissions"],
              ["Gallery", "/gallery"],
              ["Contact Us", "/contact"],
            ].map(([name, href]) => (
              <Link
                key={name}
                href={href}
                className="group flex items-center gap-2 text-sm text-white/60 transition hover:text-[#e9b949]"
              >
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

                {name}
              </Link>
            ))}
          </div>
        </div>

        {/* Academics */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Academics
          </h3>

          <div className="flex flex-col gap-4 text-sm text-white/60">
            <Link
              href="/academics"
              className="transition hover:text-[#e9b949]"
            >
              Pre-Primary
            </Link>

            <Link
              href="/academics"
              className="transition hover:text-[#e9b949]"
            >
              Primary School
            </Link>

            <Link
              href="/academics"
              className="transition hover:text-[#e9b949]"
            >
              Middle School
            </Link>

            <Link
              href="/admissions"
              className="transition hover:text-[#e9b949]"
            >
              Admission Process
            </Link>
          </div>
        </div>

        {/* Contact Details */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Get In Touch
          </h3>

          <div className="space-y-5">

            {/* Address */}
            <div className="flex gap-3">
              <MapPin
                size={20}
                className="mt-1 shrink-0 text-[#e9b949]"
              />

              <div>
                <p className="text-sm font-semibold text-white">
                  School Campus
                </p>

                <p className="mt-1 text-sm leading-6 text-white/60">
                  Ramghat Road, Aligarh 202001,
                  Uttar Pradesh, India
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-3">
              <Phone
                size={19}
                className="mt-1 shrink-0 text-[#e9b949]"
              />

              <div>
                <p className="text-sm font-semibold text-white">
                  Call Us
                </p>

                <a
                  href="tel:+917055582117"
                  className="mt-1 block text-sm text-white/60 transition hover:text-[#e9b949]"
                >
                  +91 70555 82117
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-3">
              <Mail
                size={19}
                className="mt-1 shrink-0 text-[#e9b949]"
              />

              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">
                  Email Us
                </p>

                <a
                  href="mailto:info@excellenceinternationalschool.com"
                  className="mt-1 block break-all text-sm text-white/60 transition hover:text-[#e9b949]"
                >
                  info@excellenceinternationalschool.com
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center text-sm text-white/40 md:flex-row md:text-left lg:px-8">

          <p>
            © {currentYear} Excellence International School. All rights reserved.
          </p>

          <p>
            Redesigned for Dettroin Internship Assessment
          </p>

        </div>
      </div>
    </footer>
  );
}