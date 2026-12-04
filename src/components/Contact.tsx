import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { Profile } from '../data/cvData';
import { Reveal } from './ui/Motion';
import { SocialIcon } from './ui/SocialIcon';

interface ContactProps {
  profile: Profile;
  onPrintCV: () => void;
}

export const Contact: React.FC<ContactProps> = ({ profile, onPrintCV }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = profile.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contacto" className="no-print scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-forest/30 bg-gradient-to-br from-forest/10 via-white to-white p-8 dark:border-emerald-400/20 dark:from-forest/60 dark:via-zinc-900/70 dark:to-zinc-900/70 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-forest/30 blur-[90px] dark:bg-emerald-500/15"
            />
            <div className="relative max-w-2xl space-y-5">
              <p className="eyebrow">06 · Contacto</p>
              <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
                ¿Construimos algo juntos?
              </h2>
              <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                {profile.availability}. Escríbeme y platiquemos sobre tu proyecto, tu negocio o una
                oportunidad de colaboración.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <motion.a
                  href={`mailto:${profile.email}`}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary"
                >
                  <Mail className="h-4 w-4" />
                  Enviar correo
                </motion.a>
                <motion.button
                  type="button"
                  onClick={handleCopy}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-secondary"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                  <span className="font-mono text-xs sm:text-sm">{profile.email}</span>
                </motion.button>
                <motion.button
                  type="button"
                  onClick={onPrintCV}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-secondary"
                >
                  <Download className="h-4 w-4" />
                  Descargar CV (PDF)
                </motion.button>
              </div>

              <div className="flex items-center gap-2.5 pt-2">
                {profile.socials.map((s) => (
                  <motion.a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    title={s.label}
                    whileHover={{ y: -3, scale: 1.08 }}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-300 bg-white/80 text-zinc-600 transition-colors duration-300 hover:border-forest hover:text-forest dark:border-zinc-700 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
                  >
                    <SocialIcon id={s.id} className="h-[18px] w-[18px]" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-semibold text-white shadow-xl ring-1 ring-emerald-400/30"
          >
            <Check className="h-4 w-4 text-emerald-300" />
            Correo copiado
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
