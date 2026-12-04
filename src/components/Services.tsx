import React from 'react';
import { ArrowRight, LayoutTemplate, QrCode, Wrench } from 'lucide-react';
import { Service } from '../data/cvData';
import { GlowCard, Reveal, SectionHeading } from './ui/Motion';

const icons: Record<Service['icon'], React.ReactNode> = {
  layout: <LayoutTemplate className="h-5 w-5" />,
  qr: <QrCode className="h-5 w-5" />,
  wrench: <Wrench className="h-5 w-5" />,
};

export const Services: React.FC<{ services: Service[] }> = ({ services }) => (
  <section id="servicios" className="scroll-mt-24 py-16 sm:py-20">
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="03 · Freelance"
        title="Servicios y soluciones digitales"
        description="Apoyo a negocios locales y emprendedores con soluciones prácticas y bien ejecutadas."
      />
      <div className="grid gap-5 md:grid-cols-3 print:grid-cols-3 print:gap-3">
        {services.map((service, i) => (
          <Reveal key={service.id} delay={i * 0.1}>
            <GlowCard className="h-full p-6 print:p-0">
              <div className="icon-box mb-4">{icons[service.icon]}</div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 print:text-[10px]">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 print:mt-0.5 print:text-[9.5px]">
                {service.description}
              </p>
            </GlowCard>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.2} className="no-print mt-8 flex justify-center">
        <a href="#contacto" className="btn-primary">
          Cotizar o contactar
          <ArrowRight className="h-4 w-4" />
        </a>
      </Reveal>
    </div>
  </section>
);
