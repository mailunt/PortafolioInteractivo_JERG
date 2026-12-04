import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, Variants } from 'framer-motion';
import { ArrowRight, Download, MapPin, Target } from 'lucide-react';
import { Profile } from '../data/cvData';
import { CountUp } from './ui/Motion';
import { SocialIcon } from './ui/SocialIcon';

interface HeroProps {
  profile: Profile;
  onPrintCV: () => void;
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const RotatingRole: React.FC<{ roles: string[] }> = ({ roles }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % roles.length), 2800);
    return () => window.clearInterval(id);
  }, [roles.length]);

  return (
    <span className="relative block h-9 overflow-hidden sm:h-10">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[index]}
          initial={{ y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -28, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="absolute inset-0 block whitespace-nowrap text-xl font-semibold text-accent sm:text-2xl"
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

export const Hero: React.FC<HeroProps> = ({ profile, onPrintCV }) => {
  return (
    <section id="inicio" className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-36 print:py-1">
      {/* Fondo decorativo */}
      <div aria-hidden="true" className="no-print pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #71717a 1px, transparent 1px), linear-gradient(to bottom, #71717a 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'radial-gradient(ellipse 70% 60% at 50% 30%, black 30%, transparent 75%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 70% 60% at 50% 30%, black 30%, transparent 75%)',
          }}
        />
        <div className="absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/3 rounded-full bg-forest/30 blur-[120px] dark:bg-forest/60" />
        <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-emerald-500/10 blur-[100px]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 print:block">
        {/* Columna izquierda */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="space-y-6 lg:col-span-7 print:space-y-1"
        >
          <motion.div variants={item} className="no-print">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-forest/30 bg-forest/10 px-3.5 py-1.5 font-mono text-xs text-forest dark:border-emerald-400/25 dark:bg-forest/40 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </span>
          </motion.div>

          <motion.div variants={item} className="space-y-2">
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl print:text-2xl">
              {profile.fullName}
            </h1>
            <div className="no-print">
              <RotatingRole roles={profile.roles} />
            </div>
            <p className="print-only hidden text-[11px] font-medium">{profile.printHeadline}</p>
          </motion.div>

          {/* Contacto visible solo en PDF */}
          <div className="print-only-flex hidden flex-wrap gap-x-3 gap-y-0.5 font-mono text-[9.5px]">
            <span>{profile.location}</span>
            <span>·</span>
            <span>{profile.email}</span>
            {profile.socials.map((s) => (
              <span key={s.id}>
                · {s.label}: {s.url.replace(/^https?:\/\/(www\.)?/, '')}
              </span>
            ))}
          </div>

          <motion.p
            variants={item}
            className="max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg print:max-w-none print:text-[10px]"
          >
            {profile.summary}
          </motion.p>

          <motion.div variants={item} className="no-print flex flex-wrap items-center gap-3 pt-1">
            <motion.a
              href="#proyectos"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary"
            >
              Ver Proyectos
              <ArrowRight className="h-4 w-4" />
            </motion.a>
            <motion.button
              type="button"
              onClick={onPrintCV}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-secondary"
            >
              <Download className="h-4 w-4" />
              Descargar CV
            </motion.button>
          </motion.div>

          <motion.div variants={item} className="no-print flex items-center gap-2.5 pt-1">
            {profile.socials.map((social) => (
              <motion.a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                whileHover={{ y: -3, scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-colors duration-300 hover:border-forest hover:text-forest dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
              >
                <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Columna derecha: tarjeta de perfil técnico */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
          className="no-print lg:col-span-5"
        >
          <motion.div
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="overflow-hidden rounded-2xl border border-zinc-200 bg-white/70 shadow-2xl shadow-forest/10 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/60 dark:shadow-forest/20"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100/70 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/50">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">perfil.ts</span>
              <span className="w-10" />
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="space-y-3 font-mono text-[13px]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500">ubicación</p>
                    <p className="text-zinc-800 dark:text-zinc-200">CDMX, México</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Target className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500">enfoque actual</p>
                    <p className="text-zinc-800 dark:text-zinc-200">{profile.focusAreas.join(' • ')}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  stack principal
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.mainStack.map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.8 + i * 0.07 }}
                      className="badge badge-hover"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {profile.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-zinc-200 bg-zinc-50/80 p-3.5 transition-colors duration-300 hover:border-forest/40 dark:border-zinc-800 dark:bg-zinc-950/60 dark:hover:border-emerald-400/40"
                  >
                    <p className="text-2xl font-extrabold text-accent">
                      <CountUp value={metric.value} />
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
