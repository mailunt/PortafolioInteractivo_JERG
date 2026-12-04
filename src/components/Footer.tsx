import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Profile } from '../data/cvData';

export const Footer: React.FC<{ profile: Profile }> = ({ profile }) => (
  <footer className="no-print border-t border-zinc-200 py-8 dark:border-zinc-800/80">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 dark:text-zinc-400 sm:flex-row sm:px-6 lg:px-8">
      <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <span className="font-semibold text-zinc-700 dark:text-zinc-300">{profile.fullName}</span>
        <span>·</span>
        <span className="font-mono text-accent">{profile.username}</span>
        <span>·</span>
        <a
          href={profile.studioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-accent hover:underline"
        >
          {profile.studioName}
        </a>
        <span>·</span>
        <span>© {new Date().getFullYear()}</span>
      </p>
      <a
        href="#inicio"
        className="inline-flex items-center gap-1 font-mono transition-colors duration-300 hover:text-forest dark:hover:text-emerald-300"
      >
        Volver arriba
        <ArrowUp className="h-3.5 w-3.5" />
      </a>
    </div>
  </footer>
);
