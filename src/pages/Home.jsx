import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import Services from '../components/sections/Services';
import Skills from '../components/sections/Skills';
import About from '../components/sections/About';
import Education from '../components/sections/Education';
import Experience from '../components/sections/Experience';
import Certifications from '../components/sections/Certifications';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Desktop 2-Column Band 1: Skills | Work Experience */}
      <div className="bg-gray-50 dark:bg-gray-900/60 py-8 sm:py-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          <Skills />
          <Experience />
        </div>
      </div>

      {/* Desktop 2-Column Band 2: Education | Certifications & Credentials */}
      <div className="bg-white dark:bg-gray-950 py-8 sm:py-10 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          <Education />
          <Certifications />
        </div>
      </div>

      <Projects />
      <Services />
      <About />
      <Contact />
    </main>
  );
}
