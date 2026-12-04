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
  phone: string;
  whatsappUrl: string;
  studioName: string;
  studioUrl: string;
  availability: string;
  responseSla: string;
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
  studioName: string;
  studioRole: string;
  studioUrl: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  children?: Project[];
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
  processSteps: ProcessStep[];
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
    phone: '55 8574 5091',
    whatsappUrl:
      'https://wa.me/525585745091?text=Hola%20Emilio%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto.',
    studioName: 'LM Studio',
    studioUrl: 'https://www.lmstudiocode.com/',
    availability: 'Disponible para proyectos freelance y prácticas profesionales',
    responseSla: 'Respuesta en menos de 24 horas',
    roles: [
      'Frontend & Full-Stack Developer',
      'Co-fundador en LM Studio',
      'Estudiante de Ingeniería de Software',
    ],
    printHeadline:
      'Estudiante de Ingeniería en Desarrollo de Software | Frontend & Full-Stack Developer · Co-fundador en LM Studio',
    summary:
      'Construyo interfaces web limpias, modernas y responsivas con React y TypeScript, respaldadas por arquitectura backend, bases de datos y automatización. Co-fundador de LM Studio, con enfoque en Desarrollo Frontend, Inteligencia Artificial y Ciberseguridad.',
    focusAreas: ['IA', 'Ciberseguridad', 'Frontend'],
    mainStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Java', 'Python'],
    metrics: [
      { label: 'Semestre en curso', value: 3 },
      { label: 'Proyectos publicados', value: 7 },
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
      'Estudiante de 3er semestre de Ingeniería en Desarrollo de Software en la Universidad Tecmilenio (Campus Ferrería) y co-fundador de LM Studio, estudio de software e inteligencia artificial en Ciudad de México. Enfocado en construir interfaces web limpias, sistemas a medida y automatizaciones con React y TypeScript, con fuerte interés en Inteligencia Artificial, Ciberseguridad y Desarrollo Frontend.',
    university: 'Universidad Tecmilenio',
    campus: 'Campus Ferrería',
    studioName: 'LM Studio — Software & AI Agency',
    studioRole: 'Co-fundador · Sitios, sistemas y automatizaciones',
    studioUrl: 'https://www.lmstudiocode.com/',
  },

  projects: [
    {
      id: 'lm-studio',
      title: 'LM Studio',
      subtitle: 'Software & AI Agency — Estudio de Desarrollo a Medida',
      category: 'Proyecto Principal · Estudio Propio',
      description:
        'Estudio de desarrollo de software e inteligencia artificial en Ciudad de México. Diseñamos, construimos y mantenemos sitios de alto impacto, sistemas internos y automatizaciones a la medida para empresas en consultoría, legal, logística y consumo.',
      highlights: [
        'Trato directo con quienes diseñan y programan cada etapa',
        'Alcance y costo definidos antes de iniciar el desarrollo',
        'Primeras entregas funcionales en semanas y atención 24/7 a incidencias',
      ],
      stack: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS', 'AI Integration'],
      liveUrl: 'https://www.lmstudiocode.com/',
      children: [
        {
          id: 'cvsmart',
          title: 'CVSmart',
          subtitle: 'Plataforma de Reclutamiento Impulsado por IA',
          category: 'SaaS · IA & Producto',
          description:
            'Sistema en producción para filtrado y evaluación inteligente de currículums que optimiza procesos de selección mediante IA y panel administrativo.',
          highlights: [
            'Evaluación automatizada de candidatos con IA',
            'Panel administrativo interactivo en producción',
          ],
          stack: ['React', 'TypeScript', 'AI Integration', 'Supabase', 'UI/UX'],
          liveUrl: 'https://cvsmart-production.up.railway.app/',
        },
        {
          id: 'mar-consulting',
          title: 'MAR Strategic Consulting',
          subtitle: 'Sitio Corporativo Interactivo 3D',
          category: 'Consultoría Estratégica',
          description:
            'Presencia digital ejecutiva con escena 3D interactiva, carga rápida y estructura clara de servicios estratégicos.',
          highlights: [
            'Visualización interactiva con Three.js',
            'Arquitectura comercial enfocada en conversión ejecutiva',
          ],
          stack: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
          liveUrl: 'https://marstrategicconsulting.com/',
        },
        {
          id: 'jano-consulting',
          title: 'Jano Consulting',
          subtitle: 'Firma Legal & Compliance',
          category: 'Legal & Compliance',
          description:
            'Sitio profesional para firma legal y de cumplimiento normativo con gráficos 3D sutiles y contacto directo.',
          highlights: [
            'Identidad sobria adaptada al sector legal',
            'Escena Three.js ligera y diseño responsivo',
          ],
          stack: ['HTML', 'CSS', 'JavaScript', 'Three.js'],
          liveUrl: 'https://jano-consulting.vercel.app/',
        },
        {
          id: 'zari-logistica',
          title: 'Servicios Logísticos ZARI',
          subtitle: 'Operación y Logística Internacional',
          category: 'Logística Internacional',
          description:
            'Plataforma informativa de servicios aduanales y transporte internacional diseñada para clarificar oferta operativa y captar prospectos.',
          highlights: [
            'Presentación estructurada de rutas y servicios logísticos',
            'Optimización de velocidad y lectura en móvil',
          ],
          stack: ['HTML', 'CSS', 'JavaScript'],
          liveUrl: 'https://logisticoszari.vercel.app/',
        },
        {
          id: 'powergoms',
          title: 'PowerGoms México',
          subtitle: 'Sitio Digital para Marca de Consumo',
          category: 'Marca de Consumo',
          description:
            'Landing comercial moderna orientada a exhibición de producto, identidad visual dinámica y contacto comercial.',
          highlights: [
            'Interfaz modular en React y TypeScript',
            'Diseño adaptable enfocado en presentación de marca',
          ],
          stack: ['React', 'TypeScript', 'Tailwind CSS'],
          liveUrl: 'https://powergoms-mx.vercel.app/',
        },
      ],
    },
    {
      id: 'lucky-track',
      title: 'Lucky Track',
      subtitle: 'Sistema de Control de Asistencia con QR Dinámico',
      category: 'Ingeniería de Software · Full-Stack & Testing',
      description:
        'Plataforma web de registro de asistencia laboral mediante códigos QR dinámicos rotativos diseñados para evitar suplantación de identidad. Incluye validación en tiempo real y una suite de 32 pruebas unitarias automatizadas con Jest.',
      highlights: [
        'QR rotativo anti-suplantación con validación en tiempo real',
        '32 pruebas unitarias automatizadas con Jest',
      ],
      stack: ['Node.js', 'Express', 'SQLite', 'HTML/CSS', 'Jest'],
      repoUrl: 'https://github.com/mailunt',
    },
  ],

  services: [
    {
      id: 'landing-pages',
      title: 'Landing Pages & Desarrollo Web',
      description:
        'Sitios de presentación rápidos y aplicaciones web construidas alrededor de los procesos reales de tu negocio o marca personal.',
      icon: 'layout',
    },
    {
      id: 'digitalizacion',
      title: 'Automatización & Digitalización (QR / IA)',
      description:
        'Conexión de herramientas para eliminar tareas manuales, menús digitales QR/NFC y optimización de perfiles en Google Maps.',
      icon: 'qr',
    },
    {
      id: 'soporte',
      title: 'Soluciones a Medida & Soporte TI',
      description:
        'Software específico cuando ninguna herramienta comercial cubre tu operación, además de mantenimiento y optimización de sistemas.',
      icon: 'wrench',
    },
  ],

  processSteps: [
    {
      step: '01',
      title: 'Descubrimiento',
      description:
        'Revisamos tu operación para detectar dónde se pierde tiempo y qué conviene resolver primero.',
    },
    {
      step: '02',
      title: 'Diseño',
      description:
        'Definimos alcance, arquitectura y costo antes de empezar a programar, para avanzar con claridad.',
    },
    {
      step: '03',
      title: 'Desarrollo',
      description:
        'Construimos mediante entregas semanales funcionales para revisar avances y ajustar el rumbo a tiempo.',
    },
    {
      step: '04',
      title: 'Lanzamiento',
      description:
        'Publicamos en producción, monitoreamos con usuarios reales y damos mantenimiento continuo.',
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
