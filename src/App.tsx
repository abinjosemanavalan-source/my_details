import { MotionConfig } from 'motion/react';
import { NAV_ITEMS } from './data/profile';
import { useActiveSection } from './hooks/useActiveSection';
import { PointerGlow } from './components/PointerGlow';
import { CircuitTrace } from './components/CircuitTrace';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { RoboticsJourney } from './sections/RoboticsJourney';
import { Experience } from './sections/Experience';
import { Education } from './sections/Education';
import { Certificates } from './sections/Certificates';
import { Contact } from './sections/Contact';
import { Footer } from './sections/Footer';

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07090F] text-[#F5F7FF]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#368BFF] focus:text-[#F5F7FF] focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <div className="engineering-backdrop" aria-hidden="true" />
        <PointerGlow />
        <CircuitTrace activeSection={activeSection} />
        <Navbar activeSection={activeSection} />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <RoboticsJourney />
          <Experience />
          <Education />
          <Certificates />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}