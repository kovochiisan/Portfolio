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
import FeaturedWork from "../components/FeaturedWork";
import { MotionProvider } from "../components/MotionProvider";

export default function Home() {
  return (
    <MotionProvider>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <FeaturedWork />
        <ShortFormReel />
        <Experience />
        <Projects />
        <Gallery />
        <About />
        <Skills />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
