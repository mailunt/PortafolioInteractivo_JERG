import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, MessageCircle, Target } from 'lucide-react';
import { Profile } from '../data/cvData';
import { CountUp } from './ui/Motion';
import { SocialLinks } from './ui/SocialIcon';

interface HeroProps {
  profile: Profile;
}

const editorialEase = [0.22, 1, 0.36, 1] as const;

export const Hero: React.FC<HeroProps> = ({ profile }) => {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pb-14 pt-28 sm:pb-24 sm:pt-36 print:py-1"
    >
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
        {/* Columna izquierda — Opción 1: Reveal editorial con cortina y línea */}
        <div className="space-y-6 lg:col-span-7 print:space-y-1">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: editorialEase }}
            className="no-print"
          >
            <span className="inline-flex items-center gap-2.5 rounded-full border border-forest/30 bg-forest/10 px-3.5 py-1.5 font-mono text-xs text-forest dark:border-emerald-400/25 dark:bg-forest/40 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {profile.availability}
            </span>
          </motion.div>

          <div className="space-y-2.5 print:space-y-0.5">
            {/* Cortina de texto para H1 */}
            <div className="overflow-hidden pb-1">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.55, delay: 0.06, ease: editorialEase }}
                className="text-4xl font-extrabold leading-[1.05] tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl print:text-xl"
              >
                {profile.fullName}
              </motion.h1>
            </div>

            {/* Cortina de texto para titular */}
            <div className="no-print overflow-hidden pb-1">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.16, ease: editorialEase }}
                className="text-lg font-semibold text-accent sm:text-2xl"
              >
                {profile.headline}
              </motion.p>
            </div>

            <p className="print-only hidden text-[10.5px] font-semibold">
              {profile.printHeadline}
            </p>
          </div>

          {/* Línea editorial que se dibuja de izquierda a derecha */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.25, ease: editorialEase }}
            className="no-print h-px w-full max-w-md origin-left bg-gradient-to-r from-forest via-emerald-500/50 to-transparent dark:from-emerald-400 dark:via-emerald-500/30 dark:to-transparent"
          />

          {/* Contacto visible solo en PDF (formato ATS plano) */}
          <div className="print-only-flex hidden flex-wrap gap-x-2.5 gap-y-0.5 border-b border-zinc-900 pb-1.5 font-mono text-[9px]">
            <span>{profile.location}</span>
            <span>|</span>
            <span>Tel: {profile.phone}</span>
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
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32, ease: editorialEase }}
            className="no-print max-w-prose text-lg leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-xl"
          >
            {profile.valueProp}
          </motion.p>

          <p className="print-only hidden text-[9.5px] leading-snug pt-0.5">{profile.summary}</p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4, ease: editorialEase }}
            className="no-print flex flex-wrap items-center gap-3 pt-1"
          >
            <motion.a
              href={profile.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary"
            >
              <MessageCircle className="h-4 w-4" />
              Hablemos por WhatsApp
            </motion.a>
            <motion.a
              href="#proyectos"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn-secondary"
            >
              Ver proyectos
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.48, ease: editorialEase }}
            className="no-print pt-1"
          >
            <SocialLinks socials={profile.socials} />
          </motion.div>
        </div>

        {/* Columna derecha: tarjeta de perfil técnico */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.34, ease: editorialEase }}
          className="no-print lg:col-span-5"
        >
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white/70 shadow-2xl shadow-forest/10 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/60 dark:shadow-forest/20">
            <div className="flex items-center justify-between border-b border-zinc-200 bg-zinc-100/70 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950/50">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="font-mono text-xs text-zinc-600 dark:text-zinc-400">perfil.ts</span>
              <span className="w-10" />
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              <div className="space-y-3 font-mono text-[13px]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      ubicación
                    </p>
                    <p className="text-zinc-800 dark:text-zinc-200">{profile.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Target className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      enfoque actual
                    </p>
                    <p className="text-zinc-800 dark:text-zinc-200">
                      {profile.focusAreas.join(' • ')}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  stack principal
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.mainStack.map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.45 + i * 0.04, duration: 0.25 }}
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
                    <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
