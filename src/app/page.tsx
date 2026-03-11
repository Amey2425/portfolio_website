import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Education } from "@/sections/Education";
import { Experience } from "@/sections/Experience";
import { Projects } from "@/sections/Projects";
import { Achievements } from "@/sections/Achievements";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground antialiased selection:bg-primary-500/30">
      <nav className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6 flex justify-end pointer-events-none">
        <div className="pointer-events-auto">
          <ThemeToggle />
        </div>
      </nav>

      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Projects />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  );
}
