import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NavItem, Profile } from '../data/cvData';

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
      className={`no-print fixed inset-x-0 top-0 z-50 border-b backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-zinc-200/80 bg-zinc-50/80 shadow-sm dark:border-zinc-800/80 dark:bg-zinc-950/70'
          : 'border-transparent bg-zinc-50/40 dark:bg-zinc-950/30'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#inicio" className="group flex shrink-0 items-center gap-3" aria-label="Ir al inicio">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-forest font-mono text-xs font-bold text-white ring-1 ring-emerald-400/30 transition-transform duration-300 group-hover:scale-105">
            JR
          </span>
          <span className="flex flex-col whitespace-nowrap leading-none">
            <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {profile.shortName}
            </span>
            <span className="mt-1 font-mono text-[11px] text-accent">{profile.username}</span>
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
                className={`relative whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isHighlighted
                    ? 'text-forest dark:text-emerald-300'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {isHighlighted && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 -z-10 rounded-lg bg-forest/10 ring-1 ring-forest/20 dark:bg-forest/50 dark:ring-emerald-400/20"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white/80 text-zinc-600 transition-colors duration-200 hover:border-forest hover:text-forest dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={isDark ? 'sun' : 'moon'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="block"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={onPrintCV}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-xl bg-forest px-3.5 py-2 text-xs font-semibold text-white ring-1 ring-inset ring-emerald-400/20 transition-colors duration-300 hover:bg-[#005a24] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            CV (PDF)
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={open}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white/80 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-zinc-200 bg-zinc-50/95 dark:border-zinc-800 dark:bg-zinc-950/95 lg:hidden"
          >
            <div className="space-y-1 px-4 pb-4 pt-2">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    active === item.href
                      ? 'bg-forest/10 text-forest dark:bg-forest/50 dark:text-emerald-300'
                      : 'text-zinc-700 hover:bg-zinc-200/60 dark:text-zinc-300 dark:hover:bg-zinc-900'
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
                className="btn-primary mt-2 w-full"
              >
                <Download className="h-4 w-4" />
                Descargar CV (PDF)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
