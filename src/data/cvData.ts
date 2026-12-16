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
  whatsappUrl: string;
  studioName: string;
  studioUrl: string;
  availability: string;
  responseSla: string;
  headline: string;
  valueProp: string;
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
  studioName: string;
  studioRole: string;
  studioUrl: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  description: string;
  impact?: string;
  highlights?: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  viaStudio?: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: 'layout' | 'qr' | 'wrench';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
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
  url?: string;
}

export interface HighSchool {
  program: string;
  institution: string;
  period: string;
}

export interface ExtracurricularActivity {
  id: string;
  title: string;
  organization: string;
  period: string;
  bullets: string[];
  tools: string[];
}

export interface LanguageItem {
  language: string;
  level: string;
}

export interface Education {
  degree: Degree;
  highSchool: HighSchool;
  certifications: Certification[];
  credlyUrl: string;
}

export interface CVData {
  navigation: NavItem[];
  profile: Profile;
  about: About;
  featuredProject: Project;
  projects: Project[];
  projectFilters: string[];
  extracurriculars: ExtracurricularActivity[];
  languages: LanguageItem[];
  services: Service[];
  processSteps: ProcessStep[];
  skillCategories: SkillCategory[];
  education: Education;
}

export const cvData: CVData = {
  navigation: [
    { label: 'Proyectos', href: '#proyectos' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Sobre mí', href: '#sobre-mi' },
    { label: 'Habilidades', href: '#habilidades' },
    { label: 'Educación', href: '#educacion' },
    { label: 'Contacto', href: '#contacto' },
  ],

  profile: {
    fullName: 'José Emilio Rodal Galicia',
    shortName: 'José Emilio Rodal',
    username: '@mailunt',
    location: 'Ciudad de México (Azcapotzalco)',
    email: 'milo.rodal@gmail.com',
    whatsappUrl:
      'https://wa.me/525585745091?text=Hola%20Emilio%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto.',
    studioName: 'LM Studio',
    studioUrl: 'https://www.lmstudiocode.com/',
    availability: 'Disponible para proyectos y prácticas',
    responseSla: 'Respuesta en menos de 24 horas',
    headline: 'Frontend & Full-Stack Developer · Co-fundador de LM Studio',
    valueProp:
      'Construyo sitios y sistemas web rápidos para negocios, de la idea a producción',
    printHeadline:
      'Estudiante de Ingeniería en Desarrollo de Software | Frontend & Full-Stack Developer · Co-fundador en LM Studio',
    summary:
      'Estudiante de Ingeniería en Desarrollo de Software (próximo a 4to semestre en Universidad Tecmilenio) enfocado en prácticas profesionales o rol junior en Desarrollo Frontend, Full-Stack, Inteligencia Artificial o Ciberseguridad. Cofundador de LM Studio, donde desarrollo sitios web en producción y trato directamente con clientes; complementado con proyectos propios con pruebas automatizadas y creación de contenido digital.',
    focusAreas: ['IA', 'Ciberseguridad', 'Frontend'],
    mainStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Java', 'Python'],
    metrics: [
      { label: 'Sitios para clientes', value: 4 },
      { label: 'Proyectos publicados', value: 7 },
      { label: 'Certificaciones', value: 9 },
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
      'Estudiante de 3er semestre de Ingeniería en Desarrollo de Software en la Universidad Tecmilenio (Campus Ferrería) y co-fundador de LM Studio, estudio de software e inteligencia artificial en Ciudad de México. Enfocado en construir interfaces web limpias, sistemas a medida y automatizaciones con React y TypeScript, con fuerte interés en Inteligencia Artificial, Ciberseguridad y Desarrollo Frontend.',
    university: 'Universidad Tecmilenio',
    campus: 'Campus Ferrería',
    studioName: 'LM Studio — Software & AI Agency',
    studioRole: 'Co-fundador · Sitios, sistemas y automatizaciones',
    studioUrl: 'https://www.lmstudiocode.com/',
  },

  featuredProject: {
    id: 'lm-studio',
    title: 'LM Studio',
    subtitle: 'Software & AI Agency · Co-fundador',
    category: 'Estudio propio',
    description:
      'Estudio de software e IA en CDMX: sitios, sistemas internos y automatizaciones a la medida',
    highlights: [
      'Trato directo con quienes diseñan y programan',
      'Alcance y costo definidos antes de desarrollar',
      'Primeras entregas funcionales en semanas',
    ],
    stack: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS', 'IA'],
    liveUrl: 'https://www.lmstudiocode.com/',
  },

  projects: [
    {
      id: 'mar-consulting',
      title: 'MAR Strategic Consulting',
      category: 'Consultoría estratégica',
      description: 'Sitio corporativo con escena 3D interactiva',
      impact: 'Presencia ejecutiva rápida y enfocada en conversión',
      stack: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
      liveUrl: 'https://marstrategicconsulting.com/',
      viaStudio: true,
    },
    {
      id: 'jano-consulting',
      title: 'Jano Consulting',
      category: 'Legal & compliance',
      description: 'Sitio profesional para firma legal y de cumplimiento',
      impact: 'Identidad sobria con 3D ligero y contacto directo',
      stack: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
      liveUrl: 'https://jano-consulting.vercel.app/',
      viaStudio: true,
    },
    {
      id: 'zari-logistica',
      title: 'Servicios Logísticos ZARI',
      category: 'Logística internacional',
      description: 'Sitio de servicios aduanales y transporte internacional',
      impact: 'Oferta operativa clara y optimizada para móvil',
      stack: ['HTML', 'CSS', 'JavaScript'],
      liveUrl: 'https://logisticoszari.vercel.app/',
      viaStudio: true,
    },
    {
      id: 'cvsmart',
      title: 'CVSmart',
      category: 'Producto · IA',
      description: 'Plataforma SaaS que evalúa y filtra currículums con IA',
      impact: 'En producción con panel administrativo para reclutadores',
      stack: ['React', 'TypeScript', 'IA', 'Supabase'],
      liveUrl: 'https://cvsmart-production.up.railway.app/',
      viaStudio: true,
    },
    {
      id: 'powergoms',
      title: 'PowerGoms México',
      category: 'Marca de consumo',
      description: 'Landing comercial para exhibir producto y marca',
      impact: 'Interfaz modular en React y TypeScript',
      stack: ['React', 'TypeScript', 'Tailwind CSS'],
      liveUrl: 'https://powergoms-mx.vercel.app/',
      viaStudio: true,
    },
    {
      id: 'lucky-track',
      title: 'Lucky Track',
      category: 'Ingeniería · Full-Stack',
      description:
        'Control de asistencia con códigos QR dinámicos anti-suplantación',
      impact: '32 pruebas unitarias automatizadas con Jest',
      stack: ['Node.js', 'Express', 'SQLite', 'Jest'],
      repoUrl: 'https://github.com/mailunt',
    },
  ],

  projectFilters: ['React', 'Three.js', 'IA', 'Node.js'],

  extracurriculars: [
    {
      id: 'linaje-escogido',
      title: 'Creador de Contenido Digital y Desarrollo Web (Servicio comunitario)',
      organization: 'Instagram @iclinaje_escogido',
      period: 'Septiembre 2026 – Actualidad',
      bullets: [
        'Diseñé y publiqué carruseles, posts y reels para la comunidad digital utilizando Canva',
        'Desarrollo actualmente la página web oficial de la comunidad',
      ],
      tools: ['Canva', 'Diseño de contenido', 'Desarrollo web'],
    },
  ],

  languages: [
    { language: 'Español', level: 'Nativo' },
    {
      language: 'Inglés',
      level: 'C2 Proficient (EF SET 79/100 — cert.efset.org/NgBaTE; Cambridge KET y PET)',
    },
  ],

  services: [
    {
      id: 'landing-pages',
      title: 'Landing Pages & Desarrollo Web',
      description:
        'Sitios de presentación rápidos y aplicaciones web construidas alrededor de los procesos reales de tu negocio o marca personal',
      icon: 'layout',
    },
    {
      id: 'digitalizacion',
      title: 'Automatización & Digitalización (QR / IA)',
      description:
        'Conexión de herramientas para eliminar tareas manuales, menús digitales QR/NFC y optimización de perfiles en Google Maps',
      icon: 'qr',
    },
    {
      id: 'soporte',
      title: 'Soluciones a Medida & Soporte TI',
      description:
        'Software específico cuando ninguna herramienta comercial cubre tu operación, además de mantenimiento y optimización de sistemas',
      icon: 'wrench',
    },
  ],

  processSteps: [
    {
      step: '01',
      title: 'Descubrimiento',
      description:
        'Revisamos tu operación para detectar dónde se pierde tiempo y qué conviene resolver primero',
    },
    {
      step: '02',
      title: 'Diseño',
      description:
        'Definimos alcance, arquitectura y costo antes de empezar a programar, para avanzar con claridad',
    },
    {
      step: '03',
      title: 'Desarrollo',
      description:
        'Construimos mediante entregas semanales funcionales para revisar avances y ajustar el rumbo a tiempo',
    },
    {
      step: '04',
      title: 'Lanzamiento',
      description:
        'Publicamos en producción, monitoreamos con usuarios reales y damos mantenimiento continuo',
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
      period: 'Agosto 2025 – Junio 2029 (estimado)',
      status: 'Próximo a 4to semestre (3er semestre concluido)',
    },
    highSchool: {
      program: 'Preparatoria (estudios regulares, sin pausas)',
      institution: 'Universidad Tecmilenio',
      period: 'Agosto 2022 – Junio 2025',
    },
    certifications: [
      {
        id: 'efset',
        title: 'EF SET English Certificate (C2 Proficient — 79/100)',
        issuer: 'EF SET · Dic 2026',
        url: 'https://cert.efset.org/en/NgBaTE',
      },
      {
        id: 'mendix',
        title: 'Mendix Rapid Developer Certification (#116296)',
        issuer: 'Mendix · Nov 2026',
      },
      {
        id: 'cisco-ds',
        title: 'Introduction to Data Science',
        issuer: 'Cisco Networking Academy · May 2026',
      },
      {
        id: 'linux',
        title: 'Red Hat System Administration I (RH124 - RHA) - Ver. 10',
        issuer: 'Red Hat Academy · Feb 2026',
      },
      {
        id: 'ibm-r',
        title: 'R for Data Science',
        issuer: 'IBM · Nov 2025',
      },
      {
        id: 'aws-cloud',
        title: 'AWS Academy Graduate - Cloud Foundations',
        issuer: 'Amazon Web Services · Sep 2025',
      },
      {
        id: 'cisco-py',
        title: 'Python Essentials 1',
        issuer: 'Cisco Networking Academy · Sep 2025',
      },
      {
        id: 'oracle',
        title: 'Modelado y Bases de Datos',
        issuer: 'Oracle Academy · 2025 – 2026',
      },
      {
        id: 'agile',
        title: 'Metodologías Ágiles (Scrum y Kanban)',
        issuer: 'Insignia digital (Credly) · 2025 – 2026',
      },
    ],
    credlyUrl: 'https://www.credly.com/users/jose-emilio-rodal-galicia',
  },
};
