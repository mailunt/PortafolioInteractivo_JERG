import React from 'react';
import { GraduationCap, MapPin } from 'lucide-react';
import { About as AboutData } from '../data/cvData';
import { GlowCard, Reveal, SectionHeading } from './ui/Motion';

export const About: React.FC<{ about: AboutData }> = ({ about }) => (
  <section id="sobre-mi" className="scroll-mt-24 py-16 sm:py-20">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="01 · Perfil" title="Sobre mí" />
      <div className="grid gap-5 lg:grid-cols-12 print:block">
        <Reveal className="lg:col-span-8">
          <GlowCard className="h-full p-6 sm:p-8">
            <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-lg print:text-[10px]">
              {about.paragraph}
            </p>
          </GlowCard>
        </Reveal>
        <Reveal delay={0.1} className="no-print lg:col-span-4">
          <GlowCard className="h-full p-6 sm:p-8">
            <div className="icon-box mb-4">
              <GraduationCap className="h-5 w-5" />
            </div>
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">Formación actual</p>
            <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-50">{about.university}</p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400">
              <MapPin className="h-4 w-4 text-accent" />
              {about.campus}
            </p>
          </GlowCard>
        </Reveal>
      </div>
    </div>
  </section>
);
