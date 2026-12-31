import type { Milestone } from '../../domain/entities/Milestone';
import type { Profile } from '../../domain/entities/Profile';
import type { Project } from '../../domain/entities/Project';

export const profileData: Profile = {
  fullName: 'Carlos Andrés Acosta Yances',
  shortName: 'Carlos Acosta',
  role: 'Ingeniero de Sistemas | Backend & Full-Stack Developer',
  tagline:
    'Diseñando y desplegando sistemas SaaS, APIs asíncronas y arquitectura limpia en producción.',
  bio: 'Ingeniero de Software Backend y Full-Stack con más de 2 años de experiencia diseñando y desplegando sistemas SaaS en producción con Python (FastAPI), React, TypeScript y PostgreSQL. Cofundador y CTO de CrediTrack (aprobada en Google Play Store), con ownership en arquitectura, CI/CD y testing automatizado.',
  location: 'Montería, Colombia',
  availability: 'Disponible para roles Backend & Full-Stack',
  // Colocar CV_CARLOS_2.pdf en public/
  resumeUrl: '/CV_CARLOS_2.pdf',
  socials: [
    {
      label: 'GitHub',
      url: 'https://github.com/acostasssssssss',
      icon: 'github',
    },
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/carlos-andres-acosta-yances-33659421b',
      icon: 'linkedin',
    },
    {
      label: 'Email',
      url: 'mailto:acostayancescarlosandres6@gmail.com',
      icon: 'mail',
    },
    {
      label: 'CV',
      url: '/CV_CARLOS_2.pdf',
      icon: 'file',
    },
  ],
  metrics: [
    { value: '+2 años', label: 'Sistemas SaaS en producción' },
    { value: '338', label: 'Pruebas automatizadas (Pytest)' },
    { value: 'Play Store', label: 'App móvil aprobada' },
    { value: '-45%', label: 'Tiempos operativos con Python' },
  ],
  skillGroups: [
    {
      category: 'Backend & Arquitectura',
      items: [
        'Python',
        'FastAPI',
        'SQLAlchemy',
        'Alembic',
        'WebSockets',
        'Clean Architecture',
        'JWT',
        'Node.js',
      ],
    },
    {
      category: 'Frontend & Mobile',
      items: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Vite',
        'Flutter (Offline-First / Drift)',
      ],
    },
    {
      category: 'Datos & DevOps',
      items: [
        'PostgreSQL',
        'Redis',
        'Docker',
        'Linux VPS',
        'GitHub Actions (CI/CD)',
        'Pytest',
      ],
    },
    {
      category: 'IA & Productividad',
      items: [
        'Integración LLMs',
        'Tool Calling',
        'MCP',
        'Tavily API',
        'Agentes CLI',
      ],
    },
  ],
  education: {
    degree: 'Ingeniería de Sistemas',
    institution: 'Universidad del Sinú - Elías Bechara Zainúm',
    period: '2018 - 2024',
  },
  certifications: [
    'Diplomado en Fullstack Developer — Universidad del Sinú (2022)',
    'Testing y Quality Assurance (NEORIS) — Universidad del Sinú (2022)',
  ],
  languages: ['Español (Nativo)', 'Inglés (Intermedio / Avanzado B2)'],
};

export const projectsData: Project[] = [
  {
    id: 'creditrack',
    index: '01',
    title: 'CrediTrack',
    category: 'Full-Stack',
    shortDescription:
      'Plataforma SaaS B2B multi-tenant de microcréditos y cobranza en terreno con app móvil Offline-First en Google Play.',
    fullDescription:
      'Plataforma SaaS B2B de misión crítica para microfinancieras y equipos de cobranza en campo. Digitaliza administración de cartera, liquidación de cuotas, recibos digitales por Magic Links y sincronización de pagos bajo red nula o intermitente (Offline-First).',
    architectureHighlights: [
      'API REST asíncrona en FastAPI + PostgreSQL (Asyncpg) con aislamiento multi-tenant, JWT y colas idempotentes.',
      'App móvil Offline-First en Flutter + Drift/SQLite ejecutada en Dart Isolates a 60 FPS, aprobada en Google Play Store.',
      'Panel web en React + Tailwind (Bento Grid), migraciones con Alembic, CI/CD en GitHub Actions y 338 pruebas en Pytest.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'React',
      'Tailwind CSS',
      'Flutter',
      'Drift / SQLite',
      'Docker',
      'Pytest',
      'GitHub Actions',
    ],
    metrics: [
      { label: 'Pruebas Pytest', value: '338' },
      { label: 'Arquitectura', value: 'Multi-Tenant' },
      { label: 'App Móvil', value: 'Google Play' },
    ],
    repos: [
      {
        label: 'Ver Showcase',
        url: 'https://github.com/acostasssssssss/CrediTrack-Showcase',
      },
    ],
    demoUrl: 'https://creditrack.online/landing',
    privacyNote:
      'Código fuente privado por propiedad intelectual. El repositorio público presenta la arquitectura, flujos y capturas con datos ficticios.',
    accentColor: '#10B981',
    year: '2026',
  },
  {
    id: 'genesis',
    index: '02',
    title: 'GÉNESIS',
    category: 'Systems',
    shortDescription:
      'Asistente de IA modular en tiempo real con Clean Architecture verificada por AST, MCP multi-cuenta y voz.',
    fullDescription:
      'Backend conversacional y agente modular en tiempo real (modos Local-First y Cloud) con FastAPI, WebSockets, integración MCP multi-cuenta (Gmail y GitHub), memoria selectiva por relevancia en Python puro, telemetría TPM en vivo y pipeline de voz (Whisper STT + ElevenLabs/Edge-TTS + Vosk).',
    architectureHighlights: [
      'Clean Architecture verificada automáticamente por AST (0 imports externos en domain y application).',
      'SkillRouter dinámico que reduce un turno de 22+ tools a 8 activas, con cadena de fallback multi-modelo ante HTTP 429/400.',
      'Motor de memoria selectiva por relevancia (< 2 ms), guards deterministas de seguridad y 120 pruebas unitarias aisladas.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'WebSockets',
      'MCP',
      'PostgreSQL',
      'SQLAlchemy',
      'React',
      'TypeScript',
      'Groq / Whisper',
      'Alembic',
    ],
    metrics: [
      { label: 'Tests Unitarios', value: '120' },
      { label: 'Memoria Selectiva', value: '< 2 ms' },
      { label: 'Pureza Capas', value: '0 Violaciones AST' },
    ],
    repos: [
      {
        label: 'Frontend',
        url: 'https://github.com/acostasssssssss/GENESIS_FRONTEND',
      },
      {
        label: 'Backend',
        url: 'https://github.com/acostasssssssss/GENESIS_BACKEND',
      },
    ],
    privacyNote:
      'Despliegue en vivo restringido por contener datos personales. Explora las capturas reales del HUD 3D.',
    images: [
      {
        src: '/Vistas.png',
        alt: 'GÉNESIS — Vista general de la interfaz HUD 3D',
      },
      {
        src: '/vista2.png',
        alt: 'GÉNESIS — Interfaz HUD 3D con núcleo reactivo',
      },
      {
        src: '/vista3.png',
        alt: 'GÉNESIS — Vista detallada de telemetría e interacción',
      },
    ],
    accentColor: '#34D399',
    year: '2026',
  },
  {
    id: 'linkforge',
    index: '03',
    title: 'LinkForge',
    category: 'DevTools',
    shortDescription:
      'Acortador de URLs Open Source con slugs y destinos 100% editables, aislamiento Multi-Tenant, QR y analítica.',
    fullDescription:
      'API REST asíncrona con FastAPI, SQLAlchemy 2.0 y Neon PostgreSQL acompañada de frontend en React + TypeScript. Permite enlaces permanentes con cuenta JWT o modo libre (6 días), renombrado de slugs y cambio de destino sin perder métricas, generación de QR y auditoría histórica completa.',
    architectureHighlights: [
      'Modelos desacoplados (User, Destination, Slug, Click, SlugHistory, DestinationHistory) con trazabilidad completa.',
      'Autenticación PBKDF2-HMAC-SHA256 + JWT HS256 con aislamiento Multi-Tenant y modo libre mediante edit_token.',
      'Desplegado en producción (Render + Vercel + Neon Cloud) con Keep-Alive inteligente y documentación Swagger.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'PostgreSQL',
      'React',
      'TypeScript',
      'JWT',
      'Docker',
      'Render',
      'Vercel',
    ],
    metrics: [
      { label: 'Arquitectura', value: 'Async Clean' },
      { label: 'Auditoría', value: 'Historial 100%' },
      { label: 'Despliegue', value: 'Live Prod' },
    ],
    repos: [
      {
        label: 'Frontend',
        url: 'https://github.com/acostasssssssss/linkforge-frontend',
      },
      {
        label: 'Backend API',
        url: 'https://github.com/acostasssssssss/linkforge-api',
      },
    ],
    demoUrl: 'https://link-forge-frond-mkrj.vercel.app',
    images: [
      {
        src: '/cortalink.png',
        alt: 'LinkForge — Interfaz del acortador de enlaces y analítica',
      },
    ],
    accentColor: '#6EE7B7',
    year: '2025',
  },
  {
    id: 'syswatch',
    index: '04',
    title: 'SysWatch',
    category: 'Backend',
    shortDescription:
      'Plataforma SaaS de monitoreo de servidores VPS en tiempo real con agente ligero en Python, WebSockets y alertas en Telegram.',
    fullDescription:
      'Sistema de observabilidad en tiempo real para servidores Linux VPS compuesto por un agente ligero en Python (psutil) que transmite CPU, RAM, disco y red cada 5 segundos por WebSocket hacia un backend en FastAPI + PostgreSQL + Redis, con alertas automáticas en Telegram y dashboard en React + Recharts.',
    architectureHighlights: [
      'Streaming de telemetría por WebSockets cada 5s con heartbeat de 30s y persistencia en PostgreSQL + Redis.',
      'Agente ligero (< 20 MB RAM) instalable en un solo comando bash vía SSH sobre servidores Linux.',
      'Seguridad basada en JWT, API keys únicas por servidor y contraseñas hasheadas con Argon2.',
    ],
    techStack: [
      'Python',
      'FastAPI',
      'WebSockets',
      'PostgreSQL',
      'Redis',
      'Docker',
      'React',
      'Recharts',
      'psutil',
      'Telegram',
    ],
    metrics: [
      { label: 'Consumo Agente', value: '< 20 MB' },
      { label: 'Telemetría', value: 'Cada 5s' },
      { label: 'Arquitectura', value: '3 Repos' },
    ],
    repos: [
      {
        label: 'Ver Repositorio',
        url: 'https://github.com/acostasssssssss/syswatch',
      },
    ],
    images: [
      {
        src: '/dashboard.png',
        alt: 'SysWatch — Panel principal de monitoreo de servidores VPS',
      },
      {
        src: '/dasboard-3.png',
        alt: 'SysWatch — Métricas en tiempo real y estado del sistema',
      },
    ],
    accentColor: '#059669',
    year: '2025',
  },
];

export const milestonesData: Milestone[] = [
  {
    id: 'milestone-unisinu',
    order: 1,
    year: '2018 - 2024',
    title: 'Ingeniería de Sistemas',
    organization: 'Universidad del Sinú - Elías Bechara Zainúm · Montería',
    summary:
      'Formación profesional en Ingeniería de Sistemas complementada con diplomado en desarrollo Fullstack y certificación en Testing & QA con NEORIS.',
    highlights: [
      'Diplomado en Fullstack Developer — Universidad del Sinú (2022).',
      'Certificación en Testing y Quality Assurance (NEORIS) — Universidad del Sinú (2022).',
      'Inglés Intermedio / Avanzado (B2) y fundamentos sólidos en arquitectura de software y bases de datos.',
    ],
    technologies: ['Python', 'Java', 'SQL', 'HTML5', 'CSS3', 'Testing QA'],
  },
  {
    id: 'milestone-gateway',
    order: 2,
    year: 'Jun - Dic 2023',
    title: 'Practicante de Desarrollo de Software',
    organization: 'Gateway · Montería',
    summary:
      'Desarrollo y mantenimiento de aplicaciones web con diseño responsive y ejecución de pruebas funcionales en ambientes de producción.',
    highlights: [
      'Desarrollo y mantenimiento de páginas web aplicando buenas prácticas de maquetación y diseño responsive.',
      'Testing funcional en ambientes de producción, identificando y reportando incidencias antes y después de cada lanzamiento.',
      'Apoyo al equipo en corrección de errores y mejoras evolutivas sobre aplicaciones existentes.',
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3', 'Testing Funcional', 'Git'],
  },
  {
    id: 'milestone-medicina-integral',
    order: 3,
    year: 'Jul 2024 - Dic 2025',
    title: 'Analista de Pruebas y Automatización',
    organization: 'Medicina Integral · Sector Salud',
    summary:
      'Automatización de procesos operativos en Python, aseguramiento de calidad en sistemas críticos del sector salud y gestión de despliegues.',
    highlights: [
      'Diseño e implementación de scripts en Python que redujeron los tiempos de ejecución operativa en un 45%.',
      'Pruebas funcionales y de regresión sobre sistemas internos críticos antes de cada salida a producción.',
      'Gestión de despliegues en servidores de producción vía SFTP y documentación de casos de prueba e incidencias.',
    ],
    technologies: ['Python', 'Automatización', 'QA & Regresión', 'SFTP', 'Linux'],
    metrics: [
      { label: 'Reducción Tiempos', value: '-45%' },
      { label: 'Sector', value: 'Salud Crítico' },
    ],
  },
  {
    id: 'milestone-open-source',
    order: 4,
    year: '2025 - 2026',
    title: 'Ecosistema Open Source & Sistemas',
    organization: 'GÉNESIS · SysWatch · LinkForge',
    summary:
      'Diseño, arquitectura y despliegue en producción de proyectos propios orientados a agentes de IA, observabilidad de servidores y APIs multi-tenant.',
    highlights: [
      'GÉNESIS: Asistente modular con Clean Architecture verificada por AST, MCP multi-cuenta y 120 tests.',
      'SysWatch: Monitoreo VPS en tiempo real con WebSockets, Redis, agente ligero y alertas en Telegram.',
      'LinkForge: Acortador multi-tenant asíncrono desplegado en Render, Vercel y Neon PostgreSQL.',
    ],
    technologies: ['FastAPI', 'PostgreSQL', 'Redis', 'WebSockets', 'MCP', 'Docker', 'React'],
  },
  {
    id: 'milestone-creditrack',
    order: 5,
    year: 'Jun 2026 - Actualidad',
    title: 'Co-founder & CTO',
    organization: 'CrediTrack · Plataforma SaaS B2B',
    summary:
      'Ownership técnico completo de una plataforma SaaS multi-tenant para microcréditos, control de rutas y cobranza en campo.',
    highlights: [
      'API REST asíncrona en FastAPI y PostgreSQL con aislamiento multi-tenant, JWT, idempotencia y Alembic.',
      'Panel web en React + Tailwind y app móvil Offline-First en Flutter (Drift) aprobada en Google Play Store.',
      'Pipelines CI/CD en GitHub Actions, 338 pruebas automatizadas en Pytest y alertas operativas con Telegram.',
    ],
    technologies: [
      'FastAPI',
      'PostgreSQL',
      'React',
      'Flutter',
      'Drift',
      'Alembic',
      'Pytest',
      'GitHub Actions',
    ],
    metrics: [
      { label: 'Suite Pytest', value: '338 Tests' },
      { label: 'App Móvil', value: 'Play Store' },
    ],
  },
];
