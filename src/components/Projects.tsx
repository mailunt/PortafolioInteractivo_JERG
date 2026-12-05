import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Globe } from 'lucide-react';
import { Project } from '../data/cvData';
import { GlowCard, Reveal, SectionHeading } from './ui/Motion';
import { FeaturedVisual, ProjectVisual } from './ui/ProjectVisual';
import { SocialIcon } from './ui/SocialIcon';

interface ProjectsProps {
  featured: Project;
  projects: Project[];
  filters: string[];
}

const ALL_FILTER = 'Todos';

export const Projects: React.FC<ProjectsProps> = ({ featured, projects, filters }) => {
  const [activeFilter, setActiveFilter] = useState<string>(ALL_FILTER);

  const filterChips = useMemo(() => {
    const items = filters
      .map((tech) => ({
        tech,
        count: projects.filter((p) => p.stack.includes(tech)).length,
      }))
      .filter((item) => item.count > 0);

    return [{ tech: ALL_FILTER, count: projects.length }, ...items];
  }, [filters, projects]);

  const visible = useMemo(
    () =>
      activeFilter === ALL_FILTER
        ? projects
        : projects.filter((p) => p.stack.includes(activeFilter)),
    [activeFilter, projects],
  );

  return (
    <section
      id="proyectos"
      className="scroll-mt-24 border-t border-zinc-200/70 py-16 dark:border-zinc-800/70 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 · Portafolio"
          title="Proyectos"
          description="Mi estudio LM Studio y los sitios y sistemas que hemos puesto en producción."
        />

        {/* Tarjeta destacada: LM Studio */}
        <Reveal className="mb-12 print:mb-2">
          <GlowCard className="border-forest/35 bg-gradient-to-br from-forest/[0.06] via-white to-white p-6 dark:border-emerald-500/30 dark:from-forest/35 dark:via-zinc-900/80 dark:to-zinc-900/70 sm:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-2 print:block">
              <div className="flex flex-col space-y-4 print:space-y-1">
                <div className="no-print flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-lg border border-forest/30 bg-forest/10 px-3 py-1 font-mono text-xs font-medium text-forest dark:border-emerald-400/25 dark:bg-forest/50 dark:text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {featured.category}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl print:text-[11px]">
                    {featured.title}
                  </h3>
                  {featured.subtitle && (
                    <p className="mt-1 text-sm font-semibold text-accent sm:text-base print:text-[10px]">
                      {featured.subtitle}
                    </p>
                  )}
                </div>

                <p className="max-w-prose text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base print:max-w-none print:text-[9.5px]">
                  {featured.description}
                </p>

                {featured.highlights && (
                  <ul className="no-print space-y-2">
                    {featured.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="no-print flex flex-wrap gap-1.5 pt-1">
                  {featured.stack.map((tech) => (
                    <span key={tech} className="badge badge-hover">
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="print-only hidden text-[9.5px]">
                  <strong>Tecnologías:</strong> {featured.stack.join(', ')}
                </p>

                {featured.liveUrl && (
                  <div className="no-print pt-2">
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      <Globe className="h-4 w-4" />
                      Visitar lmstudiocode.com
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>

              <FeaturedVisual />
            </div>
          </GlowCard>
        </Reveal>

        {/* Barra de filtros */}
        <div className="no-print mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Proyectos entregados
          </h3>

          <div
            role="group"
            aria-label="Filtrar proyectos por tecnología"
            className="flex flex-wrap items-center gap-2"
          >
            {filterChips.map(({ tech, count }) => {
              const isActive = activeFilter === tech;
              return (
                <button
                  key={tech}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(tech)}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 font-mono text-xs transition-colors duration-200 ${
                    isActive
                      ? 'border-forest/30 bg-forest/10 font-semibold text-forest dark:border-emerald-400/40 dark:bg-forest/50 dark:text-emerald-300'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:border-forest/40 hover:text-forest dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-emerald-400/40 dark:hover:text-emerald-300'
                  }`}
                >
                  <span>{tech}</span>
                  <span className="opacity-70">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} proyectos visibles
        </p>

        {/* Grilla filtrable (Pantalla) */}
        <div className="no-print grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="h-full"
              >
                <GlowCard className="flex h-full flex-col p-4 sm:p-5">
                  <ProjectVisual id={project.id} />

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-accent">{project.category}</span>
                    {project.viaStudio && (
                      <span className="badge text-[11px]">vía LM Studio</span>
                    )}
                  </div>

                  <h3 className="mt-2 text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {project.title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.description}
                  </p>

                  {project.impact && (
                    <p className="mt-3 flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>{project.impact}</span>
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="badge badge-hover">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-4">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver sitio de ${project.title}`}
                        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-zinc-300 px-3.5 font-mono text-xs font-medium text-zinc-800 transition-colors duration-200 hover:border-forest hover:text-forest dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        Ver sitio
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Ver ${project.title} en GitHub`}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-zinc-300 px-3.5 font-mono text-xs font-medium text-zinc-800 transition-colors duration-200 hover:border-forest hover:text-forest dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
                        >
                          <SocialIcon id="github" className="h-3.5 w-3.5" />
                          GitHub
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )
                    )}
                  </div>
                </GlowCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Lista completa para impresión / PDF formato ATS (1 columna, texto plano) */}
        <ul className="print-only hidden list-disc space-y-0.5 pl-4">
          {projects.map((project) => (
            <li key={project.id} className="text-[9.5px] leading-snug">
              <strong>{project.title}</strong> ({project.category}) — {project.description}{' '}
              {project.impact && <span>{project.impact} </span>}
              <span>Stack: {project.stack.join(', ')}.</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
