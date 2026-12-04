import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  CornerDownRight,
  Globe,
} from 'lucide-react';
import { Project } from '../data/cvData';
import { GlowCard, Reveal, SectionHeading } from './ui/Motion';
import { SocialIcon } from './ui/SocialIcon';

const ActionLinks: React.FC<{ project: Project; primaryLive?: boolean }> = ({
  project,
  primaryLive = false,
}) => (
  <div className="no-print flex flex-wrap items-center gap-2">
    {project.liveUrl && (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visitar sitio de ${project.title}`}
        className={
          primaryLive
            ? 'inline-flex items-center gap-1.5 rounded-xl bg-forest px-3.5 py-2 font-mono text-xs font-semibold text-white ring-1 ring-inset ring-emerald-400/25 transition-colors duration-300 hover:bg-[#005a24]'
            : 'inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 font-mono text-xs text-zinc-700 transition-colors duration-300 hover:border-forest hover:text-forest dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300'
        }
      >
        <Globe className="h-3.5 w-3.5" />
        Ver sitio
        <ArrowUpRight className="h-3.5 w-3.5" />
      </a>
    )}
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
);

export const Projects: React.FC<{ projects: Project[] }> = ({ projects }) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'lm-studio': true,
  });

  const toggleExpanded = (id: string) =>
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section
      id="proyectos"
      className="scroll-mt-24 border-t border-zinc-200/70 py-16 dark:border-zinc-800/70 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 · Portafolio"
          title="Proyectos y estudio de software"
          description="Desde nuestro estudio LM Studio hasta los sistemas y sitios desplegados para clientes reales."
        />

        <div className="space-y-10 print:space-y-2">
          {projects.map((project) => {
            const hasChildren = Boolean(project.children?.length);
            const isExpanded = expandedIds[project.id] ?? true;

            return (
              <div key={project.id} className="space-y-5 print:space-y-1.5">
                {/* Tarjeta Principal (LM Studio o proyecto independiente) */}
                <Reveal>
                  <GlowCard
                    className={`p-6 sm:p-8 ${
                      hasChildren
                        ? 'border-forest/35 bg-gradient-to-br from-forest/[0.06] via-white to-white dark:border-emerald-500/30 dark:from-forest/35 dark:via-zinc-900/80 dark:to-zinc-900/70'
                        : ''
                    }`}
                  >
                    <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-lg border border-forest/30 bg-forest/10 px-3 py-1 font-mono text-xs font-medium text-forest dark:border-emerald-400/25 dark:bg-forest/50 dark:text-emerald-300">
                        {hasChildren && (
                          <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        )}
                        {project.category}
                      </span>
                      <ActionLinks project={project} primaryLive={hasChildren} />
                    </div>

                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl print:text-[11px]">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-accent sm:text-base print:text-[10px]">
                          {project.subtitle}
                        </p>
                      </div>
                      {project.liveUrl && (
                        <span className="print-only hidden font-mono text-[9px]">
                          {project.liveUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                        </span>
                      )}
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 sm:text-base print:mt-0.5 print:max-w-none print:text-[9.5px]">
                      {project.description}
                    </p>

                    <ul className="no-print mt-5 grid gap-2 sm:grid-cols-3">
                      {project.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200/80 pt-5 dark:border-zinc-800 print:mt-1 print:border-0 print:pt-0">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span key={tech} className="badge badge-hover">
                            {tech}
                          </span>
                        ))}
                      </div>

                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() => toggleExpanded(project.id)}
                          aria-expanded={isExpanded}
                          className="no-print inline-flex items-center gap-2 rounded-xl border border-forest/30 bg-forest/10 px-3.5 py-2 font-mono text-xs font-semibold text-forest transition-colors duration-300 hover:bg-forest/15 dark:border-emerald-400/30 dark:bg-forest/40 dark:text-emerald-300 dark:hover:bg-forest/60"
                        >
                          <span>
                            {isExpanded
                              ? `Ocultar desglose (${project.children!.length})`
                              : `Ver proyectos desarrollados (${project.children!.length})`}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-300 ${
                              isExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>
                  </GlowCard>
                </Reveal>

                {/* Desglose jerárquico de proyectos hijos de LM Studio (Pantalla) */}
                {hasChildren && (
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        key="children-panel"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        className="no-print overflow-hidden"
                      >
                        <div className="ml-2 border-l-2 border-forest/30 pl-4 dark:border-emerald-500/30 sm:ml-6 sm:pl-7">
                          <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
                            <CornerDownRight className="h-4 w-4" />
                            <span>
                              Soluciones entregadas desde {project.title} (01 — 0
                              {project.children!.length})
                            </span>
                          </div>

                          <div className="grid gap-5 md:grid-cols-2">
                            {project.children!.map((child, idx) => {
                              const isFeaturedChild = idx === 0;
                              return (
                                <GlowCard
                                  key={child.id}
                                  className={`p-6 ${isFeaturedChild ? 'md:col-span-2' : ''}`}
                                >
                                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                    <span className="font-mono text-xs font-semibold text-accent">
                                      0{idx + 1} · {child.category}
                                    </span>
                                    <ActionLinks project={child} />
                                  </div>

                                  <h4 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                                    {child.title}
                                  </h4>
                                  <p className="mt-0.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 sm:text-sm">
                                    {child.subtitle}
                                  </p>
                                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                                    {child.description}
                                  </p>

                                  <ul
                                    className={`mt-4 gap-2 ${
                                      isFeaturedChild ? 'grid sm:grid-cols-2' : 'space-y-1.5'
                                    }`}
                                  >
                                    {child.highlights.map((h) => (
                                      <li
                                        key={h}
                                        className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300 sm:text-sm"
                                      >
                                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                                        <span>{h}</span>
                                      </li>
                                    ))}
                                  </ul>

                                  <div className="mt-auto flex flex-wrap gap-1.5 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
                                    {child.stack.map((tech) => (
                                      <span key={tech} className="badge badge-hover">
                                        {tech}
                                      </span>
                                    ))}
                                  </div>
                                </GlowCard>
                              );
                            })}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}

                {/* Resumen compacto de proyectos hijos en modo Impresión / PDF */}
                {hasChildren && (
                  <div className="print-only hidden pl-3 border-l border-zinc-300">
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                      {project.children!.map((child) => (
                        <div key={child.id}>
                          <p className="text-[9.5px] font-bold">
                            {child.title}{' '}
                            <span className="font-normal text-zinc-600">— {child.category}</span>
                          </p>
                          <p className="text-[9px] leading-tight text-zinc-700">
                            {child.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
