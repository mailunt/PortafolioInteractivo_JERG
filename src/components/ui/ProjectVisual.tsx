import React from 'react';
import { Sparkles, Zap } from 'lucide-react';

/** Mini-visuales técnicos monocromáticos (#00441B / esmeralda) estilo Linear/Vercel. */
export const ProjectVisual: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'mar-consulting':
      return (
        <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-gradient-to-br from-forest/[0.06] via-zinc-50 to-white dark:border-zinc-800 dark:from-forest/40 dark:via-zinc-950 dark:to-zinc-900">
          <svg
            viewBox="0 0 120 120"
            aria-hidden="true"
            className="h-24 w-24 text-forest/75 transition-transform duration-500 ease-out group-hover:rotate-12 group-hover:scale-105 dark:text-emerald-400/75"
          >
            <circle cx="60" cy="60" r="42" fill="none" stroke="currentColor" strokeWidth="1" />
            <ellipse cx="60" cy="60" rx="42" ry="16" fill="none" stroke="currentColor" strokeWidth="0.9" />
            <ellipse cx="60" cy="60" rx="18" ry="42" fill="none" stroke="currentColor" strokeWidth="0.9" />
            <line x1="18" y1="60" x2="102" y2="60" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 3" />
            <circle cx="88" cy="36" r="2.8" fill="currentColor" />
            <circle cx="32" cy="82" r="2.2" fill="currentColor" />
          </svg>
          <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-accent">
            Three.js · 3D
          </span>
        </div>
      );

    case 'jano-consulting':
      return (
        <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-gradient-to-br from-forest/[0.06] via-zinc-50 to-white dark:border-zinc-800 dark:from-forest/40 dark:via-zinc-950 dark:to-zinc-900">
          <svg
            viewBox="0 0 160 90"
            aria-hidden="true"
            className="h-20 w-36 text-forest/70 transition-transform duration-300 ease-out group-hover:scale-105 dark:text-emerald-400/70"
          >
            <line x1="20" y1="15" x2="140" y2="15" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.4" />
            <line x1="20" y1="75" x2="140" y2="75" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.4" />
            <line x1="55" y1="5" x2="55" y2="85" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.4" />
            <line x1="105" y1="5" x2="105" y2="85" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.4" />
            <circle cx="80" cy="45" r="26" fill="none" stroke="currentColor" strokeWidth="1.1" />
            <circle cx="80" cy="45" r="14" fill="none" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" />
            <circle cx="80" cy="45" r="3" fill="currentColor" />
          </svg>
          <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-accent">
            Legal · 3D
          </span>
        </div>
      );

    case 'zari-logistica':
      return (
        <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-gradient-to-br from-forest/[0.06] via-zinc-50 to-white px-5 dark:border-zinc-800 dark:from-forest/40 dark:via-zinc-950 dark:to-zinc-900">
          <div className="flex w-full items-center justify-between gap-2 font-mono text-[10px]">
            <div className="flex flex-col items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-forest ring-4 ring-forest/15 dark:bg-emerald-400 dark:ring-emerald-400/20" />
              <span className="text-zinc-600 dark:text-zinc-400">CDMX</span>
            </div>
            <div className="h-px flex-1 border-t border-dashed border-forest/50 dark:border-emerald-400/50" />
            <div className="flex flex-col items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full border border-forest bg-white dark:border-emerald-400 dark:bg-zinc-900" />
              <span className="text-zinc-600 dark:text-zinc-400">Puerto</span>
            </div>
            <div className="h-px flex-1 border-t border-dashed border-forest/50 dark:border-emerald-400/50" />
            <div className="flex flex-col items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-forest ring-4 ring-forest/15 dark:bg-emerald-400 dark:ring-emerald-400/20" />
              <span className="text-zinc-600 dark:text-zinc-400">Global</span>
            </div>
          </div>
          <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-accent">
            Aduanas · Carga
          </span>
        </div>
      );

    case 'cvsmart':
      return (
        <div className="relative flex h-28 flex-col justify-center gap-2 overflow-hidden rounded-xl border border-zinc-200 bg-gradient-to-br from-forest/[0.06] via-zinc-50 to-white px-4 dark:border-zinc-800 dark:from-forest/40 dark:via-zinc-950 dark:to-zinc-900">
          <div className="flex items-center justify-between font-mono text-[10px]">
            <span className="inline-flex items-center gap-1 font-semibold text-accent">
              <Sparkles className="h-3 w-3" />
              IA Match
            </span>
            <span className="text-zinc-600 dark:text-zinc-400">SaaS</span>
          </div>
          {[
            { label: 'Perfil A', width: '92%' },
            { label: 'Perfil B', width: '76%' },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-2.5">
              <span className="w-14 font-mono text-[10px] text-zinc-600 dark:text-zinc-400">
                {row.label}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div
                  style={{ width: row.width }}
                  className="h-full rounded-full bg-forest transition-all duration-300 group-hover:brightness-110 dark:bg-emerald-400"
                />
              </div>
              <span className="w-8 text-right font-mono text-[10px] font-semibold text-accent">
                {row.width}
              </span>
            </div>
          ))}
        </div>
      );

    case 'powergoms':
      return (
        <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-gradient-to-br from-forest/[0.06] via-zinc-50 to-white dark:border-zinc-800 dark:from-forest/40 dark:via-zinc-950 dark:to-zinc-900">
          <div className="relative flex items-center justify-center">
            <div className="h-14 w-11 -rotate-12 rounded-lg border border-forest/30 bg-white/80 dark:border-emerald-400/25 dark:bg-zinc-900/80" />
            <div className="z-10 -mx-3 flex h-16 w-12 items-center justify-center rounded-lg border border-forest/50 bg-forest/15 shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-1 dark:border-emerald-400/50 dark:bg-forest/70">
              <Zap className="h-5 w-5 text-accent" />
            </div>
            <div className="h-14 w-11 rotate-12 rounded-lg border border-forest/30 bg-white/80 dark:border-emerald-400/25 dark:bg-zinc-900/80" />
          </div>
          <span className="absolute bottom-2.5 right-3 font-mono text-[10px] text-accent">
            React · UI
          </span>
        </div>
      );

    case 'lucky-track':
    default:
      return (
        <div className="relative flex h-28 items-center justify-between gap-4 overflow-hidden rounded-xl border border-zinc-200 bg-gradient-to-br from-forest/[0.06] via-zinc-50 to-white px-5 dark:border-zinc-800 dark:from-forest/40 dark:via-zinc-950 dark:to-zinc-900">
          <div className="grid grid-cols-4 gap-1 rounded-lg border border-forest/25 bg-white/70 p-2 dark:border-emerald-400/25 dark:bg-zinc-950/70">
            {[1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1].map((on, i) => (
              <span
                key={i}
                className={`h-2.5 w-2.5 rounded-[2px] ${
                  on ? 'bg-forest dark:bg-emerald-400' : 'bg-zinc-200 dark:bg-zinc-800'
                }`}
              />
            ))}
          </div>
          <div className="text-right font-mono">
            <span className="inline-flex items-center gap-1 rounded-lg border border-forest/25 bg-forest/10 px-2.5 py-1 text-[11px] font-semibold text-accent dark:border-emerald-400/25 dark:bg-forest/50">
              32/32 tests ✓
            </span>
            <p className="mt-1.5 text-[10px] text-zinc-600 dark:text-zinc-400">QR rotativo</p>
          </div>
        </div>
      );
  }
};

export const FeaturedVisual: React.FC = () => (
  <div className="no-print flex flex-col justify-between gap-4 rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-5 dark:border-zinc-800 dark:bg-zinc-950/60">
    <div className="flex items-center justify-between font-mono text-xs text-zinc-600 dark:text-zinc-400">
      <span>lmstudiocode.com</span>
      <span className="inline-flex items-center gap-1.5 text-accent">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        CDMX · México
      </span>
    </div>
    <div className="grid grid-cols-2 gap-3">
      {[
        { label: 'Entregas', value: 'Semanales' },
        { label: 'Soporte', value: '24/7' },
        { label: 'Alcance', value: 'Definido' },
        { label: 'Equipo', value: 'Trato directo' },
      ].map((cell) => (
        <div
          key={cell.label}
          className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-900/70"
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {cell.label}
          </p>
          <p className="mt-1 text-sm font-bold text-accent">{cell.value}</p>
        </div>
      ))}
    </div>
  </div>
);
