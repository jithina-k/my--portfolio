import { useEffect, useRef } from "react";

import Navbar from "./layout/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import TechStack from "./sections/TechStack";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Contact from "./sections/Contact";

function App() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;

    const handleMouseMove = (e) => {
      const rect = page.getBoundingClientRect();

      page.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      page.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };

    page.addEventListener("mousemove", handleMouseMove);

    return () => {
      page.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div className="page-grid" ref={pageRef}>
      <Navbar />
      <Hero />
      <TechStack />
      <About />
            <TechStack />

      <Skills />

      <Projects />
      <Education />

            <TechStack />

      <Contact />
 
    </div>
  );
}

export default App;