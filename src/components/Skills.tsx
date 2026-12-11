import React from 'react';
import { Database, Layout, Server, Terminal } from 'lucide-react';
import { SkillCategory } from '../data/cvData';
import { Card, Reveal, SectionHeading } from './ui/Motion';

const icons: Record<SkillCategory['icon'], React.ReactNode> = {
  layout: <Layout className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />,
  server: <Server className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />,
  database: <Database className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />,
  terminal: <Terminal className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />,
};

export const Skills: React.FC<{ skillCategories: SkillCategory[] }> = ({ skillCategories }) => (
  <section id="habilidades" className="scroll-mt-24 border-t border-hairline py-16 sm:py-20">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Habilidades técnicas" />
      <div className="grid gap-6 md:grid-cols-2 print:grid-cols-1 print:gap-0.5">
        {skillCategories.map((cat, i) => (
          <Reveal key={cat.id} delay={(i % 2) * 0.06}>
            <Card className="h-full p-6 print:p-0">
              <div className="no-print mb-3 flex items-center gap-2.5">
                {icons[cat.icon]}
                <h3 className="text-base font-medium text-ink-primary">{cat.title}</h3>
              </div>
              <p className="no-print font-mono text-xs leading-6 text-ink-secondary">
                {cat.skills.join(' · ')}
              </p>
              <p className="print-only hidden text-[9.5px] leading-snug">
                <strong>{cat.title}:</strong> {cat.skills.join(', ')}
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
