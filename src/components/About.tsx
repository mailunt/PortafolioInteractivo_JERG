import React from 'react';
import { ArrowUpRight, Building2, GraduationCap, MapPin } from 'lucide-react';
import { About as AboutData } from '../data/cvData';
import { Card, Reveal, SectionHeading } from './ui/Motion';

export const About: React.FC<{ about: AboutData }> = ({ about }) => (
  <section id="sobre-mi" className="scroll-mt-24 border-t border-hairline py-16 sm:py-20">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading title="Sobre mí" />
      <div className="grid gap-6 lg:grid-cols-12 print:block">
        <Reveal className="h-full lg:col-span-7">
          <Card className="h-full p-6 sm:p-8">
            <p className="max-w-prose text-base leading-relaxed text-ink-secondary print:max-w-none print:text-[9.5px]">
              {about.paragraph}
            </p>
          </Card>
        </Reveal>
        <Reveal delay={0.08} className="no-print h-full lg:col-span-5">
          <Card className="h-full p-6 sm:p-8">
            <div className="space-y-5 divide-y divide-hairline">
              <div>
                <div className="flex items-start gap-2.5">
                  <GraduationCap
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                    strokeWidth={1.5}
                  />
                  <div>
                    <p className="text-xs text-ink-muted">Formación actual</p>
                    <p className="mt-1 text-base font-medium text-ink-primary">
                      {about.university}
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-xs text-ink-secondary">
                      <MapPin className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                      {about.campus}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2.5">
                    <Building2
                      className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                      strokeWidth={1.5}
                    />
                    <div>
                      <p className="text-xs text-ink-muted">Estudio propio</p>
                      <p className="mt-1 text-base font-medium text-ink-primary">
                        {about.studioName}
                      </p>
                      <p className="mt-2 text-xs text-ink-secondary">{about.studioRole}</p>
                    </div>
                  </div>
                  <a
                    href={about.studioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Abrir sitio de LM Studio"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
                  >
                    Sitio
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                </div>
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
    </div>
  </section>
);
