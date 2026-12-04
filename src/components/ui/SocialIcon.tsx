import React from 'react';
import { Award, Github, Linkedin } from 'lucide-react';
import { SocialId } from '../../data/cvData';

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
