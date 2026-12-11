import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NavItem, Profile } from '../data/cvData';
import { UNSLOP_EASE } from './ui/Motion';

interface NavbarProps {
  navigation: NavItem[];
  profile: Profile;
  isDark: boolean;
  onToggleTheme: () => void;
  onPrintCV: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  navigation,
  profile,
  isDark,
  onToggleTheme,
  onPrintCV,
}) => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const threshold = window.innerHeight * 0.45;
      let current = '';
      for (const item of navigation) {
        const el = document.getElementById(item.href.slice(1));
        if (el && el.getBoundingClientRect().top <= threshold) current = item.href;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom && navigation.length) current = navigation[navigation.length - 1].href;
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [navigation]);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color] duration-200 ${
        scrolled ? 'border-hairline bg-canvas/85' : 'border-transparent bg-canvas/50'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex shrink-0 items-center gap-3" aria-label="Ir al inicio">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent font-mono text-xs font-medium text-white">
            JR
          </span>
          <span className="flex flex-col whitespace-nowrap leading-none">
            <span className="text-sm font-semibold text-ink-primary">{profile.shortName}</span>
            <span className="mt-1 font-mono text-xs text-ink-muted">{profile.username}</span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Navegación principal"
          onMouseLeave={() => setHovered(null)}
        >
          {navigation.map((item) => {
            const isHighlighted = (hovered ?? active) === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHovered(item.href)}
                onFocus={() => setHovered(item.href)}
                onBlur={() => setHovered(null)}
                className={`relative whitespace-nowrap rounded-lg px-3 py-1.5 text-sm transition-colors duration-150 ${
                  isHighlighted
                    ? 'font-medium text-accent-ink'
                    : 'font-normal text-ink-secondary hover:text-ink-primary'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-lg bg-accent/15 ring-1 ring-inset ring-hairline dark:bg-accent/20"
                    transition={{ duration: 0.18, ease: UNSLOP_EASE }}
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-hairline bg-surface text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? 'sun' : 'moon'}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15, ease: UNSLOP_EASE }}
                className="block"
              >
                {isDark ? (
                  <Sun className="h-4 w-4" strokeWidth={1.5} />
                ) : (
                  <Moon className="h-4 w-4" strokeWidth={1.5} />
                )}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={onPrintCV}
            className="hidden min-h-[36px] items-center gap-2 whitespace-nowrap rounded-[10px] border border-hairline bg-raised px-4 text-xs font-medium text-ink-primary transition-colors duration-150 hover:border-hairline-strong sm:inline-flex"
          >
            <Download className="h-4 w-4 text-ink-secondary" strokeWidth={1.5} />
            CV (PDF)
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-hairline bg-surface text-ink-secondary transition-colors duration-150 hover:border-hairline-strong hover:text-ink-primary lg:hidden"
          >
            {open ? (
              <X className="h-4 w-4" strokeWidth={1.5} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: UNSLOP_EASE }}
            className="border-t border-hairline bg-canvas lg:hidden"
          >
            <div className="space-y-1 px-4 pb-4 pt-2">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-150 ${
                    active === item.href
                      ? 'bg-accent/15 text-accent-ink dark:bg-accent/20'
                      : 'text-ink-secondary hover:bg-raised hover:text-ink-primary'
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onPrintCV();
                }}
                className="btn-secondary mt-2 w-full"
              >
                <Download className="h-4 w-4" strokeWidth={1.5} />
                Descargar CV (PDF)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
