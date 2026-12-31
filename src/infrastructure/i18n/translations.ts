export type Locale = 'es' | 'en';

export interface UITranslations {
  nav: {
    projects: string;
    experience: string;
    about: string;
    contact: string;
    muteSound: string;
    unmuteSound: string;
    switchLanguage: string;
  };
  controls: {
    galleryHint: string;
    timelineHint: string;
    mobileHint: string;
    prev: string;
    next: string;
  };
  cards3d: {
    explore: string;
    focus: string;
    viewDetail: string;
  };
  projectModal: {
    architecture: string;
    stack: string;
    liveSite: string;
    close: string;
  };
  milestoneModal: {
    highlights: string;
    technologies: string;
    close: string;
  };
  about: {
    downloadCv: string;
    goToContact: string;
    techStack: string;
    education: string;
    languages: string;
  };
  contact: {
    title: string;
    subtitle: string;
    copy: string;
    copied: string;
    sendEmail: string;
    downloadCv: string;
    channels: string;
    linkedinSub: string;
    githubSub: string;
    timezone: string;
  };
}

export const UI_TRANSLATIONS: Record<Locale, UITranslations> = {
  es: {
    nav: {
      projects: 'PROYECTOS',
      experience: 'EXPERIENCIA',
      about: 'SOBRE MÍ',
      contact: 'CONTACTO',
      muteSound: 'Silenciar sonido',
      unmuteSound: 'Activar sonido',
      switchLanguage: 'Cambiar a inglés',
    },
    controls: {
      galleryHint: 'SCROLL O FLECHAS · EXPLORA LOS PROYECTOS',
      timelineHint: 'SCROLL O FLECHAS · RECORRE LA LÍNEA DE TIEMPO',
      mobileHint: 'DESLIZA · EXPLORA',
      prev: 'PREV',
      next: 'NEXT',
    },
    cards3d: {
      explore: 'EXPLORAR →',
      focus: 'ENFOCAR →',
      viewDetail: 'VER DETALLE →',
    },
    projectModal: {
      architecture: 'Arquitectura y destacados',
      stack: 'Stack tecnológico',
      liveSite: 'Ver página en vivo',
      close: 'Cerrar modal',
    },
    milestoneModal: {
      highlights: 'Logros clave',
      technologies: 'Tecnologías',
      close: 'Cerrar modal',
    },
    about: {
      downloadCv: 'Descargar CV',
      goToContact: 'Ir a Contacto →',
      techStack: 'STACK TÉCNICO',
      education: 'FORMACIÓN',
      languages: 'IDIOMAS',
    },
    contact: {
      title: 'Construyamos algo sólido',
      subtitle:
        'Disponible para oportunidades remotas en desarrollo Backend, Full-Stack y arquitectura de software. Respuesta rápida por correo o LinkedIn.',
      copy: 'Copiar',
      copied: '¡Copiado!',
      sendEmail: 'Enviar correo',
      downloadCv: 'Descargar CV',
      channels: 'CANALES',
      linkedinSub: 'Perfil profesional y experiencia',
      githubSub: '@acostasssssssss · Repositorios',
      timezone: 'Zona horaria: UTC-5 (Colombia)',
    },
  },
  en: {
    nav: {
      projects: 'PROJECTS',
      experience: 'EXPERIENCE',
      about: 'ABOUT',
      contact: 'CONTACT',
      muteSound: 'Mute sound',
      unmuteSound: 'Unmute sound',
      switchLanguage: 'Switch to Spanish',
    },
    controls: {
      galleryHint: 'SCROLL OR ARROWS · EXPLORE PROJECTS',
      timelineHint: 'SCROLL OR ARROWS · EXPLORE TIMELINE',
      mobileHint: 'SWIPE · EXPLORE',
      prev: 'PREV',
      next: 'NEXT',
    },
    cards3d: {
      explore: 'EXPLORE →',
      focus: 'FOCUS →',
      viewDetail: 'VIEW DETAILS →',
    },
    projectModal: {
      architecture: 'Architecture & Highlights',
      stack: 'Tech Stack',
      liveSite: 'View live site',
      close: 'Close modal',
    },
    milestoneModal: {
      highlights: 'Key Highlights',
      technologies: 'Technologies',
      close: 'Close modal',
    },
    about: {
      downloadCv: 'Download Resume',
      goToContact: 'Contact Me →',
      techStack: 'TECH STACK',
      education: 'EDUCATION',
      languages: 'LANGUAGES',
    },
    contact: {
      title: "Let's build something solid",
      subtitle:
        'Available for remote Backend, Full-Stack, and software architecture opportunities. Fast response via email or LinkedIn.',
      copy: 'Copy',
      copied: 'Copied!',
      sendEmail: 'Send email',
      downloadCv: 'Download Resume',
      channels: 'CHANNELS',
      linkedinSub: 'Professional profile & experience',
      githubSub: '@acostasssssssss · Repositories',
      timezone: 'Timezone: UTC-5 (Colombia)',
    },
  },
};
