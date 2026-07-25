import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Award, Eye, Heart, Target, Users } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* Hero */}
        <section className="bg-[#12372a] px-5 py-20 text-center text-white md:py-28">
          <div className="mx-auto max-w-4xl">
            <p className="font-semibold uppercase tracking-[0.2em] text-[#e9b949]">
              About Us
            </p>

            <h1 className="mt-4 text-5xl font-bold md:text-6xl">
              Education That Shapes the Future
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/70">
              We nurture curious minds, confident learners and responsible
              individuals through meaningful education.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
            <div className="overflow-hidden rounded-[2rem]">
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=85"
                alt="Students learning"
                className="h-[500px] w-full object-cover"
              />
            </div>

            <div>
              <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
                Our Story
              </p>

              <h2 className="mt-3 text-4xl font-bold text-[#12372a] md:text-5xl">
                A Place to Learn, Grow and Belong
              </h2>

              <p className="mt-6 leading-8 text-gray-600">
                Excellence International School is committed to providing an
                engaging learning environment where students are encouraged to
                discover their strengths, develop confidence and pursue
                excellence.
              </p>

              <p className="mt-4 leading-8 text-gray-600">
                Our approach combines academic learning with creativity,
                character development, collaboration and practical
                experiences.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-5">
                <div className="rounded-2xl bg-[#f4f7f3] p-5">
                  <Users className="text-[#1f6f50]" />
                  <p className="mt-3 text-2xl font-bold text-[#12372a]">
                    500+
                  </p>
                  <p className="text-sm text-gray-500">Students</p>
                </div>

                <div className="rounded-2xl bg-[#f4f7f3] p-5">
                  <Award className="text-[#1f6f50]" />
                  <p className="mt-3 text-2xl font-bold text-[#12372a]">
                    10+
                  </p>
                  <p className="text-sm text-gray-500">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission Vision Values */}
        <section className="bg-[#f7f8f5] py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-12 text-center">
              <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
                What Guides Us
              </p>

              <h2 className="mt-3 text-4xl font-bold text-[#12372a]">
                Our Purpose & Values
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <InfoCard
                icon={<Target size={28} />}
                title="Our Mission"
                text="To provide meaningful education that develops knowledge, confidence, creativity and strong character."
              />

              <InfoCard
                icon={<Eye size={28} />}
                title="Our Vision"
                text="To inspire every learner to become curious, capable and prepared to make a positive difference."
              />

              <InfoCard
                icon={<Heart size={28} />}
                title="Our Values"
                text="Respect, integrity, curiosity, compassion, responsibility and a lifelong passion for learning."
              />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function InfoCard({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-sm">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#12372a] text-[#e9b949]">
        {icon}
      </div>

      <h3 className="mt-6 text-2xl font-bold text-[#12372a]">{title}</h3>

      <p className="mt-4 leading-7 text-gray-600">{text}</p>
    </div>
  );
}