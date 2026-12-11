import React from 'react';
import { motion } from 'framer-motion';

export const UNSLOP_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/** Aparición suave (fade-up) una sola vez al entrar al viewport. */
export const Reveal: React.FC<RevealProps> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 8 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.3, delay, ease: UNSLOP_EASE }}
  >
    {children}
  </motion.div>
);

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

/** Superficie limpia con borde hairline, sin glow ni levantamiento al hover. */
export const Card: React.FC<CardProps> = ({ children, className = '' }) => (
  <div className={`card break-avoid flex flex-col ${className}`}>{children}</div>
);

interface SectionHeadingProps {
  title: string;
  description?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({ title, description }) => (
  <Reveal className="mb-8 max-w-2xl print:mb-1.5">
    <h2 className="text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-ink-primary sm:text-[32px] print:border-b print:border-zinc-900 print:pb-0.5 print:text-[10.5px] print:font-semibold print:uppercase print:tracking-widest">
      {title}
    </h2>
    {description && (
      <p className="no-print mt-2 max-w-prose text-sm font-normal leading-relaxed text-ink-secondary sm:text-base">
        {description}
      </p>
    )}
  </Reveal>
);
