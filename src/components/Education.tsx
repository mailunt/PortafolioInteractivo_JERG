import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { Education as EducationData } from '../data/cvData';
import { Card, Reveal, SectionHeading } from './ui/Motion';

export const Education: React.FC<{ education: EducationData }> = ({ education }) => {
  const { degree, certifications, credlyUrl } = education;

  return (
    <section id="educacion" className="scroll-mt-24 border-t border-hairline py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Educación y certificaciones" />
        <div className="grid gap-6 lg:grid-cols-2 print:block print:space-y-1.5">
          <Reveal>
            <Card className="h-full p-6 sm:p-8">
              <p className="no-print font-mono text-xs tabular-nums text-ink-muted">
                {degree.period} · {degree.status}
              </p>
              <h3 className="mt-2 text-lg font-medium text-ink-primary print:mt-0 print:text-[10.5px] print:font-semibold">
                {degree.degree}
              </h3>
              <p className="mt-1 text-sm text-ink-secondary print:text-[10px]">
                {degree.institution}, {degree.campus}
              </p>
              <p className="print-only mt-0.5 hidden font-mono text-[9.5px]">
                {degree.period} | {degree.status}
              </p>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card className="h-full p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-2.5 print:mb-0.5">
                <Award className="no-print h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <h3 className="text-base font-medium text-ink-primary print:text-[10.5px] print:font-semibold">
                  Insignias y certificaciones digitales
                </h3>
              </div>
              <ul className="space-y-2 print:list-disc print:space-y-0.5 print:pl-4">
                {certifications.map((c) => (
                  <li
                    key={c.id}
                    className="print-flat flex flex-wrap items-baseline justify-between gap-2 rounded-lg border border-hairline bg-raised px-4 py-3 print:list-item"
                  >
                    {c.url ? (
                      <a
                        href={c.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-primary transition-colors duration-150 hover:text-accent-ink print:text-[9.5px]"
                      >
                        <span>{c.title}</span>
                        <ExternalLink className="no-print h-3.5 w-3.5 text-ink-muted" strokeWidth={1.5} />
                      </a>
                    ) : (
                      <span className="text-sm font-medium text-ink-primary print:text-[9.5px]">
                        {c.title}
                      </span>
                    )}
                    <span className="hidden text-[9.5px] print:inline"> — </span>
                    <span className="font-mono text-xs text-ink-muted print:font-sans print:text-[9.5px]">
                      {c.issuer}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={credlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary no-print mt-4 w-full"
              >
                Ver perfil verificado en Credly
                <ExternalLink className="h-4 w-4 text-ink-secondary" strokeWidth={1.5} />
              </a>
              <p className="print-only mt-0.5 hidden font-mono text-[9.5px]">
                Credly: {credlyUrl.replace(/^https?:\/\/(www\.)?/, '')}
              </p>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
