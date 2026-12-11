import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Profile } from '../data/cvData';
import { SocialLinks } from './ui/SocialIcon';

export const Footer: React.FC<{ profile: Profile }> = ({ profile }) => (
  <footer className="no-print border-t border-hairline py-8">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-ink-muted sm:flex-row sm:px-6 lg:px-8">
      <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
        <span className="font-medium text-ink-primary">{profile.fullName}</span>
        <span>·</span>
        <span className="font-mono">{profile.username}</span>
        <span>·</span>
        <a
          href={profile.studioUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
        >
          {profile.studioName}
        </a>
        <span>·</span>
        <span className="tabular-nums">© {new Date().getFullYear()}</span>
      </p>

      <div className="flex items-center gap-4">
        <SocialLinks socials={profile.socials} size="compact" />
        <a
          href="#inicio"
          className="inline-flex items-center gap-1 font-mono text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
        >
          Volver arriba
          <ArrowUp className="h-4 w-4" strokeWidth={1.5} />
        </a>
      </div>
    </div>
  </footer>
);
