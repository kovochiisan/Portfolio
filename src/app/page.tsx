import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Gallery from "../components/Gallery";
import ShortFormReel from "../components/ShortFormReels";
import Resume from "../components/Resume";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Gallery />
        <ShortFormReel />
        <Resume />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
