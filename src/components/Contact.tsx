import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { Profile } from '../data/cvData';
import { Reveal, UNSLOP_EASE } from './ui/Motion';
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
      className="no-print scroll-mt-24 border-t border-hairline py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
            <div className="max-w-2xl space-y-5">
              <p className="inline-flex items-center gap-2 font-mono text-xs text-ink-secondary">
                <span className="status-dot" />
                <span>{profile.responseSla}</span>
              </p>

              <h2 className="text-[28px] font-medium leading-[1.15] tracking-[-0.015em] text-ink-primary sm:text-[32px]">
                Hablemos de tu proyecto
              </h2>
              <p className="max-w-prose text-base leading-relaxed text-ink-secondary">
                Descríbenos qué necesitas resolver o si buscas colaborar en desarrollo de software.
                Definir la arquitectura adecuada es parte de nuestro trabajo.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                  Escribir por WhatsApp
                </a>

                <div className="inline-flex overflow-hidden rounded-[10px] border border-hairline bg-raised">
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 px-4 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-surface/60"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-ink-secondary" strokeWidth={1.5} />
                    <span>Enviar correo</span>
                    <span className="hidden font-mono text-xs text-ink-muted sm:inline">
                      · {profile.email}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    aria-label="Copiar correo"
                    title="Copiar correo"
                    className="inline-flex h-11 w-11 items-center justify-center border-l border-hairline text-ink-secondary transition-colors duration-150 hover:bg-surface/60 hover:text-ink-primary"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-accent-ink" strokeWidth={1.5} />
                    ) : (
                      <Copy className="h-4 w-4" strokeWidth={1.5} />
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: UNSLOP_EASE }}
            className="fixed bottom-6 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-[10px] bg-accent px-4 py-3 text-sm font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.2)]"
          >
            <Check className="h-4 w-4" strokeWidth={1.5} />
            Correo copiado
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
