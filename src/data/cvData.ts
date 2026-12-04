export type SocialId = 'github' | 'linkedin' | 'credly';

export interface SocialLink {
  id: SocialId;
  label: string;
  url: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Metric {
  label: string;
  value: number;
}

export interface Profile {
  fullName: string;
  shortName: string;
  username: string;
  location: string;
  email: string;
  availability: string;
  roles: string[];
  printHeadline: string;
  summary: string;
  focusAreas: string[];
  mainStack: string[];
  metrics: Metric[];
  socials: SocialLink[];
}

export interface About {
  paragraph: string;
  university: string;
  campus: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  repoUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: 'layout' | 'qr' | 'wrench';
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: 'layout' | 'server' | 'database' | 'terminal';
  skills: string[];
}

export interface Degree {
  degree: string;
  institution: string;
  campus: string;
  period: string;
  status: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
}

export interface Education {
  degree: Degree;
  certifications: Certification[];
  credlyUrl: string;
}

export interface CVData {
  navigation: NavItem[];
  profile: Profile;
  about: About;
  projects: Project[];
  services: Service[];
  skillCategories: SkillCategory[];
  education: Education;
}

export const cvData: CVData = {
  navigation: [
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Habilidades', href: '#habilidades' },
    { label: 'Educación', href: '#educacion' },
    { label: 'Contacto', href: '#contacto' },
  ],

  profile: {
    fullName: 'José Emilio Rodal Galicia',
    shortName: 'José Emilio Rodal',
    username: '@mailunt',
    location: 'Ciudad de México (CDMX), México',
    email: 'milo.rodal@gmail.com',
    availability: 'Disponible para proyectos freelance y prácticas profesionales',
    roles: [
      'Frontend & Full-Stack Developer',
      'Estudiante de Ingeniería de Software',
      'Consultor Web',
    ],
    printHeadline:
      'Estudiante de Ingeniería en Desarrollo de Software | Frontend & Full-Stack Developer',
    summary:
      'Construyo interfaces web limpias, modernas y responsivas con React y TypeScript, y las respaldo con arquitectura backend, bases de datos y automatización. Mi enfoque está en el Desarrollo Frontend, la Inteligencia Artificial y la Ciberseguridad.',
    focusAreas: ['IA', 'Ciberseguridad', 'Frontend'],
    mainStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Java', 'Python'],
    metrics: [
      { label: 'Semestre en curso', value: 3 },
      { label: 'Proyectos destacados', value: 2 },
      { label: 'Certificaciones', value: 3 },
      { label: 'Pruebas unitarias', value: 32 },
    ],
    socials: [
      { id: 'github', label: 'GitHub', url: 'https://github.com/mailunt' },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/jos%C3%A9-emilio-rodal-galicia-685b73381/',
      },
      {
        id: 'credly',
        label: 'Credly',
        url: 'https://www.credly.com/users/jose-emilio-rodal-galicia',
      },
    ],
  },

  about: {
    paragraph:
      'Estudiante de 3er semestre de Ingeniería en Desarrollo de Software en la Universidad Tecmilenio (Campus Ferrería). Enfocado en construir interfaces web limpias, modernas y responsivas con React y TypeScript, complementando el frontend con arquitectura backend, bases de datos y automatización. Con fuerte interés en especializarme en Inteligencia Artificial, Ciberseguridad y Desarrollo Frontend, además de brindar soluciones digitales a negocios locales de forma independiente.',
    university: 'Universidad Tecmilenio',
    campus: 'Campus Ferrería',
  },

  projects: [
    {
      id: 'lucky-track',
      title: 'Lucky Track',
      subtitle: 'Sistema de Control de Asistencia con QR Dinámico',
      category: 'Full-Stack · Testing',
      description:
        'Plataforma web de registro de asistencia laboral mediante códigos QR dinámicos rotativos diseñados para evitar suplantación de identidad. Incluye validación en tiempo real y una suite de 32 pruebas unitarias automatizadas con Jest.',
      highlights: [
        'QR rotativo anti-suplantación',
        'Validación en tiempo real',
        '32 pruebas unitarias con Jest',
      ],
      stack: ['Node.js', 'Express', 'SQLite', 'HTML/CSS', 'Jest'],
      repoUrl: 'https://github.com/mailunt',
    },
    {
      id: 'cvsmart',
      title: 'CVSmart',
      subtitle: 'Plataforma de Reclutamiento Automatizado (Concepto & UI)',
      category: 'Producto · UI/UX',
      description:
        'Sistema conceptual de filtrado inteligente de currículums enfocado en optimizar procesos de selección. Incluye diseño de identidad visual, arquitectura de experiencia de usuario y prototipo interactivo de panel administrativo.',
      highlights: [
        'Identidad visual completa',
        'Arquitectura de experiencia de usuario',
        'Prototipo interactivo de panel administrativo',
      ],
      stack: ['Figma', 'React', 'TypeScript', 'UI/UX'],
    },
  ],

  services: [
    {
      id: 'landing-pages',
      title: 'Desarrollo de Landing Pages',
      description:
        'Sitios web rápidos, responsivos y optimizados con diseño minimalista para negocios y marcas personales.',
      icon: 'layout',
    },
    {
      id: 'digitalizacion',
      title: 'Digitalización Comercial (Menús QR & NFC)',
      description:
        'Creación de menús digitales interactivos, tarjetas de presentación digitales y configuración de perfiles comerciales en Google Maps.',
      icon: 'qr',
    },
    {
      id: 'soporte',
      title: 'Optimización y Soporte de Software',
      description:
        'Mantenimiento preventivo, limpieza de sistemas y optimización de rendimiento para equipos de cómputo.',
      icon: 'wrench',
    },
  ],

  skillCategories: [
    {
      id: 'frontend',
      title: 'Frontend & Diseño',
      icon: 'layout',
      skills: ['React', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Figma', 'Canva'],
    },
    {
      id: 'backend',
      title: 'Backend & Lenguajes',
      icon: 'server',
      skills: ['Java', 'Python', 'Node.js', 'Express'],
    },
    {
      id: 'datos',
      title: 'Bases de Datos & Análisis',
      icon: 'database',
      skills: [
        'MySQL',
        'SQLite',
        'Oracle SQL Developer Data Modeler',
        'MongoDB Compass',
        'RStudio',
      ],
    },
    {
      id: 'devops',
      title: 'DevOps, Herramientas & Metodologías',
      icon: 'terminal',
      skills: [
        'Git',
        'GitHub',
        'GitHub Actions (CI/CD)',
        'Linux (Red Hat Academy)',
        'Mendix Studio Pro',
        'Scrum',
        'Kanban',
      ],
    },
  ],

  education: {
    degree: {
      degree: 'Ingeniería en Desarrollo de Software',
      institution: 'Universidad Tecmilenio',
      campus: 'Campus Ferrería',
      period: '2025 – Actualidad',
      status: '3er Semestre',
    },
    certifications: [
      {
        id: 'linux',
        title: 'Administración de Sistemas Linux',
        issuer: 'Red Hat Academy',
      },
      {
        id: 'oracle',
        title: 'Modelado y Bases de Datos',
        issuer: 'Oracle Academy',
      },
      {
        id: 'agile',
        title: 'Metodologías Ágiles (Scrum y Kanban)',
        issuer: 'Insignia digital',
      },
    ],
    credlyUrl: 'https://www.credly.com/users/jose-emilio-rodal-galicia',
  },
};
