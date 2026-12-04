import React from 'react';
import { ArrowRight, LayoutTemplate, MessageCircle, QrCode, Wrench } from 'lucide-react';
import { ProcessStep, Service } from '../data/cvData';
import { GlowCard, Reveal, SectionHeading } from './ui/Motion';

const icons: Record<Service['icon'], React.ReactNode> = {
  layout: <LayoutTemplate className="h-5 w-5" />,
  qr: <QrCode className="h-5 w-5" />,
  wrench: <Wrench className="h-5 w-5" />,
};

interface ServicesProps {
  services: Service[];
  processSteps: ProcessStep[];
  whatsappUrl: string;
}

export const Services: React.FC<ServicesProps> = ({ services, processSteps, whatsappUrl }) => (
  <section
    id="servicios"
    className="scroll-mt-24 border-t border-zinc-200/70 py-16 dark:border-zinc-800/70 sm:py-20"
  >
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="03 · Servicios & Proceso"
        title="Soluciones digitales a la medida"
        description="Desarrollo de software y presencia digital con alcance y costos claros desde el primer día."
      />

      <div className="grid gap-5 md:grid-cols-3 print:grid-cols-3 print:gap-3">
        {services.map((service, i) => (
          <Reveal key={service.id} delay={i * 0.1} className="h-full">
            <GlowCard className="h-full p-6 print:p-0">
              <div className="icon-box mb-4">{icons[service.icon]}</div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 print:text-[10px]">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 print:mt-0.5 print:text-[9px]">
                {service.description}
              </p>
            </GlowCard>
          </Reveal>
        ))}
      </div>

      {/* Tira de Proceso en 4 etapas inspirada en LM Studio */}
      <Reveal delay={0.15} className="no-print mt-8">
        <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white/80 dark:border-zinc-800/80 dark:bg-zinc-900/50">
          <div className="border-b border-zinc-200/80 bg-zinc-100/60 px-6 py-3 dark:border-zinc-800/80 dark:bg-zinc-950/40">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
              Cómo trabajamos · Cuatro etapas con entregas semanales
            </p>
          </div>
          <div className="grid divide-y divide-zinc-200 dark:divide-zinc-800 md:grid-cols-4 md:divide-x md:divide-y-0">
            {processSteps.map((item) => (
              <div
                key={item.step}
                className="p-5 transition-colors duration-300 hover:bg-forest/[0.03] dark:hover:bg-forest/20 sm:p-6"
              >
                <span className="font-mono text-xs font-bold text-accent">{item.step}</span>
                <h4 className="mt-1.5 text-base font-bold text-zinc-900 dark:text-zinc-100">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.2} className="no-print mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          <MessageCircle className="h-4 w-4" />
          Solicitar cotización por WhatsApp
        </a>
        <a href="#contacto" className="btn-secondary">
          Ver medios de contacto
          <ArrowRight className="h-4 w-4" />
        </a>
      </Reveal>
    </div>
  </section>
);
