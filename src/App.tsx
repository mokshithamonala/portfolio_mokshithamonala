import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { ScrollProgressRail } from './components/ScrollProgressRail';
import { CommandPalette } from './components/CommandPalette';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Experience } from './sections/Experience';
import { Projects } from './sections/Projects';
import { Ecosystem } from './sections/Ecosystem';
import { Journey } from './sections/Journey';
import { Skills } from './sections/Skills';
import { AchievementsCertifications } from './sections/AchievementsCertifications';
import { Education } from './sections/Education';
import { Contact } from './sections/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';

export function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen relative">
        <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

        {/* Right-edge scroll-progress line with traveling dot & ↑ top button */}
        <ScrollProgressRail />

        <main className="pr-10 sm:pr-12 lg:pr-0">
          <Hero onOpenCommandPalette={() => setIsPaletteOpen(true)} />
          <About />
          <Experience />
          <Projects />
          <Ecosystem />
          <Journey />
          <Skills />
          <AchievementsCertifications />
          <Education />
          <Contact />
        </main>

        <Footer />

        <ResumeModal
          isOpen={isResumeModalOpen}
          onClose={() => setIsResumeModalOpen(false)}
        />

        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          onOpenResume={() => setIsResumeModalOpen(true)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
