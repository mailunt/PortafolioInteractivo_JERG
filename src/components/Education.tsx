import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, GraduationCap } from 'lucide-react';
import { Education as EducationData } from '../data/cvData';
import { GlowCard, Reveal, SectionHeading } from './ui/Motion';

export const Education: React.FC<{ education: EducationData }> = ({ education }) => {
  const { degree, certifications, credlyUrl } = education;

  return (
    <section
      id="educacion"
      className="scroll-mt-24 border-t border-zinc-200/70 py-16 dark:border-zinc-800/70 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="05 · Formación" title="Educación y certificaciones" />
        <div className="grid gap-5 lg:grid-cols-2 print:block print:space-y-1.5">
          <Reveal>
            <GlowCard className="h-full p-6 sm:p-8">
              <div className="icon-box mb-4">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span className="badge no-print mb-3 border-forest/30 bg-forest/10 text-forest dark:border-emerald-400/25 dark:bg-forest/40 dark:text-emerald-300">
                {degree.period} · {degree.status}
              </span>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 print:text-[10.5px]">
                {degree.degree}
              </h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 print:text-[10px]">
                {degree.institution}, {degree.campus}
              </p>
              <p className="print-only mt-0.5 hidden font-mono text-[9.5px]">
                {degree.period} | {degree.status}
              </p>
            </GlowCard>
          </Reveal>

          <Reveal delay={0.1}>
            <GlowCard className="h-full p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-3 print:mb-0.5">
                <div className="icon-box h-9 w-9">
                  <Award className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50 print:text-[10.5px]">
                  Insignias y certificaciones digitales
                </h3>
              </div>
              <ul className="space-y-2.5 print:list-disc print:space-y-0.5 print:pl-4">
                {certifications.map((c) => (
                  <li
                    key={c.id}
                    className="print-flat flex flex-wrap items-baseline justify-between gap-x-3 rounded-xl border border-zinc-200 bg-zinc-50/80 px-4 py-3 transition-colors duration-300 hover:border-forest/40 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-emerald-400/40 print:list-item"
                  >
                    <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 print:text-[9.5px]">
                      {c.title}
                    </span>
                    <span className="hidden print:inline text-[9.5px]"> — </span>
                    <span className="font-mono text-xs text-accent print:font-sans print:text-[9.5px]">
                      {c.issuer}
                    </span>
                  </li>
                ))}
              </ul>
              <motion.a
                href={credlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="btn-secondary no-print mt-5 w-full"
              >
                Ver perfil verificado en Credly
                <ExternalLink className="h-4 w-4" />
              </motion.a>
              <p className="print-only mt-0.5 hidden font-mono text-[9.5px]">
                Credly: {credlyUrl.replace(/^https?:\/\/(www\.)?/, '')}
              </p>
            </GlowCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
