
import About from "@/components/main/About";
import Contact from "@/components/main/Contact";
import Footer from "@/components/main/Footer";
import Hero from "@/components/main/Hero";
import Journey from "@/components/main/Journey";
import Projects from "@/components/main/Projects";
import Skills from "@/components/main/Skills";
export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <Hero />
        <About />
        <Skills />
        <Journey />
        <Projects />
        <Contact />
      
        
      </main>
      <Footer />
    </div>
  );
}
