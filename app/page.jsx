import SmoothScroll from "@/components/SmoothScroll";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Scene from "@/components/Scene";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Stack from "@/components/Stack";
import Statement from "@/components/Statement";
import Faq from "@/components/Faq";
import Finale from "@/components/Finale";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Loader />
      <Nav />
      {/* the 3D diorama: one fixed layer behind the hero and the pinned process */}
      <Scene />
      <Hero />
      <Process />
      <main>
        <About />
        <Services />
        <Projects />
        <Stack />
        <Statement />
        <Faq />
        <Finale />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
