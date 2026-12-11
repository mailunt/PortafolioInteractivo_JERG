import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Globe } from 'lucide-react';
import { Project } from '../data/cvData';
import { Card, Reveal, SectionHeading, UNSLOP_EASE } from './ui/Motion';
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
    <section id="proyectos" className="scroll-mt-24 border-t border-hairline py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Proyectos"
          description="Mi estudio LM Studio y los sitios y sistemas que hemos puesto en producción"
        />

        {/* Tarjeta destacada: LM Studio */}
        <Reveal className="mb-12 print:mb-2">
          <Card className="p-6 sm:p-8">
            <div className="grid items-center gap-8 lg:grid-cols-2 print:block">
              <div className="flex flex-col space-y-4 print:space-y-1">
                <span className="no-print font-mono text-xs text-ink-muted">
                  {featured.category}
                </span>

                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.015em] text-ink-primary print:text-[11px] print:font-semibold">
                    {featured.title}
                  </h3>
                  {featured.subtitle && (
                    <p className="mt-1 text-sm font-normal text-ink-secondary print:text-[10px]">
                      {featured.subtitle}
                    </p>
                  )}
                </div>

                <p className="max-w-prose text-sm leading-relaxed text-ink-secondary sm:text-base print:max-w-none print:text-[9.5px]">
                  {featured.description}
                </p>

                {featured.highlights && (
                  <ul className="no-print space-y-2">
                    {featured.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-ink-secondary"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                          strokeWidth={1.5}
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <p className="no-print pt-1 font-mono text-xs text-ink-muted">
                  {featured.stack.join(' · ')}
                </p>
                <p className="print-only hidden text-[9.5px]">
                  <strong>Tecnologías:</strong> {featured.stack.join(', ')}
                </p>

                {featured.liveUrl && (
                  <div className="no-print pt-2">
                    <a
                      href={featured.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      <Globe className="h-4 w-4 text-ink-secondary" strokeWidth={1.5} />
                      Visitar lmstudiocode.com
                      <ArrowUpRight className="h-4 w-4 text-ink-secondary" strokeWidth={1.5} />
                    </a>
                  </div>
                )}
              </div>

              <FeaturedVisual />
            </div>
          </Card>
        </Reveal>

        {/* Barra de filtros */}
        <div className="no-print mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-base font-medium text-ink-primary">Proyectos entregados</h3>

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
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border px-4 font-mono text-xs transition-colors duration-150 ${
                    isActive
                      ? 'border-hairline-strong bg-accent/15 font-medium text-accent-ink dark:bg-accent/20'
                      : 'border-hairline bg-surface text-ink-secondary hover:border-hairline-strong hover:text-ink-primary'
                  }`}
                >
                  <span>{tech}</span>
                  <span className="tabular-nums text-ink-muted">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} proyectos visibles
        </p>

        {/* Grilla filtrable (Pantalla) */}
        <div className="no-print grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2, ease: UNSLOP_EASE }}
                className="h-full"
              >
                <Card className="h-full p-5">
                  <ProjectVisual id={project.id} />

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                    <span>{project.category}</span>
                    {project.viaStudio && <span className="font-mono">LM Studio</span>}
                  </div>

                  <h3 className="mt-2 text-base font-medium text-ink-primary">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {project.description}
                  </p>

                  {project.impact && (
                    <p className="mt-3 flex items-start gap-2 text-sm text-ink-secondary">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                        strokeWidth={1.5}
                      />
                      <span>{project.impact}</span>
                    </p>
                  )}

                  <p className="mt-4 font-mono text-xs text-ink-muted">
                    {project.stack.slice(0, 4).join(' · ')}
                  </p>

                  <div className="mt-auto pt-4">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ver sitio de ${project.title}`}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-hairline bg-raised px-4 font-mono text-xs font-medium text-ink-primary transition-colors duration-150 hover:border-hairline-strong active:scale-[0.98]"
                      >
                        <Globe className="h-4 w-4 text-ink-secondary" strokeWidth={1.5} />
                        Ver sitio
                        <ArrowUpRight className="h-4 w-4 text-ink-secondary" strokeWidth={1.5} />
                      </a>
                    ) : (
                      project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Ver ${project.title} en GitHub`}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-hairline bg-raised px-4 font-mono text-xs font-medium text-ink-primary transition-colors duration-150 hover:border-hairline-strong active:scale-[0.98]"
                        >
                          <SocialIcon id="github" className="h-4 w-4 text-ink-secondary" />
                          GitHub
                          <ArrowUpRight
                            className="h-4 w-4 text-ink-secondary"
                            strokeWidth={1.5}
                          />
                        </a>
                      )
                    )}
                  </div>
                </Card>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Lista completa para impresión / PDF formato ATS (1 columna, texto plano) */}
        <ul className="print-only hidden list-disc space-y-0.5 pl-4">
          {projects.map((project) => (
            <li key={project.id} className="text-[9.5px] leading-snug">
              <strong>{project.title}</strong> ({project.category}) — {project.description}.{' '}
              {project.impact && <span>{project.impact}. </span>}
              <span>Stack: {project.stack.join(', ')}.</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
