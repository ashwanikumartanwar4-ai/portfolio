import Intro from "@/components/intro/Intro";
import Hero from "@/components/hero/Hero";
import Projects from "@/components/projects/Projects";
import Process from "@/components/process/Process";
import Skills from "@/components/skills/Skills";
import Services from "@/components/services/Services";
import About from "@/components/about/About";
import Experience from "@/components/experience/Experience";
import CTA from "@/components/cta/CTA";
import Footer from "@/components/footer/Footer";
import { useState, useEffect } from "react";

const Index = () => {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const handleIntroDone = () => setIntroDone(true);
    window.addEventListener("introFinished", handleIntroDone);
    return () => window.removeEventListener("introFinished", handleIntroDone);
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <Intro />
      <Hero introDone={introDone} />
      {introDone && (
        <>
          <Projects />
          <Process />
          <Skills />
          <Services />
          <About />
          <Experience />
          <CTA />
          <Footer />
        </>
      )}
    </main>
  );
};

export default Index;
