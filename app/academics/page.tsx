import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import {
  Baby,
  BookOpen,
  GraduationCap,
  Brain,
  Palette,
  Trophy,
  Monitor,
  FlaskConical,
  CheckCircle2,
} from "lucide-react";

const programs = [
  {
    icon: Baby,
    level: "Early Years",
    title: "Pre-Primary",
    description:
      "A playful and nurturing environment where young learners develop communication, creativity and essential foundational skills.",
    features: [
      "Activity-based learning",
      "Language development",
      "Creative expression",
      "Social & emotional growth",
    ],
  },
  {
    icon: BookOpen,
    level: "Grades I – V",
    title: "Primary School",
    description:
      "Strong academic foundations combined with interactive learning that encourages curiosity, confidence and independent thinking.",
    features: [
      "Core academic subjects",
      "Interactive learning",
      "Arts & activities",
      "Digital learning",
    ],
  },
  {
    icon: GraduationCap,
    level: "Grades VI – VIII",
    title: "Middle School",
    description:
      "A challenging and supportive program designed to develop critical thinking, collaboration and academic independence.",
    features: [
      "Advanced academics",
      "Project-based learning",
      "Science & technology",
      "Leadership development",
    ],
  },
];

const approach = [
  {
    icon: Brain,
    title: "Critical Thinking",
    text: "Students learn to question, analyze and solve meaningful problems.",
  },
  {
    icon: FlaskConical,
    title: "Experiential Learning",
    text: "Practical activities connect classroom concepts with real experiences.",
  },
  {
    icon: Monitor,
    title: "Digital Learning",
    text: "Technology supports engaging and interactive classroom experiences.",
  },
  {
    icon: Palette,
    title: "Creative Expression",
    text: "Art and creativity help students explore their talents and imagination.",
  },
  {
    icon: Trophy,
    title: "Holistic Growth",
    text: "Sports and activities develop teamwork, confidence and discipline.",
  },
  {
    icon: BookOpen,
    title: "Strong Foundations",
    text: "A structured curriculum builds essential knowledge and learning skills.",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#12372a] px-5 py-20 text-center text-white md:py-28">
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#e9b949]/10 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto max-w-4xl">
            <p className="font-semibold uppercase tracking-[0.2em] text-[#e9b949]">
              Academics
            </p>

            <h1 className="mt-4 text-5xl font-bold md:text-6xl">
              Learning That Inspires Curiosity
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/70">
              Our academic programs combine strong foundations with creativity,
              technology and real-world learning.
            </p>
          </div>
        </section>

        {/* Programs */}
        <section className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
                Learning Journey
              </p>

              <h2 className="mt-3 text-4xl font-bold text-[#12372a] md:text-5xl">
                Programs for Every Stage
              </h2>

              <p className="mt-5 leading-7 text-gray-600">
                Each stage is thoughtfully designed to support students as they
                grow academically, socially and personally.
              </p>
            </div>

            <div className="grid gap-7 lg:grid-cols-3">
              {programs.map(
                ({ icon: Icon, level, title, description, features }) => (
                  <div
                    key={title}
                    className="group rounded-[2rem] border border-gray-100 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#12372a] text-[#e9b949]">
                      <Icon size={30} />
                    </div>

                    <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-[#1f6f50]">
                      {level}
                    </p>

                    <h3 className="mt-2 text-3xl font-bold text-[#12372a]">
                      {title}
                    </h3>

                    <p className="mt-4 leading-7 text-gray-600">
                      {description}
                    </p>

                    <div className="mt-7 space-y-3 border-t border-gray-100 pt-6">
                      {features.map((feature) => (
                        <div
                          key={feature}
                          className="flex items-center gap-3 text-sm text-gray-700"
                        >
                          <CheckCircle2
                            size={17}
                            className="shrink-0 text-[#1f6f50]"
                          />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* Approach */}
        <section className="bg-[#f7f8f5] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-14 max-w-2xl">
              <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
                Our Approach
              </p>

              <h2 className="mt-3 text-4xl font-bold text-[#12372a] md:text-5xl">
                Beyond the Classroom
              </h2>

              <p className="mt-5 leading-7 text-gray-600">
                Education should prepare students not only for examinations,
                but also for the opportunities and challenges of life.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {approach.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-2xl bg-white p-7 transition duration-300 hover:shadow-lg"
                >
                  <Icon size={29} className="text-[#1f6f50]" />

                  <h3 className="mt-5 text-xl font-bold text-[#12372a]">
                    {title}
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </>
  );
}