import { useEffect } from "react";
import Navigation from "@/react-app/components/Navigation";
import Hero from "@/react-app/components/Hero";
import About from "@/react-app/components/About";
import Skills from "@/react-app/components/Skills";
import Projects from "@/react-app/components/Projects";
import Achievements from "@/react-app/components/Achievements";
import Experience from "@/react-app/components/Experience";
import Contact from "@/react-app/components/Contact";

export default function Home() {
  useEffect(() => {
    // Force dark mode for this portfolio
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        
        <About />
        
        <Skills />
        
        <Projects />
        
        <Achievements />
        
        <Experience />
        
        <Contact />
      </main>
    </div>
  );
}
