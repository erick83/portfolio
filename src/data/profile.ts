import type { Locale } from './i18n';

export interface ExperienceItem {
  id: string;
  company: string;
  url?: string;
  location: Record<Locale, string>;
  role: Record<Locale, string>;
  period: Record<Locale, string>;
  current?: boolean;
  highlights: Record<Locale, string[]>;
  stack: string[];
}

export interface SkillGroup {
  category: Record<Locale, string>;
  items: string[];
}

export const profile = {
  name: 'Erick López',
  location: 'Punto Fijo, Falcón, Venezuela',
  email: 'erick83@gmail.com',
  linkedin: 'https://www.linkedin.com/in/erick83',
  github: 'https://github.com/erick83',
  cvUrl: '/Erick-Lopez-CV.pdf',
  summary: {
    en: 'Senior Full-Stack Engineer with 8+ years of commercial software engineering experience and a 16+ year foundation in enterprise systems and technical leadership. Specialized in architecting, scaling, and maintaining mission-critical B2B SaaS, telematics, logistics, and multi-tenant cloud ecosystems across AWS & Azure.',
    es: 'Ingeniero Full-Stack Senior con más de 8 años de experiencia comercial y una base de 16+ años en sistemas empresariales y liderazgo técnico. Especializado en diseñar, escalar y mantener ecosistemas B2B SaaS críticos, telemática, logística y plataformas cloud multi-tenant en AWS y Azure.',
  },
  education: {
    degree: 'T.S.U. en Informática',
    subtitle: {
      en: 'Associate Degree in Computer Science',
      es: 'Técnico Superior Universitario en Informática',
    },
    institution: 'Instituto Universitario de Tecnología José Leonardo Chirino (IUTJLCH)',
    location: 'Punto Fijo, Venezuela',
  },
  certifications: [
    {
      name: 'EF SET English Certificate 60/100',
      detail: {
        en: 'B2 Upper Intermediate — Professional working & technical proficiency',
        es: 'B2 Intermedio Alto — Competencia técnica y profesional',
      },
    },
    {
      name: 'SAP HR Certified Consultant',
      detail: {
        en: 'SAP Enterprise Systems — Human Capital Management & Organizational Structure',
        es: 'Sistemas Empresariales SAP — Gestión de Capital Humano y Estructura Organizacional',
      },
    },
  ],
  languages: [
    {
      name: { en: 'Spanish', es: 'Español' },
      level: { en: 'Native Proficiency', es: 'Nativo' },
    },
    {
      name: { en: 'English', es: 'Inglés' },
      level: { en: 'Professional Working (B2)', es: 'Profesional Técnico (B2)' },
    },
  ],
  methodologies: [
    'Agile / Scrum',
    'Domain-Driven Design',
    'Clean Architecture',
    'CI/CD',
    'Distributed Remote Teams',
    'Technical Mentorship',
  ],
  skills: [
    {
      category: { en: 'Languages & Core', es: 'Lenguajes y Core' },
      items: ['TypeScript', 'JavaScript (ES6+)', 'Go', 'Rust (Tauri)', 'PHP', 'Python', 'SQL', 'HTML5', 'CSS3'],
    },
    {
      category: { en: 'Backend & APIs', es: 'Backend y APIs' },
      items: ['Node.js', 'NestJS', 'Express', 'Go (chi, pgx, sqlc)', 'PHP (Laravel)', 'Clean Architecture', 'REST', 'WebSockets'],
    },
    {
      category: { en: 'Frontend', es: 'Frontend' },
      items: ['Angular (Signals, Standalone)', 'React 19', 'Next.js', 'Astro', 'Vue 3 / Nuxt', 'SvelteKit', 'Tailwind CSS'],
    },
    {
      category: { en: 'Databases & Caching', es: 'Bases de Datos y Caché' },
      items: ['PostgreSQL', 'PostGIS', 'SQLite WAL', 'Dexie / IndexedDB', 'MS SQL Server', 'MySQL', 'MongoDB', 'Redis / Valkey'],
    },
    {
      category: { en: 'Cloud & DevOps', es: 'Cloud y DevOps' },
      items: ['AWS (ECS Fargate, CDK, Lambda, Cognito)', 'Azure (AD B2C, Queues)', 'Docker', 'Kubernetes (Kustomize)', 'CI/CD', 'Cloudflare Workers'],
    },
    {
      category: { en: 'Mobile & Specialized', es: 'Móvil y Especialidades' },
      items: ['React Native (Expo)', 'Tauri v2', 'GIS (Mapbox, Leaflet, Google Maps, ArcGIS)', 'RBAC / RLS', 'Ed25519 / RFC 3161'],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      id: 'copefrut',
      company: 'Develative (Client: Copefrut)',
      location: { en: 'Chile (Remote)', es: 'Chile (Remoto)' },
      role: {
        en: 'Senior Full-Stack Engineer',
        es: 'Ingeniero Full-Stack Senior',
      },
      period: { en: 'Aug 2025 – Nov 2026', es: 'Ago 2025 – Nov 2026' },
      highlights: {
        en: [
          'Maintained and evolved an enterprise ecosystem of 4 integrated applications supporting commercial fruit export operations across web, backend microservices, and mobile.',
          'Implemented Clean Architecture REST APIs in Node.js/TypeScript with SQL Server, asynchronous Puppeteer PDF processing via Azure Queues, and automated WhatsApp Business API alerts.',
          'Scaled a React Native (Expo) app with offline-first Redux persistence, GPS-tracked field visits, media capture, deep linking, and Azure AD B2C SSO (OAuth2 + PKCE).',
        ],
        es: [
          'Mantuve y evolucioné un ecosistema empresarial de 4 aplicaciones integradas para operaciones comerciales de exportación frutícola en web, microservicios y móvil.',
          'Implementé APIs REST bajo Clean Architecture en Node.js/TypeScript con SQL Server, generación asíncrona de PDF con Puppeteer vía Azure Queues y alertas automáticas por WhatsApp Business API.',
          'Escalé una app React Native (Expo) con persistencia offline-first en Redux, visitas de campo con GPS, captura multimedia, deep linking y SSO vía Azure AD B2C (OAuth2 + PKCE).',
        ],
      },
      stack: ['Node.js', 'TypeScript', 'Clean Architecture', 'SQL Server', 'Azure Queues', 'React Native (Expo)', 'Azure AD B2C'],
    },
    {
      id: 'fleetr',
      company: 'Fleetr Fleet Management Solutions',
      url: 'https://fleetr.com',
      location: { en: 'Remote', es: 'Remoto' },
      role: {
        en: 'Senior Full-Stack Engineer / Frontend Specialist',
        es: 'Ingeniero Full-Stack Senior / Especialista Frontend',
      },
      period: { en: 'Mar 2023 – Nov 2026', es: 'Mar 2023 – Nov 2026' },
      highlights: {
        en: [
          'Engineered the flagship vehicle & driver GPS tracking application in Angular 21 integrating Leaflet, Mapbox, Google Maps, and ArcGIS with clustering, geofences, and trip replay.',
          'Optimized spatial rendering with Angular OnPush change detection and smoothed marker animations, reducing map render times by 60%.',
          'Architected a resilient Node.js/TypeScript WebSocket telemetry bridge with auto-reconnection deployed to AWS ECS Fargate via AWS CDK.',
          'Built a multi-tenant reseller portal (React 19, TypeScript, Vite) with granular RBAC, billing, and API console, plus a standalone Angular onboarding app (Signals, Zod).',
        ],
        es: [
          'Desarrollé la aplicación principal de rastreo GPS de vehículos y conductores en Angular 21 integrando Leaflet, Mapbox, Google Maps y ArcGIS con clustering, geocercas y reproducción de recorridos.',
          'Optimicé el renderizado espacial usando Angular OnPush y animaciones suavizadas, reduciendo tiempos de renderizado de mapas en un 60%.',
          'Arquitecté un puente WebSocket resiliente en Node.js/TypeScript con reconexión automática desplegado en AWS ECS Fargate vía AWS CDK.',
          'Construí un portal multi-tenant para resellers (React 19, TypeScript, Vite) con RBAC granular, facturación y consola API, más una app Angular de onboarding (Signals, Zod).',
        ],
      },
      stack: ['Angular 21', 'React 19', 'TypeScript', 'Node.js', 'WebSockets', 'Mapbox / Leaflet', 'AWS ECS / CDK'],
    },
    {
      id: 'jooycar',
      company: 'Jooycar',
      url: 'https://jooycar.com/',
      location: { en: 'Chile (Remote)', es: 'Chile (Remoto)' },
      role: {
        en: 'Technical Lead · Frontend Developer',
        es: 'Technical Lead · Desarrollador Frontend',
      },
      period: { en: 'Nov 2021 – Mar 2023', es: 'Nov 2021 – Mar 2023' },
      highlights: {
        en: [
          'As Technical Lead (Jul 2022 – Mar 2023), led cross-cutting foundational engineering squads, designed reusable TypeScript Web Components, and centralized identity with Amazon Cognito & AWS Lambda.',
          'As Frontend Developer (Nov 2021 – Jul 2022), built Angular fleet monitoring platforms with driver coaching and geofences, plus Vue 3 / Nuxt Usage-Based Insurance (UBI) tools.',
        ],
        es: [
          'Como Technical Lead (Jul 2022 – Mar 2023), lideré squads transversales, diseñé Web Components reutilizables en TypeScript y centralicé identidad/sesiones con Amazon Cognito y AWS Lambda.',
          'Como Frontend Developer (Nov 2021 – Jul 2022), desarrollé plataformas de monitoreo de flotas en Angular y herramientas UBI de seguros en Vue 3 / Nuxt.',
        ],
      },
      stack: ['TypeScript', 'Web Components', 'Angular', 'Vue 3 / Nuxt', 'AWS Cognito', 'AWS Lambda'],
    },
    {
      id: 'rouse',
      company: 'Develative (Client: Rouse Services)',
      location: { en: 'Remote', es: 'Remoto' },
      role: { en: 'Frontend Developer', es: 'Desarrollador Frontend' },
      period: { en: 'Nov 2020 – Jan 2021', es: 'Nov 2020 – Ene 2021' },
      highlights: {
        en: [
          'Developed enterprise React interfaces for construction equipment market intelligence (Appraisals, Fleet Manager, Rental Benchmarking) with high-density data tables and live market APIs.',
        ],
        es: [
          'Desarrollé interfaces empresariales en React para inteligencia de mercado de maquinaria de construcción con tablas de alta densidad y gráficos interactivos conectados a APIs en vivo.',
        ],
      },
      stack: ['React', 'TypeScript', 'Data Visualization', 'REST APIs'],
    },
    {
      id: 'routing-solutions',
      company: 'Routing Solutions & Consulting',
      location: { en: 'Remote', es: 'Remoto' },
      role: { en: 'Full-Stack Developer', es: 'Desarrollador Full-Stack' },
      period: { en: 'Jan 2020 – Sep 2020', es: 'Ene 2020 – Sep 2020' },
      highlights: {
        en: [
          'Built transport route optimization platforms with Angular mapping and NestJS REST APIs backed by PostgreSQL/PostGIS spatial queries and PM2 orchestration.',
        ],
        es: [
          'Construí plataformas de optimización de rutas de transporte con mapas en Angular, APIs REST en NestJS, consultas espaciales PostgreSQL/PostGIS y orquestación con PM2.',
        ],
      },
      stack: ['Angular', 'NestJS', 'TypeScript', 'PostgreSQL', 'PostGIS', 'PM2'],
    },
    {
      id: 'yachtlife',
      company: 'Develative (Client: YachtLife)',
      location: { en: 'Remote / Argentina', es: 'Remoto / Argentina' },
      role: { en: 'Frontend Developer', es: 'Desarrollador Frontend' },
      period: { en: 'Mar 2018 – Oct 2019', es: 'Mar 2018 – Oct 2019' },
      highlights: {
        en: [
          'Engineered high-conversion React and Next.js interfaces for a global luxury yacht charter platform with dynamic filtering, responsive galleries, Core Web Vitals optimization, and SEO.',
        ],
        es: [
          'Desarrollé interfaces de alta conversión en React y Next.js para una plataforma global de charter de yates de lujo, optimizando filtrado dinámico, Core Web Vitals y SEO.',
        ],
      },
      stack: ['React', 'Next.js', 'SEO', 'Core Web Vitals'],
    },
    {
      id: 'pdvsa',
      company: 'PDVSA Petróleos de Venezuela S.A.',
      location: { en: 'Punto Fijo, Venezuela', es: 'Punto Fijo, Venezuela' },
      role: {
        en: 'Senior Full-Stack Engineer · SAP HR Planner',
        es: 'Ingeniero Full-Stack Senior · Planificador SAP HR',
      },
      period: { en: 'Mar 2005 – Dec 2021', es: 'Mar 2005 – Dic 2021' },
      highlights: {
        en: [
          'As Senior Full-Stack Engineer / Systems Analyst (May 2016 – Dec 2021), built mission-critical enterprise HR systems using PHP (Laravel) and optimized PostgreSQL schemas.',
          'Earlier (Mar 2005 – Jun 2016), governed corporate organizational structures in SAP HR and delivered workforce forecasting and attrition analytics for executive leadership.',
        ],
        es: [
          'Como Ingeniero Full-Stack Senior / Analista de Sistemas (May 2016 – Dic 2021), construí sistemas empresariales críticos de RR. HH. en PHP (Laravel) y PostgreSQL optimizado.',
          'Previamente (Mar 2005 – Jun 2016), administré estructuras organizacionales en SAP HR y elaboré modelos de pronóstico de plantilla y análisis de rotación.',
        ],
      },
      stack: ['PHP (Laravel)', 'PostgreSQL', 'SAP HR', 'Enterprise Systems'],
    },
  ] as ExperienceItem[],
};
