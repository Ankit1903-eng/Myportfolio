// src/App.jsx
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";   // ⬅️ add this
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      {/* NOTE: agar Hero.jsx ke andar Navbar already render hota hai,
          to yahan <Navbar /> hata do warna double ho jayega */}
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />   {/* ⬅️ put it between Skills and Projects */}
        <Projects />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

