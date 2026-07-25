import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Academics from "@/components/Academics";
import Facilities from "@/components/Facilities";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Stats />
        <Academics />
        <Facilities />
      </main>
    </>
  );
}