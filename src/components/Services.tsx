import React from 'react';
import { ArrowRight, LayoutTemplate, QrCode, Wrench } from 'lucide-react';
import { ProcessStep, Service } from '../data/cvData';
import { Card, Reveal, SectionHeading } from './ui/Motion';

const icons: Record<Service['icon'], React.ReactNode> = {
  layout: <LayoutTemplate className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />,
  qr: <QrCode className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />,
  wrench: <Wrench className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />,
};

interface ServicesProps {
  services: Service[];
  processSteps: ProcessStep[];
}

export const Services: React.FC<ServicesProps> = ({ services, processSteps }) => (
  <section id="servicios" className="scroll-mt-24 border-t border-hairline py-16 sm:py-20">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        title="Servicios y proceso"
        description="Desarrollo de software y presencia digital con alcance y costos claros desde el primer día"
      />

      <div className="grid gap-6 md:grid-cols-3 print:grid-cols-1 print:gap-1">
        {services.map((service, i) => (
          <Reveal key={service.id} delay={i * 0.06} className="h-full">
            <Card className="h-full p-6 print:p-0">
              <div className="no-print mb-4">{icons[service.icon]}</div>
              <h3 className="text-base font-medium text-ink-primary print:text-[10px] print:font-semibold">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary print:mt-0.5 print:text-[9px]">
                {service.description}
              </p>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* Tira de Proceso en 4 etapas */}
      <Reveal delay={0.12} className="no-print mt-8">
        <div className="overflow-hidden rounded-2xl border border-hairline bg-surface">
          <div className="border-b border-hairline bg-raised px-6 py-3">
            <p className="text-xs font-medium text-ink-secondary">
              Cómo trabajamos · Cuatro etapas con entregas semanales
            </p>
          </div>
          <div className="grid divide-y divide-hairline md:grid-cols-4 md:divide-x md:divide-y-0">
            {processSteps.map((item) => (
              <div key={item.step} className="p-6">
                <span className="font-mono text-xs tabular-nums text-ink-muted">{item.step}</span>
                <h4 className="mt-2 text-sm font-medium text-ink-primary">{item.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.16} className="no-print mt-8 flex justify-center">
        <a href="#contacto" className="btn-secondary">
          Solicitar cotización
          <ArrowRight className="h-4 w-4 text-ink-secondary" strokeWidth={1.5} />
        </a>
      </Reveal>
    </div>
  </section>
);
