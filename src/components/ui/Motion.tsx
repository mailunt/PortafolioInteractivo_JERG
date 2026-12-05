import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/** Aparición suave (fade-up) una sola vez al entrar al viewport. */
export const Reveal: React.FC<RevealProps> = ({ children, delay = 0, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.45, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
}

/** Tarjeta con elevación sutil y brillo que sigue al cursor. */
export const GlowCard: React.FC<GlowCardProps> = ({ children, className = '' }) => {
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      onMouseMove={handleMove}
      className={`card group relative overflow-hidden break-avoid ${className}`}
    >
      <div
        aria-hidden="true"
        className="glow-layer no-print pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative flex h-full flex-col">{children}</div>
    </motion.div>
  );
};

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
}) => (
  <Reveal className="mb-10 max-w-2xl print:mb-1.5">
    <p className="eyebrow no-print mb-3">{eyebrow}</p>
    <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl print:border-b print:border-zinc-900 print:pb-0.5 print:text-[10.5px] print:uppercase print:tracking-widest">
      {title}
    </h2>
    {description && (
      <p className="no-print mt-3 max-w-prose text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
        {description}
      </p>
    )}
  </Reveal>
);

export const CountUp: React.FC<{ value: number }> = ({ value }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const shouldReduce = useReducedMotion();
  const [current, setCurrent] = useState(shouldReduce ? value : 0);

  useEffect(() => {
    if (shouldReduce) {
      setCurrent(value);
      return;
    }
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.1,
      ease: 'easeOut',
      onUpdate: (v) => setCurrent(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, shouldReduce]);

  return <span ref={ref}>{current}</span>;
};
