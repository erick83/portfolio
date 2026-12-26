export type Locale = 'en' | 'es';

export interface NavLabels {
  projects: string;
  experience: string;
  stack: string;
  contact: string;
  downloadCv: string;
  sysTag: string;
}

export interface Translations {
  langLabel: string;
  metaTitle: string;
  metaDescription: string;
  nav: NavLabels;
  hero: {
    role: string;
    facts: string;
    specLine1: string;
    specLine2: string;
    specLine3: string;
    cta: string;
    indexTag: string;
    summary: string;
  };
  projects: {
    sectionTitle: string;
    sectionDesc: string;
    filterAll: string;
    filterOffline: string;
    filterRealtime: string;
    filterBi: string;
    filterPos: string;
    openCaseStudy: string;
    liveSite: string;
    privateRepo: string;
    demoRequest: string;
    screenshotBadge: string;
    diagramBadge: string;
    backToProjects: string;
    roleLabel: string;
    statusLabel: string;
    stackLabel: string;
    consolidationLabel: string;
    challengeTitle: string;
    topologyTitle: string;
    architectureTitle: string;
    decisionsTitle: string;
    guaranteesTitle: string;
    galleryTitle: string;
    diagramNote: string;
    prevProject: string;
    nextProject: string;
    requestWalkthrough: string;
    mailtoHint: string;
    walkthroughSubjectPrefix: string;
  };
  experience: {
    sectionTitle: string;
    sectionDesc: string;
    educationTitle: string;
    certificationsTitle: string;
    languagesTitle: string;
    methodologiesTitle: string;
    skillsTitle: string;
    skillsDesc: string;
  };
  contact: {
    sectionTitle: string;
    sectionDesc: string;
    copyEmail: string;
    copied: string;
    hiringCta: string;
    hiringSubject: string;
    demoCta: string;
    demoSubject: string;
    availabilityLabel: string;
    availabilityValue: string;
    locationLabel: string;
    responseLabel: string;
    responseValue: string;
    downloadCv: string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
}

export const translations: Record<Locale, Translations> = {
  en: {
    langLabel: 'English',
    metaTitle: 'Erick López — Senior Full-Stack Engineer & Technical Lead',
    metaDescription:
      'Portfolio of Erick López, Senior Full-Stack Engineer and Technical Lead. Featuring 6 consolidated BISync production applications and 16+ years of enterprise software engineering.',
    nav: {
      projects: 'Projects',
      experience: 'Experience',
      stack: 'Stack',
      contact: 'Contact',
      downloadCv: 'Download CV',
      sysTag: '[SYS // FULL-STACK ARCHITECT]',
    },
    hero: {
      role: 'Senior Full-Stack Engineer · Technical Lead',
      facts: '8+ yrs commercial  ·  16+ yrs enterprise  ·  Remote',
      specLine1: 'SPEC // 01-INDEX',
      specLine2: 'STACK // DISTRIBUTED · OFFLINE-FIRST',
      specLine3: 'STATUS // AVAILABLE FOR SENIOR & LEAD ROLES',
      cta: 'View Case Studies',
      indexTag: '[01–06]',
      summary:
        'Engineering high-availability distributed systems, offline-first architectures, low-latency transactional engines, and local-first clinical & retail SaaS.',
    },
    projects: {
      sectionTitle: 'Flagship Applications',
      sectionDesc:
        'Six consolidated production systems from the BISync suite — spanning clinical SaaS, local-first P2P retail POS, real-time logistics, multi-tenant BI, and operations.',
      filterAll: 'All Systems',
      filterOffline: 'Offline / Local-First',
      filterRealtime: 'Real-Time / GIS',
      filterBi: 'Data & Multi-Tenant',
      filterPos: 'POS & Commerce',
      openCaseStudy: 'Open Case Study',
      liveSite: 'Visit Live Site',
      privateRepo: 'Private Commercial Repo',
      demoRequest: 'Request Demo',
      screenshotBadge: 'Verified Screenshot',
      diagramBadge: 'Architecture Schematic',
      backToProjects: 'Back to Index',
      roleLabel: 'Role',
      statusLabel: 'Availability',
      stackLabel: 'Primary Stack',
      consolidationLabel: 'Consolidates',
      challengeTitle: 'Problem & Operational Context',
      topologyTitle: 'System Topology',
      architectureTitle: 'Architectural Overview',
      decisionsTitle: 'Key Engineering Decisions',
      guaranteesTitle: 'Technical Guarantees',
      galleryTitle: 'Production Screenshots',
      diagramNote:
        'System architecture schematic depicting real modules, data stores, and sync protocols documented in the repository.',
      prevProject: 'Previous System',
      nextProject: 'Next System',
      requestWalkthrough: 'Request Architecture Walkthrough',
      mailtoHint: 'Opens email client · erick83@gmail.com',
      walkthroughSubjectPrefix: 'Walkthrough / Demo Request',
    },
    experience: {
      sectionTitle: 'Corporate Experience',
      sectionDesc:
        '8+ years of commercial full-stack engineering and a 16+ year foundation in mission-critical enterprise systems and technical leadership.',
      educationTitle: 'Education',
      certificationsTitle: 'Certifications',
      languagesTitle: 'Languages',
      methodologiesTitle: 'Methodologies',
      skillsTitle: 'Core Competencies & Stack',
      skillsDesc: 'Categorized technologies applied across commercial SaaS, telematics, logistics, and local-first systems.',
    },
    contact: {
      sectionTitle: 'Direct Contact',
      sectionDesc:
        'Open to Senior Full-Stack Engineer and Technical Lead roles (remote, international), as well as architecture walkthroughs for any BISync system.',
      copyEmail: 'Copy Email',
      copied: 'Copied to clipboard',
      hiringCta: 'Email for Roles',
      hiringSubject: 'Senior Full-Stack / Tech Lead Opportunity — Erick López',
      demoCta: 'Request BISync Demo',
      demoSubject: 'Architecture Walkthrough / Demo Request — BISync Suite',
      availabilityLabel: 'AVAILABILITY',
      availabilityValue: 'Open to Remote Senior & Lead Roles',
      locationLabel: 'BASE LOCATION',
      responseLabel: 'CHANNELS',
      responseValue: 'Email · LinkedIn · GitHub',
      downloadCv: 'Download ATS CV (PDF)',
    },
    footer: {
      rights: 'Erick López — Senior Full-Stack Engineer & Technical Lead.',
      builtWith: 'Static build · Astro + React + Tailwind · EN / ES',
    },
  },
  es: {
    langLabel: 'Español',
    metaTitle: 'Erick López — Ingeniero Full-Stack Senior & Technical Lead',
    metaDescription:
      'Portafolio de Erick López, Ingeniero Full-Stack Senior y Technical Lead. Incluye 6 aplicaciones consolidadas de la suite BISync y más de 16 años en sistemas empresariales.',
    nav: {
      projects: 'Proyectos',
      experience: 'Experiencia',
      stack: 'Stack',
      contact: 'Contacto',
      downloadCv: 'Descargar CV',
      sysTag: '[SIS // ARQUITECTO FULL-STACK]',
    },
    hero: {
      role: 'Ingeniero Full-Stack Senior · Technical Lead',
      facts: '8+ años comercial  ·  16+ años enterprise  ·  Remoto',
      specLine1: 'SPEC // 01-ÍNDICE',
      specLine2: 'STACK // DISTRIBUIDO · OFFLINE-FIRST',
      specLine3: 'ESTADO // DISPONIBLE PARA ROLES SENIOR & LEAD',
      cta: 'Ver Casos de Estudio',
      indexTag: '[01–06]',
      summary:
        'Diseñando sistemas distribuidos de alta disponibilidad, arquitecturas offline-first, motores transaccionales de baja latencia y SaaS clínico y comercial local-first.',
    },
    projects: {
      sectionTitle: 'Aplicaciones Destacadas',
      sectionDesc:
        'Seis sistemas consolidados de la suite BISync — abarcando SaaS clínico, POS P2P local-first, logística en tiempo real, BI multi-tenant y operaciones.',
      filterAll: 'Todos los Sistemas',
      filterOffline: 'Offline / Local-First',
      filterRealtime: 'Tiempo Real / GIS',
      filterBi: 'Datos y Multi-Tenant',
      filterPos: 'POS y Comercio',
      openCaseStudy: 'Ver Caso de Estudio',
      liveSite: 'Visitar Sitio en Vivo',
      privateRepo: 'Repositorio Comercial Privado',
      demoRequest: 'Solicitar Demo',
      screenshotBadge: 'Captura Real',
      diagramBadge: 'Esquema Arquitectónico',
      backToProjects: 'Volver al Índice',
      roleLabel: 'Rol',
      statusLabel: 'Disponibilidad',
      stackLabel: 'Stack Principal',
      consolidationLabel: 'Consolida',
      challengeTitle: 'Problema y Contexto Operativo',
      topologyTitle: 'Topología del Sistema',
      architectureTitle: 'Resumen de Arquitectura',
      decisionsTitle: 'Decisiones Clave de Ingeniería',
      guaranteesTitle: 'Garantías Técnicas',
      galleryTitle: 'Capturas de Producción',
      diagramNote:
        'Esquema arquitectónico que representa los módulos reales, bases de datos y protocolos de sincronización documentados en el repositorio.',
      prevProject: 'Sistema Anterior',
      nextProject: 'Siguiente Sistema',
      requestWalkthrough: 'Solicitar Recorrido Técnico',
      mailtoHint: 'Abre tu cliente de correo · erick83@gmail.com',
      walkthroughSubjectPrefix: 'Solicitud de Recorrido / Demo',
    },
    experience: {
      sectionTitle: 'Experiencia Corporativa',
      sectionDesc:
        'Más de 8 años en ingeniería full-stack comercial y una base de 16+ años en sistemas empresariales críticos y liderazgo técnico.',
      educationTitle: 'Educación',
      certificationsTitle: 'Certificaciones',
      languagesTitle: 'Idiomas',
      methodologiesTitle: 'Metodologías',
      skillsTitle: 'Competencias y Stack',
      skillsDesc: 'Tecnologías categorizadas aplicadas en SaaS comercial, telemática, logística y sistemas local-first.',
    },
    contact: {
      sectionTitle: 'Contacto Directo',
      sectionDesc:
        'Disponible para roles Senior Full-Stack Engineer y Technical Lead (remoto internacional), así como recorridos técnicos de arquitectura de cualquier sistema BISync.',
      copyEmail: 'Copiar Correo',
      copied: 'Copiado al portapapeles',
      hiringCta: 'Escribir por Vacantes',
      hiringSubject: 'Oportunidad Senior Full-Stack / Tech Lead — Erick López',
      demoCta: 'Solicitar Demo BISync',
      demoSubject: 'Solicitud de Demo / Walkthrough Técnico — Suite BISync',
      availabilityLabel: 'DISPONIBILIDAD',
      availabilityValue: 'Abierto a Roles Remotos Senior y Lead',
      locationLabel: 'UBICACIÓN BASE',
      responseLabel: 'CANALES',
      responseValue: 'Correo · LinkedIn · GitHub',
      downloadCv: 'Descargar CV ATS (PDF)',
    },
    footer: {
      rights: 'Erick López — Ingeniero Full-Stack Senior & Technical Lead.',
      builtWith: 'Sitio estático · Astro + React + Tailwind · EN / ES',
    },
  },
};

export function getHomePath(locale: Locale): string {
  return locale === 'es' ? '/es/' : '/';
}

export function getProjectPath(locale: Locale, slug: string): string {
  return locale === 'es' ? `/es/projects/${slug}/` : `/projects/${slug}/`;
}

export function getAlternateLocalePath(currentPath: string, targetLocale: Locale): string {
  const normalized = currentPath.startsWith('/') ? currentPath : `/${currentPath}`;
  if (targetLocale === 'es') {
    if (normalized === '/es' || normalized.startsWith('/es/')) return normalized;
    return normalized === '/' ? '/es/' : `/es${normalized}`;
  }
  if (normalized === '/es' || normalized === '/es/') return '/';
  if (normalized.startsWith('/es/')) return normalized.slice(3) || '/';
  return normalized;
}
