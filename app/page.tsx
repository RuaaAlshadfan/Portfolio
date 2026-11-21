import Providers from "@/components/Providers";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VelocityMarquee from "@/components/VelocityMarquee";
import About from "@/components/About";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <Providers>
      <Preloader />
      <Cursor />
      <Navbar />
      <main className="relative">
        <Hero />
        <VelocityMarquee />
        <About />
        <Work />
        <Experience />
        <Services />
        <Education />
        <Contact />
      </main>
    </Providers>
  );
}
