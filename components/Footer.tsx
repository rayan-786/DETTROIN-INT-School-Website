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

          <div className="mt-6 flex gap-3">
            <a
              href="#"
              aria-label="School website"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-[#e9b949] hover:text-[#12372a]"
            >
              <Globe size={19} />
            </a>

            <Link
              href="/contact"
              aria-label="Contact school"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 transition hover:-translate-y-1 hover:bg-[#e9b949] hover:text-[#12372a]"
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
                className="group flex items-center gap-2 text-sm text-white/60 hover:text-[#e9b949]"
              >
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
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
              className="hover:text-[#e9b949]"
            >
              Pre-Primary
            </Link>

            <Link
              href="/academics"
              className="hover:text-[#e9b949]"
            >
              Primary School
            </Link>

            <Link
              href="/academics"
              className="hover:text-[#e9b949]"
            >
              Middle School
            </Link>

            <Link
              href="/admissions"
              className="hover:text-[#e9b949]"
            >
              Admission Process
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Get In Touch
          </h3>

          <div className="space-y-5">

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
                  Aligarh, Uttar Pradesh, India
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Phone
                size={19}
                className="mt-1 shrink-0 text-[#e9b949]"
              />

              <div>
                <p className="text-sm font-semibold text-white">
                  Call Us
                </p>

                <p className="mt-1 text-sm text-white/60">
                  Contact School Office
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Mail
                size={19}
                className="mt-1 shrink-0 text-[#e9b949]"
              />

              <div>
                <p className="text-sm font-semibold text-white">
                  Email Us
                </p>

                <p className="mt-1 text-sm text-white/60">
                  School Administration
                </p>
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

          <div className="flex gap-6">
            <Link
              href="/"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              href="/"
              className="transition hover:text-white"
            >
              Terms
            </Link>
          </div>

        </div>
      </div>
    </footer>
  );
}