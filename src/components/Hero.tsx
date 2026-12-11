import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { Profile } from '../data/cvData';
import { UNSLOP_EASE } from './ui/Motion';

interface HeroProps {
  profile: Profile;
}

export const Hero: React.FC<HeroProps> = ({ profile }) => {
  const metricMap = Object.fromEntries(profile.metrics.map((m) => [m.label, m.value]));

  return (
    <section id="inicio" className="pb-16 pt-24 sm:pb-24 sm:pt-32 print:py-1">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 print:block">
        {/* Columna izquierda — Reveal editorial con cortina y línea */}
        <div className="min-w-0 space-y-6 lg:col-span-6 print:space-y-1">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: UNSLOP_EASE }}
            className="no-print inline-flex items-center gap-2 text-sm text-ink-secondary"
          >
            <span className="status-dot" />
            <span>{profile.availability}</span>
          </motion.p>

          <div className="space-y-3 print:space-y-0.5">
            <div className="overflow-hidden pb-1">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.05, ease: UNSLOP_EASE }}
                className="text-4xl font-semibold leading-[1.06] tracking-[-0.025em] text-ink-primary sm:text-[56px] print:text-xl"
              >
                {profile.fullName}
              </motion.h1>
            </div>

            <div className="no-print overflow-hidden pb-1">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.4, delay: 0.12, ease: UNSLOP_EASE }}
                className="text-lg font-normal leading-snug text-ink-secondary sm:text-xl"
              >
                {profile.headline}
              </motion.p>
            </div>

            <p className="print-only hidden text-[10.5px] font-semibold">
              {profile.printHeadline}
            </p>
          </div>

          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.45, delay: 0.2, ease: UNSLOP_EASE }}
            className="no-print h-px w-full max-w-sm origin-left bg-hairline-strong"
          />

          {/* Contacto visible solo en PDF (formato ATS plano) */}
          <div className="print-only-flex hidden flex-wrap gap-x-2.5 gap-y-0.5 border-b border-zinc-900 pb-1.5 font-mono text-[9px]">
            <span>{profile.location}</span>
            <span>|</span>
            <span>{profile.email}</span>
            <span>|</span>
            <span>{profile.studioUrl.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}</span>
            {profile.socials.map((s) => (
              <span key={s.id}>
                | {s.label}: {s.url.replace(/^https?:\/\/(www\.)?/, '')}
              </span>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.26, ease: UNSLOP_EASE }}
            className="no-print max-w-prose text-base font-normal leading-relaxed text-ink-secondary sm:text-lg"
          >
            {profile.valueProp}
          </motion.p>

          <p className="print-only hidden pt-0.5 text-[9.5px] leading-snug">{profile.summary}</p>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.32, ease: UNSLOP_EASE }}
            className="no-print flex flex-wrap items-center gap-3 pt-1"
          >
            <a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              Hablemos por WhatsApp
            </a>
            <a href="#proyectos" className="btn-secondary">
              Ver proyectos
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </motion.div>
        </div>

        {/* Columna derecha — Momento 1: Objeto literal real de TypeScript */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.25, ease: UNSLOP_EASE }}
          className="no-print min-w-0 lg:col-span-6"
        >
          <div className="overflow-hidden rounded-2xl border border-hairline bg-surface shadow-[0_1px_2px_rgba(0,0,0,0.05)] dark:shadow-none">
            <div className="flex items-center justify-between border-b border-hairline bg-raised px-4 py-2 font-mono text-xs text-ink-muted">
              <span>perfil.ts</span>
              <span>TypeScript</span>
            </div>

            <div className="overflow-x-auto p-4 font-mono text-xs leading-6 sm:p-6 sm:text-[13px]">
              <pre className="m-0">
                <code>
                  <CodeLine n={1}>
                    <span className="text-ink-muted">export const </span>
                    <span className="text-ink-primary">perfil</span>
                    <span className="text-ink-muted"> = {'{'}</span>
                  </CodeLine>
                  <CodeLine n={2}>
                    <span className="text-ink-secondary">  ubicacion</span>
                    <span className="text-ink-muted">: </span>
                    <span className="text-ink-primary">{`'${profile.location}'`}</span>
                    <span className="text-ink-muted">,</span>
                  </CodeLine>
                  <CodeLine n={3}>
                    <span className="text-ink-secondary">  estudio</span>
                    <span className="text-ink-muted">: </span>
                    <span className="text-accent-ink">{`'${profile.studioName}'`}</span>
                    <span className="text-ink-muted">,</span>
                  </CodeLine>
                  <CodeLine n={4}>
                    <span className="text-ink-secondary">  enfoque</span>
                    <span className="text-ink-muted">: [</span>
                    {profile.focusAreas.map((area, idx) => (
                      <React.Fragment key={area}>
                        <span className="text-ink-primary">{`'${area}'`}</span>
                        {idx < profile.focusAreas.length - 1 && (
                          <span className="text-ink-muted">, </span>
                        )}
                      </React.Fragment>
                    ))}
                    <span className="text-ink-muted">],</span>
                  </CodeLine>
                  <CodeLine n={5}>
                    <span className="text-ink-secondary">  stack</span>
                    <span className="text-ink-muted">: [</span>
                    {profile.mainStack.slice(0, 3).map((tech, idx, arr) => (
                      <React.Fragment key={tech}>
                        <span className="text-ink-primary">{`'${tech}'`}</span>
                        {idx < arr.length - 1 && <span className="text-ink-muted">, </span>}
                      </React.Fragment>
                    ))}
                    <span className="text-ink-muted">,</span>
                  </CodeLine>
                  <CodeLine n={6}>
                    <span className="text-ink-muted">    </span>
                    {profile.mainStack.slice(3).map((tech, idx, arr) => (
                      <React.Fragment key={tech}>
                        <span className="text-ink-primary">{`'${tech}'`}</span>
                        {idx < arr.length - 1 && <span className="text-ink-muted">, </span>}
                      </React.Fragment>
                    ))}
                    <span className="text-ink-muted">],</span>
                  </CodeLine>
                  <CodeLine n={7}>
                    <span className="text-ink-secondary">  sitiosClientes</span>
                    <span className="text-ink-muted">: </span>
                    <span className="tabular-nums text-accent-ink">
                      {metricMap['Sitios para clientes'] ?? 4}
                    </span>
                    <span className="text-ink-muted">,</span>
                  </CodeLine>
                  <CodeLine n={8}>
                    <span className="text-ink-secondary">  proyectosPublicados</span>
                    <span className="text-ink-muted">: </span>
                    <span className="tabular-nums text-accent-ink">
                      {metricMap['Proyectos publicados'] ?? 7}
                    </span>
                    <span className="text-ink-muted">,</span>
                  </CodeLine>
                  <CodeLine n={9}>
                    <span className="text-ink-secondary">  certificaciones</span>
                    <span className="text-ink-muted">: </span>
                    <span className="tabular-nums text-accent-ink">
                      {metricMap['Certificaciones'] ?? 3}
                    </span>
                    <span className="text-ink-muted">,</span>
                  </CodeLine>
                  <CodeLine n={10}>
                    <span className="text-ink-secondary">  pruebasUnitarias</span>
                    <span className="text-ink-muted">: </span>
                    <span className="tabular-nums text-accent-ink">
                      {metricMap['Pruebas unitarias'] ?? 32}
                    </span>
                    <span className="text-ink-muted">,</span>
                  </CodeLine>
                  <CodeLine n={11}>
                    <span className="text-ink-muted">{'} as const;'}</span>
                  </CodeLine>
                </code>
              </pre>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const CodeLine: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => (
  <span className="flex gap-4">
    <span className="w-6 shrink-0 select-none text-right tabular-nums text-ink-muted/50">
      {n}
    </span>
    <span className="whitespace-pre">{children}</span>
  </span>
);
