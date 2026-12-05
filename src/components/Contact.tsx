import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { Profile } from '../data/cvData';
import { Reveal } from './ui/Motion';
import { SocialLinks } from './ui/SocialIcon';

interface ContactProps {
  profile: Profile;
}

export const Contact: React.FC<ContactProps> = ({ profile }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = profile.email;
      document.body.appendChild(ta);
      ta.select();
      ok = document.execCommand('copy');
      document.body.removeChild(ta);
    }
    if (!ok) return;
    window.clearTimeout(timer.current);
    setCopied(true);
    timer.current = window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="contacto"
      className="no-print scroll-mt-24 border-t border-zinc-200/70 py-16 dark:border-zinc-800/70 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-forest/30 bg-gradient-to-br from-forest/10 via-white to-white p-8 dark:border-emerald-400/20 dark:from-forest/60 dark:via-zinc-900/70 dark:to-zinc-900/70 sm:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-forest/30 blur-[90px] dark:bg-emerald-500/15"
            />
            <div className="relative max-w-2xl space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <p className="eyebrow">06 · Contacto</p>
                <span className="inline-flex items-center gap-2 rounded-full border border-forest/25 bg-forest/10 px-3 py-1 font-mono text-[11px] text-forest dark:border-emerald-400/25 dark:bg-forest/50 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {profile.responseSla}
                </span>
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
                Hablemos de tu proyecto.
              </h2>
              <p className="max-w-prose text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                Descríbenos qué necesitas resolver o si buscas colaborar en desarrollo de software.
                Definir la arquitectura adecuada es parte de nuestro trabajo.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <motion.a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp · {profile.phone}
                </motion.a>

                <div className="inline-flex overflow-hidden rounded-xl border border-zinc-300 bg-white dark:border-zinc-700 dark:bg-zinc-900/70">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 px-4 text-sm font-semibold text-zinc-800 transition-colors duration-200 hover:text-forest dark:text-zinc-200 dark:hover:text-emerald-300"
                  >
                    <Mail className="h-4 w-4 shrink-0" />
                    <span>Enviar correo</span>
                    <span className="hidden font-mono text-xs text-zinc-500 dark:text-zinc-400 sm:inline">
                      · {profile.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copiar correo"
                    title="Copiar correo"
                    className="inline-flex h-11 w-11 items-center justify-center border-l border-zinc-300 text-zinc-600 transition-colors duration-200 hover:bg-zinc-100 hover:text-forest dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-emerald-300"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <SocialLinks socials={profile.socials} className="pt-2" />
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
