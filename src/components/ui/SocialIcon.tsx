import React from 'react';
import { motion } from 'framer-motion';
import { Award, Github, Linkedin } from 'lucide-react';
import { SocialId, SocialLink } from '../../data/cvData';

export const SocialIcon: React.FC<{ id: SocialId; className?: string }> = ({
  id,
  className = 'h-4 w-4',
}) => {
  switch (id) {
    case 'github':
      return <Github className={className} />;
    case 'linkedin':
      return <Linkedin className={className} />;
    case 'credly':
      return <Award className={className} />;
  }
};

/** Fila de botones de redes, compartida por Hero y Contact. */
export const SocialLinks: React.FC<{ socials: SocialLink[]; className?: string }> = ({
  socials,
  className = '',
}) => (
  <div className={`flex items-center gap-2.5 ${className}`}>
    {socials.map((social) => (
      <motion.a
        key={social.id}
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={social.label}
        title={social.label}
        whileHover={{ y: -3, scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition-colors duration-300 hover:border-forest hover:text-forest dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-300 dark:hover:border-emerald-400/60 dark:hover:text-emerald-300"
      >
        <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
      </motion.a>
    ))}
  </div>
);
