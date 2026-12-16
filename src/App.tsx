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
import { PrintableCV } from './components/PrintableCV';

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
      <div className="no-print relative min-h-screen overflow-x-clip">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Saltar al contenido
        </a>
        <Navbar
          navigation={cvData.navigation}
          profile={cvData.profile}
          isDark={isDark}
          onToggleTheme={() => setIsDark((v) => !v)}
          onPrintCV={handlePrintCV}
        />
        <main id="contenido">
          <Hero profile={cvData.profile} />
          <Projects
            featured={cvData.featuredProject}
            projects={cvData.projects}
            filters={cvData.projectFilters}
          />
          <Services
            services={cvData.services}
            processSteps={cvData.processSteps}
          />
          <About about={cvData.about} />
          <Skills skillCategories={cvData.skillCategories} />
          <Education education={cvData.education} />
          <Contact profile={cvData.profile} />
        </main>
        <Footer profile={cvData.profile} />
      </div>
      <PrintableCV data={cvData} />
    </MotionConfig>
  );
};

export default App;
