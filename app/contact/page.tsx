"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Toaster, toast } from "sonner";
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  Send,
  MessageCircle,
} from "lucide-react";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  subject: z.string().min(3, "Please enter a subject"),
  message: z.string().min(10, "Message must contain at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    console.log("Contact form:", data);

    toast.success("Message submitted successfully!", {
      description: "Thank you for contacting our school.",
    });

    reset();
  };

  return (
    <>
      <Toaster position="top-right" richColors />

      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#12372a] px-5 py-20 text-center text-white md:py-28">
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#e9b949]/10 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto max-w-4xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#e9b949]">
              <MessageCircle size={27} />
            </div>

            <p className="mt-6 font-semibold uppercase tracking-[0.2em] text-[#e9b949]">
              Contact Us
            </p>

            <h1 className="mt-4 text-5xl font-bold md:text-6xl">
              We&apos;d Love to Hear From You
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/70">
              Have questions about admissions, academics or school life?
              Our team is here to help.
            </p>
          </div>
        </section>

        {/* CONTACT DETAILS + FORM */}
        <section className="bg-[#f7f8f5] py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">

            {/* LEFT */}
            <div>
              <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
                Get In Touch
              </p>

              <h2 className="mt-3 text-4xl font-bold leading-tight text-[#12372a] md:text-5xl">
                Let&apos;s Start a Conversation
              </h2>

              <p className="mt-5 leading-8 text-gray-600">
                Whether you are exploring admission opportunities or simply
                want to know more about our school, feel free to reach out.
              </p>

              <div className="mt-10 space-y-5">
                <ContactInfo
                  icon={<MapPin size={23} />}
                  title="Visit Our Campus"
                  text="Aligarh, Uttar Pradesh, India"
                />

                <ContactInfo
                  icon={<Phone size={23} />}
                  title="Call Us"
                  text="Contact School Office"
                />

                <ContactInfo
                  icon={<Mail size={23} />}
                  title="Email Us"
                  text="School Administration"
                />

                <ContactInfo
                  icon={<Clock size={23} />}
                  title="School Hours"
                  text="Monday – Saturday"
                />
              </div>
            </div>

            {/* FORM */}
            <div className="rounded-[2rem] bg-white p-6 shadow-xl shadow-black/5 md:p-10">
              <h3 className="text-3xl font-bold text-[#12372a]">
                Send Us a Message
              </h3>

              <p className="mt-2 text-gray-500">
                Fill in the form below and our team will get back to you.
              </p>

              <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-8 grid gap-6 md:grid-cols-2"
              >
                {/* NAME */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#12372a]">
                    Your Name
                  </label>

                  <input
                    {...register("name")}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition focus:border-[#1f6f50] focus:ring-2 focus:ring-[#1f6f50]/10"
                  />

                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#12372a]">
                    Email Address
                  </label>

                  <input
                    {...register("email")}
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition focus:border-[#1f6f50] focus:ring-2 focus:ring-[#1f6f50]/10"
                  />

                  {errors.email && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* PHONE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#12372a]">
                    Phone Number
                  </label>

                  <input
                    {...register("phone")}
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition focus:border-[#1f6f50] focus:ring-2 focus:ring-[#1f6f50]/10"
                  />

                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* SUBJECT */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#12372a]">
                    Subject
                  </label>

                  <input
                    {...register("subject")}
                    placeholder="Admission enquiry"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition focus:border-[#1f6f50] focus:ring-2 focus:ring-[#1f6f50]/10"
                  />

                  {errors.subject && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                {/* MESSAGE */}
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-[#12372a]">
                    Your Message
                  </label>

                  <textarea
                    {...register("message")}
                    rows={6}
                    placeholder="Tell us how we can help..."
                    className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3.5 outline-none transition focus:border-[#1f6f50] focus:ring-2 focus:ring-[#1f6f50]/10"
                  />

                  {errors.message && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* SUBMIT */}
                <div className="md:col-span-2">
                  <button
                    disabled={isSubmitting}
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#12372a] px-7 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#1f6f50] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <Send size={18} />

                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="bg-white px-5 py-20 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#12372a] px-6 py-14 text-center md:px-12">
            <p className="font-semibold uppercase tracking-[0.2em] text-[#e9b949]">
              Visit Us
            </p>

            <h2 className="mx-auto mt-3 max-w-2xl text-4xl font-bold text-white">
              Come Experience Our School Community
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/60">
              Connect with our team to learn more about the campus, programs
              and admission opportunities.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function ContactInfo({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#12372a]/10 text-[#1f6f50]">
        {icon}
      </div>

      <div>
        <h3 className="font-bold text-[#12372a]">{title}</h3>
        <p className="mt-1 text-sm text-gray-500">{text}</p>
      </div>
    </div>
  );
}