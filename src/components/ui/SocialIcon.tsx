import React from 'react';
import { Award, Github, Linkedin } from 'lucide-react';
import { SocialId, SocialLink } from '../../data/cvData';

export const SocialIcon: React.FC<{ id: SocialId; className?: string }> = ({
  id,
  className = 'h-4 w-4',
}) => {
  switch (id) {
    case 'github':
      return <Github className={className} strokeWidth={1.5} />;
    case 'linkedin':
      return <Linkedin className={className} strokeWidth={1.5} />;
    case 'credly':
      return <Award className={className} strokeWidth={1.5} />;
  }
};

interface SocialLinksProps {
  socials: SocialLink[];
  size?: 'default' | 'compact';
  className?: string;
}

/** Fila de enlaces sociales compartida por Contact y Footer. */
export const SocialLinks: React.FC<SocialLinksProps> = ({
  socials,
  size = 'default',
  className = '',
}) => (
  <div className={`flex items-center gap-2 ${className}`}>
    {socials.map((social) => (
      <a
        key={social.id}
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social.label}
        title={social.label}
        className={
          size === 'compact'
            ? 'inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors duration-150 hover:text-ink-primary active:scale-[0.98]'
            : 'inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-hairline bg-raised text-ink-secondary transition-[border-color,color,transform] duration-150 hover:border-hairline-strong hover:text-ink-primary active:scale-[0.98]'
        }
      >
        <SocialIcon
          id={social.id}
          className={size === 'compact' ? 'h-4 w-4' : 'h-[18px] w-[18px]'}
        />
      </a>
    ))}
  </div>
);
