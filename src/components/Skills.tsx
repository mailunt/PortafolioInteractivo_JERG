import React from 'react';
import { Database, Layout, Server, Terminal } from 'lucide-react';
import { SkillCategory } from '../data/cvData';
import { GlowCard, Reveal, SectionHeading } from './ui/Motion';

const icons: Record<SkillCategory['icon'], React.ReactNode> = {
  layout: <Layout className="h-5 w-5" />,
  server: <Server className="h-5 w-5" />,
  database: <Database className="h-5 w-5" />,
  terminal: <Terminal className="h-5 w-5" />,
};

export const Skills: React.FC<{ skillCategories: SkillCategory[] }> = ({ skillCategories }) => (
  <section
    id="habilidades"
    className="scroll-mt-24 border-t border-zinc-200/70 py-16 dark:border-zinc-800/70 sm:py-20"
  >
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="04 · Stack" title="Habilidades técnicas" />
      <div className="grid gap-5 md:grid-cols-2 print:grid-cols-1 print:gap-0.5">
        {skillCategories.map((cat, i) => (
          <Reveal key={cat.id} delay={(i % 2) * 0.1}>
            <GlowCard className="h-full p-6 print:p-0">
              <div className="no-print mb-4 flex items-center gap-3">
                <div className="icon-box h-9 w-9">{icons[cat.icon]}</div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                  {cat.title}
                </h3>
              </div>
              <div className="no-print flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span key={skill} className="badge badge-hover cursor-default hover:-translate-y-0.5">
                    {skill}
                  </span>
                ))}
              </div>
              <p className="print-only hidden text-[9.5px] leading-snug">
                <strong>{cat.title}:</strong> {cat.skills.join(', ')}
              </p>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
