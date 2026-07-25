import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/CTA";
import { Camera } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80",
    title: "Classroom Learning",
    category: "Academics",
  },
  {
    src: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80",
    title: "Student Life",
    category: "Campus",
  },
  {
    src: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=80",
    title: "Interactive Learning",
    category: "Academics",
  },
  {
    src: "https://images.unsplash.com/photo-1588072432836-e10032774350?auto=format&fit=crop&w=1000&q=80",
    title: "Young Learners",
    category: "Activities",
  },
  {
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=80",
    title: "Learning Together",
    category: "Classroom",
  },
  {
    src: "https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1000&q=80",
    title: "Friendship & Community",
    category: "Campus",
  },
];

export default function GalleryPage() {
  return (
    <>
      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#12372a] px-5 py-20 text-center text-white md:py-28">
          <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#e9b949]/10 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-white/5 blur-3xl" />

          <div className="relative mx-auto max-w-4xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-[#e9b949]">
              <Camera size={27} />
            </div>

            <p className="mt-6 font-semibold uppercase tracking-[0.2em] text-[#e9b949]">
              School Gallery
            </p>

            <h1 className="mt-4 text-5xl font-bold md:text-6xl">
              Life at Excellence
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/70">
              A glimpse into learning, creativity, friendship and memorable
              moments from our school community.
            </p>
          </div>
        </section>

        {/* GALLERY */}
        <section className="bg-[#f7f8f5] py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-12">
              <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
                Explore Our Campus
              </p>

              <h2 className="mt-3 text-4xl font-bold text-[#12372a] md:text-5xl">
                Moments That Make Us Proud
              </h2>

              <p className="mt-5 max-w-2xl leading-7 text-gray-600">
                Every day brings new opportunities to learn, explore and grow.
              </p>
            </div>

            <div className="grid auto-rows-[300px] gap-5 md:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((image, index) => (
                <div
                  key={image.src}
                  className={`group relative overflow-hidden rounded-[1.5rem] ${
                    index === 0 || index === 5
                      ? "lg:col-span-2"
                      : ""
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b261d]/80 via-transparent to-transparent opacity-80" />

                  <div className="absolute bottom-0 left-0 p-6 text-white">
                    <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#e9b949]">
                      {image.category}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold">
                      {image.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="bg-white py-20">
          <div className="mx-auto max-w-7xl px-5 text-center lg:px-8">
            <p className="font-semibold uppercase tracking-[0.2em] text-[#1f6f50]">
              More Than Academics
            </p>

            <h2 className="mx-auto mt-3 max-w-3xl text-4xl font-bold text-[#12372a] md:text-5xl">
              Creating Experiences Students Remember
            </h2>

            <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-600">
              From classroom activities to celebrations and collaborative
              learning, school life is filled with opportunities for students
              to discover their interests and build lasting friendships.
            </p>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </>
  );
}