import React from 'react';
import { ArrowUpRight, Building2, GraduationCap, MapPin } from 'lucide-react';
import { About as AboutData } from '../data/cvData';
import { GlowCard, Reveal, SectionHeading } from './ui/Motion';

export const About: React.FC<{ about: AboutData }> = ({ about }) => (
  <section
    id="sobre-mi"
    className="scroll-mt-24 border-t border-zinc-200/70 py-16 dark:border-zinc-800/70 sm:py-20"
  >
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="01 · Perfil" title="Sobre mí" />
      <div className="grid gap-5 lg:grid-cols-12 print:block">
        <Reveal className="lg:col-span-7 h-full">
          <GlowCard className="h-full p-6 sm:p-8">
            <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-lg print:text-[9.5px]">
              {about.paragraph}
            </p>
          </GlowCard>
        </Reveal>
        <Reveal delay={0.1} className="no-print lg:col-span-5 h-full">
          <GlowCard className="h-full p-6 sm:p-8">
            <div className="space-y-5 divide-y divide-zinc-200/80 dark:divide-zinc-800">
              <div>
                <div className="mb-2 flex items-center gap-2.5">
                  <div className="icon-box h-9 w-9">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Formación actual
                    </p>
                    <p className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                      {about.university}
                    </p>
                  </div>
                </div>
                <p className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                  <MapPin className="h-3.5 w-3.5 text-accent" />
                  {about.campus}
                </p>
              </div>

              <div className="pt-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="icon-box h-9 w-9">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                        Estudio propio
                      </p>
                      <p className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                        {about.studioName}
                      </p>
                    </div>
                  </div>
                  <a
                    href={about.studioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir sitio de LM Studio"
                    className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                  >
                    Sitio
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">{about.studioRole}</p>
              </div>
            </div>
          </GlowCard>
        </Reveal>
      </div>
    </div>
  </section>
);
