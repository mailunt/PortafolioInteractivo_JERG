import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { cvData } from './data/cvData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('cv-theme') !== 'light';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('cv-theme', isDark ? 'dark' : 'light');
    } catch {
      // almacenamiento no disponible
    }
  }, [isDark]);

  const handlePrintCV = () => window.print();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <Navbar
          navigation={cvData.navigation}
          profile={cvData.profile}
          isDark={isDark}
          onToggleTheme={() => setIsDark((v) => !v)}
          onPrintCV={handlePrintCV}
        />
        <main>
          <Hero profile={cvData.profile} onPrintCV={handlePrintCV} />
          <About about={cvData.about} />
          <Projects projects={cvData.projects} />
          <Services
            services={cvData.services}
            processSteps={cvData.processSteps}
            whatsappUrl={cvData.profile.whatsappUrl}
          />
          <Skills skillCategories={cvData.skillCategories} />
          <Education education={cvData.education} />
          <Contact profile={cvData.profile} onPrintCV={handlePrintCV} />
        </main>
        <Footer profile={cvData.profile} />
      </div>
    </MotionConfig>
  );
};

export default App;
