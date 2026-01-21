import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Skills from "./components/Skills";
import Footer from "./components/Footer";
import Education from "./components/Education";

export default function App() {
  return (
    <div className="bg-gray-900 text-white pt-20">
      <Navbar />

      <main className="pt-24">
      <Hero />
      <About />
      <Projects />
      <Skills/>
      <Education/>
      <Contact />
      <Footer/>
      </main>
    </div>
  );
}