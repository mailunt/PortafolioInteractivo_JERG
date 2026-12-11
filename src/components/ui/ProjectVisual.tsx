import React from 'react';
import { Zap } from 'lucide-react';

/** Mini-visuales técnicos sobrios sobre superficie neutra con un solo foco en acento. */
export const ProjectVisual: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'mar-consulting':
      return (
        <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-lg border border-hairline bg-raised">
          <svg
            viewBox="0 0 120 120"
            aria-hidden="true"
            className="h-24 w-24 text-ink-muted"
          >
            <circle cx="60" cy="60" r="42" fill="none" stroke="currentColor" strokeWidth="1" />
            <ellipse cx="60" cy="60" rx="42" ry="16" fill="none" stroke="currentColor" strokeWidth="0.9" />
            <ellipse cx="60" cy="60" rx="18" ry="42" fill="none" stroke="currentColor" strokeWidth="0.9" />
            <line
              x1="18"
              y1="60"
              x2="102"
              y2="60"
              stroke="currentColor"
              strokeWidth="0.7"
              strokeDasharray="3 3"
            />
            <circle cx="88" cy="36" r="3" className="fill-accent-ink" />
          </svg>
        </div>
      );

    case 'jano-consulting':
      return (
        <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-lg border border-hairline bg-raised">
          <svg
            viewBox="0 0 160 90"
            aria-hidden="true"
            className="h-20 w-36 text-ink-muted"
          >
            <line x1="20" y1="15" x2="140" y2="15" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.45" />
            <line x1="20" y1="75" x2="140" y2="75" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.45" />
            <line x1="55" y1="5" x2="55" y2="85" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.45" />
            <line x1="105" y1="5" x2="105" y2="85" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.45" />
            <circle cx="80" cy="45" r="26" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="80" cy="45" r="14" fill="none" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 3" />
            <circle cx="80" cy="45" r="3.5" className="fill-accent-ink" />
          </svg>
        </div>
      );

    case 'zari-logistica':
      return (
        <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-lg border border-hairline bg-raised px-6">
          <div className="flex w-full items-center justify-between gap-2 font-mono text-xs text-ink-muted">
            <div className="flex flex-col items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border border-hairline-strong bg-surface" />
              <span>CDMX</span>
            </div>
            <div className="h-px flex-1 border-t border-dashed border-hairline-strong" />
            <div className="flex flex-col items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full border border-hairline-strong bg-surface" />
              <span>Puerto</span>
            </div>
            <div className="h-px flex-1 border-t border-dashed border-hairline-strong" />
            <div className="flex flex-col items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-accent-ink" />
              <span className="text-ink-primary">Global</span>
            </div>
          </div>
        </div>
      );

    case 'cvsmart':
      return (
        <div className="relative flex h-28 flex-col justify-center gap-3 overflow-hidden rounded-lg border border-hairline bg-raised px-5">
          {[
            { label: 'Candidato', width: '82%', accent: true },
            { label: 'Stack', width: '64%', accent: false },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-3">
              <span className="w-20 font-mono text-xs text-ink-muted">{row.label}</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-hairline">
                <div
                  style={{ width: row.width }}
                  className={`h-full rounded-full ${
                    row.accent ? 'bg-accent-ink' : 'bg-hairline-strong'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      );

    case 'powergoms':
      return (
        <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-lg border border-hairline bg-raised">
          <div className="flex items-center gap-2">
            <div className="h-14 w-10 rounded-md border border-hairline bg-surface" />
            <div className="flex h-16 w-12 items-center justify-center rounded-md border border-hairline-strong bg-surface">
              <Zap className="h-4 w-4 text-accent-ink" strokeWidth={1.5} />
            </div>
            <div className="h-14 w-10 rounded-md border border-hairline bg-surface" />
          </div>
        </div>
      );

    case 'lucky-track':
    default:
      return (
        <div className="relative flex h-28 items-center justify-between gap-4 overflow-hidden rounded-lg border border-hairline bg-raised px-5">
          <div className="grid grid-cols-4 gap-1 rounded-md border border-hairline bg-surface p-2">
            {[1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1].map((on, i) => (
              <span
                key={i}
                className={`h-2.5 w-2.5 rounded-[2px] ${
                  on ? 'bg-ink-primary/75' : 'bg-hairline'
                }`}
              />
            ))}
          </div>
          <div className="text-right font-mono">
            <p className="text-xs font-medium tabular-nums text-accent-ink">32/32 tests</p>
            <p className="mt-1 text-xs text-ink-muted">QR rotativo</p>
          </div>
        </div>
      );
  }
};

export const FeaturedVisual: React.FC = () => (
  <div className="no-print flex flex-col justify-between gap-4 rounded-lg border border-hairline bg-raised p-4">
    <div className="flex items-center justify-between font-mono text-xs">
      <span className="text-ink-muted">lmstudiocode.com</span>
      <span className="text-ink-secondary">CDMX, México</span>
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
          className="rounded-md border border-hairline bg-surface p-4"
        >
          <p className="text-xs text-ink-muted">{cell.label}</p>
          <p className="mt-1 text-sm font-medium tabular-nums text-ink-primary">{cell.value}</p>
        </div>
      ))}
    </div>
  </div>
);
