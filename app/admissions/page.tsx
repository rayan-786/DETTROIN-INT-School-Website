import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FileCheck,
  MessageSquare,
  School,
  CalendarDays,
  HelpCircle,
} from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    number: "01",
    title: "Submit Enquiry",
    text: "Share your basic details with our admission team through the enquiry form.",
  },
  {
    icon: MessageSquare,
    number: "02",
    title: "School Interaction",
    text: "Connect with our admission team to understand the school and academic program.",
  },
  {
    icon: FileCheck,
    number: "03",
    title: "Documentation",
    text: "Submit the required documents for verification and complete the application.",
  },
  {
    icon: School,
    number: "04",
    title: "Admission",
    text: "After completing the process, receive confirmation and begin your journey with us.",
  },
];

const documents = [
  "Birth certificate of the student",
  "Recent passport-size photographs",
  "Previous school report card, if applicable",
  "Transfer certificate, if applicable",
  "Parent / guardian identification",
  "Other documents requested by the school",
];

export default function AdmissionsPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#12372a] px-5 py-20 text-white md:py-28">
          <div className="absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#e9b949]/10 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="font-semibold uppercase tracking-[0.2em] text-[#e9b949]">
                Admissions
              </p>

              <h1 className="mt-4 text-5xl font-bold leading-tight md:text-6xl">
                Begin Your Child&apos;s Learning Journey
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
                Join a school community committed to helping every student
                learn, grow and discover their potential.
              </p>

              <Link
                href="#enquiry"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e9b949] px-7 py-4 font-bold text-[#12372a] transition hover:-translate-y-1"
              >
                Enquire Now
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
                How to Apply
              </p>

              <h2 className="mt-3 text-4xl font-bold text-[#12372a] md:text-5xl">
                A Simple Admission Process
              </h2>

              <p className="mt-5 leading-7 text-gray-600">
                We aim to make the admission experience clear, simple and
                welcoming for every family.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {steps.map(({ icon: Icon, number, title, text }) => (
                <div
                  key={number}
                  className="relative rounded-3xl border border-gray-100 p-7 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <span className="absolute right-6 top-5 text-4xl font-bold text-[#12372a]/5">
                    {number}
                  </span>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#12372a] text-[#e9b949]">
                    <Icon size={26} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-[#12372a]">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* DOCUMENTS */}
        <section className="bg-[#f7f8f5] py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-2 lg:px-8">
            <div>
              <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
                Application
              </p>

              <h2 className="mt-3 text-4xl font-bold text-[#12372a] md:text-5xl">
                Documents You May Need
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-gray-600">
                Keep these documents ready while completing the admission
                process. Requirements may vary depending on the grade.
              </p>

              <div className="mt-8 space-y-4">
                {documents.map((document) => (
                  <div key={document} className="flex items-center gap-3">
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-[#1f6f50]"
                    />
                    <span className="text-gray-700">{document}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-[#12372a] p-8 text-white md:p-10">
              <CalendarDays size={35} className="text-[#e9b949]" />

              <h3 className="mt-6 text-3xl font-bold">
                Planning an Admission?
              </h3>

              <p className="mt-4 leading-7 text-white/70">
                Speak with our admission team to learn about available classes,
                the application process and school facilities.
              </p>

              <div className="mt-8 rounded-2xl bg-white/10 p-5">
                <p className="text-sm text-white/60">Admission Support</p>
                <p className="mt-1 font-semibold">
                  Contact the school admission office
                </p>
              </div>

              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#e9b949] px-6 py-3.5 font-bold text-[#12372a]"
              >
                Contact Admission Team
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* ENQUIRY */}
        <section id="enquiry" className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-4xl px-5 lg:px-8">
            <div className="text-center">
              <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
                Admission Enquiry
              </p>

              <h2 className="mt-3 text-4xl font-bold text-[#12372a] md:text-5xl">
                Interested in Joining Us?
              </h2>

              <p className="mx-auto mt-5 max-w-xl leading-7 text-gray-600">
                Share your details and our admission team can guide you through
                the next steps.
              </p>
            </div>

            <div className="mt-12 rounded-[2rem] border border-gray-100 bg-[#f7f8f5] p-6 shadow-sm md:p-10">
              <form className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#12372a]">
                    Parent Name
                  </label>

                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 outline-none transition focus:border-[#1f6f50]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#12372a]">
                    Student Name
                  </label>

                  <input
                    type="text"
                    placeholder="Student name"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 outline-none transition focus:border-[#1f6f50]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#12372a]">
                    Email Address
                  </label>

                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 outline-none transition focus:border-[#1f6f50]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#12372a]">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    placeholder="+91"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 outline-none transition focus:border-[#1f6f50]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#12372a]">
                    Applying For
                  </label>

                  <select
                    defaultValue=""
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 outline-none transition focus:border-[#1f6f50]"
                  >
                    <option value="" disabled>
                      Select class
                    </option>
                    <option>Pre-Primary</option>
                    <option>Primary School</option>
                    <option>Middle School</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#12372a]">
                    Academic Year
                  </label>

                  <select className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 outline-none transition focus:border-[#1f6f50]">
                    <option>2026 - 2027</option>
                    <option>2027 - 2028</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-[#12372a]">
                    Message
                  </label>

                  <textarea
                    rows={5}
                    placeholder="How can we help you?"
                    className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3.5 outline-none transition focus:border-[#1f6f50]"
                  />
                </div>

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#12372a] px-7 py-4 font-bold text-white transition hover:bg-[#1f6f50] sm:w-auto"
                  >
                    Submit Enquiry
                    <ArrowRight size={18} />
                  </button>
                </div>
              </form>
            </div>

            <div className="mt-6 flex items-start justify-center gap-2 text-sm text-gray-500">
              <HelpCircle size={17} className="mt-0.5 shrink-0" />
              This form is for admission enquiries. The school will provide
              final admission details directly.
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}