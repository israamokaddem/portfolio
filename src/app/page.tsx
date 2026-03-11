import Intro from "@/components/Intro";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
    
      <Intro />    {/* 👤 Photo + citation */}
      <Hero />     {/* 💬 "Bienvenue dans mon univers" */}
      <About />    {/* 🧠 Parcours */}
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
