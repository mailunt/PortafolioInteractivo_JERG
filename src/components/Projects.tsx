import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Project } from '../data/cvData';
import { GlowCard, Reveal, SectionHeading } from './ui/Motion';
import { SocialIcon } from './ui/SocialIcon';

export const Projects: React.FC<{ projects: Project[] }> = ({ projects }) => (
  <section id="proyectos" className="scroll-mt-24 py-16 sm:py-20">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="02 · Portafolio"
        title="Proyectos destacados"
        description="Trabajo propio donde combino arquitectura, calidad de código y diseño de experiencia."
      />
      <div className="grid gap-6 md:grid-cols-2 print:block print:space-y-2">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.12} className="h-full">
            <GlowCard className="flex h-full flex-col p-6 sm:p-8">
              <div className="no-print mb-5 flex items-center justify-between gap-3">
                <span className="badge border-forest/30 bg-forest/10 text-forest dark:border-emerald-400/25 dark:bg-forest/40 dark:text-emerald-300">
                  {project.category}
                </span>
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Ver ${project.title} en GitHub`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 font-mono text-xs text-zinc-700 transition-colors duration-300 hover:border-forest hover:text-forest dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
                  >
                    <SocialIcon id="github" className="h-3.5 w-3.5" />
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <h3 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 print:text-[11px]">
                {project.title}
              </h3>
              <p className="mt-1 text-sm font-semibold text-accent print:text-[10px]">
                {project.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base print:mt-0.5 print:text-[10px]">
                {project.description}
              </p>

              <ul className="no-print mt-5 space-y-2">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-1.5 border-t border-zinc-200 pt-5 dark:border-zinc-800 print:mt-1 print:border-0 print:pt-0">
                {project.stack.map((tech) => (
                  <span key={tech} className="badge badge-hover">
                    {tech}
                  </span>
                ))}
              </div>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);
