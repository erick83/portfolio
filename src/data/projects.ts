import type { Locale } from './i18n';

export type ProjectCategory = 'offline' | 'realtime' | 'bi' | 'pos';

export type DiagramKind = 'medtrack' | 'rest-food' | 'telollevo' | 'bi-sync' | 'laundry';

export interface ProjectScreenshot {
  src: string;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
}

export interface ArchitecturalDecision {
  title: Record<Locale, string>;
  detail: Record<Locale, string>;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  tagline: Record<Locale, string>;
  summary: Record<Locale, string>;
  categories: ProjectCategory[];
  primaryStack: string;
  stack: string[];
  role: Record<Locale, string>;
  consolidates?: string[];
  liveUrl?: string;
  isPrivate: boolean;
  plateSrc?: string;
  screenshots?: {
    key: string;
    caption: Record<Locale, string>;
    alt: Record<Locale, string>;
  }[];
  diagramKind?: DiagramKind;
  challenge: Record<Locale, string>;
  architectureSummary: Record<Locale, string>;
  decisions: ArchitecturalDecision[];
  guarantees: Record<Locale, string[]>;
}

export const projects: ProjectItem[] = [
  {
    slug: 'medtrack',
    index: '01',
    title: 'MedTrack',
    tagline: {
      en: 'Offline-First Clinical SaaS',
      es: 'SaaS Clínico Offline-First',
    },
    summary: {
      en: 'Multi-tenant clinical management platform for independent physicians and clinics: scheduling, immutable records, lab ingestion, encrypted offline vault, and RFC 3161 timestamped PDF exports.',
      es: 'Plataforma clínica multi-tenant para médicos independientes y clínicas: agenda, historia clínica inmutable, recepción de laboratorios, bóveda offline cifrada y exportación PDF con anclaje RFC 3161.',
    },
    categories: ['offline'],
    primaryStack: 'Go 1.26 + React 19 + PostgreSQL RLS',
    stack: ['Go 1.26', 'chi', 'pgx/v5', 'sqlc', 'React 19', 'TypeScript', 'Vite 6', 'Dexie / IndexedDB', 'PostgreSQL 16 (RLS)', 'TOTP 2FA', 'RFC 3161'],
    role: {
      en: 'Creator & Lead Full-Stack Architect',
      es: 'Creador y Arquitecto Full-Stack Principal',
    },
    consolidates: ['health', 'medical-web', 'medical-clinica', 'odontologia'],
    liveUrl: 'https://medtrack.bisync.dev/',
    isPrivate: true,
    plateSrc: '/assets/plates/card-01-plate.png',
    diagramKind: 'medtrack',
    screenshots: [
      {
        key: 'medtrack-agenda',
        caption: {
          en: 'Verified production UI: clinical appointment agenda and daily consultation flow',
          es: 'Interfaz real de producción: agenda clínica de citas y flujo diario de consultas',
        },
        alt: {
          en: 'MedTrack clinical agenda interface',
          es: 'Interfaz de agenda clínica de MedTrack',
        },
      },
    ],
    challenge: {
      en: 'Independent physicians and small clinics in Venezuela frequently operate under intermittent internet connectivity while needing legally defensible, immutable clinical histories and fast appointment workflows.',
      es: 'Médicos independientes y clínicas pequeñas en Venezuela operan con conectividad intermitente, pero necesitan historias clínicas inmutables con validez documental y flujos ágiles de agenda y consulta.',
    },
    architectureSummary: {
      en: 'Go 1.26 REST backend (chi, pgx/v5, sqlc, bcrypt, TOTP 2FA) backed by PostgreSQL 16 with least-privilege roles and Row-Level Security (RLS) per tenant. Paired with an offline-first React 19 + Vite 6 PWA storing an encrypted local vault in Dexie/IndexedDB with outbox synchronization, plus dynamic PDF generation with RFC 3161 timestamping.',
      es: 'Backend REST en Go 1.26 (chi, pgx/v5, sqlc, bcrypt, TOTP 2FA) sobre PostgreSQL 16 con roles de mínimos privilegios y Row-Level Security (RLS) por tenant. Frontend React 19 + Vite 6 PWA offline-first con bóveda local cifrada en Dexie/IndexedDB y cola outbox, además de exportación PDF dinámica con anclaje temporal RFC 3161.',
    },
    decisions: [
      {
        title: { en: 'PostgreSQL Row-Level Security (RLS)', es: 'Row-Level Security (RLS) en PostgreSQL' },
        detail: {
          en: 'Enforces tenant and per-doctor isolation directly at the database engine layer alongside least-privilege SQL roles, eliminating accidental cross-tenant leaks.',
          es: 'Garantiza aislamiento por tenant y por médico directamente en el motor de base de datos junto con roles SQL de mínimos privilegios.',
        },
      },
      {
        title: { en: 'Encrypted Offline Vault & Outbox Sync', es: 'Bóveda Offline Cifrada y Cola Outbox' },
        detail: {
          en: 'Clinical entry, exam orders, and printable offline views continue operating during outages via Dexie/IndexedDB with background synchronization when connectivity returns.',
          es: 'Consultas, órdenes de examen y vistas imprimibles continúan operando sin conexión mediante Dexie/IndexedDB y sincronización automática en segundo plano.',
        },
      },
      {
        title: { en: 'RFC 3161 Timestamped Dynamic PDFs', es: 'PDFs Dinámicos con Sellado RFC 3161' },
        detail: {
          en: 'Generates clinical reports on the fly with cryptographic timestamping, avoiding bloated binary storage in the MVP while providing verifiable integrity.',
          es: 'Genera informes clínicos al vuelo con sellado temporal criptográfico, evitando almacenar binarios pesados en la base de datos del MVP.',
        },
      },
      {
        title: { en: 'Modular Clinical Specialties', es: 'Especialidades Clínicas Modulares' },
        detail: {
          en: 'Core general medicine expands cleanly into bariatric, internal medicine (HAS-BLED, NIHSS, MMSE, AHA PREVENT), pediatrics, gyneco-obstetrics, surgery, and cardiology.',
          es: 'El núcleo de consulta general se extiende modularmente a bariátrica, medicina interna (HAS-BLED, NIHSS, MMSE, AHA PREVENT), pediatría, gineco-obstetricia, cirugía y cardiología.',
        },
      },
    ],
    guarantees: {
      en: [
        'Multi-tenant RLS isolation with zero-trust DB roles',
        'Offline-first consultation workflow via encrypted IndexedDB vault',
        'RFC 3161 cryptographic timestamping on exported PDFs',
        'TOTP 2FA authentication and revocable single-use patient portal invites',
      ],
      es: [
        'Aislamiento multi-tenant RLS con roles de mínimos privilegios',
        'Flujo de consulta offline-first mediante bóveda cifrada en IndexedDB',
        'Sellado temporal criptográfico RFC 3161 en PDFs exportados',
        'Autenticación 2FA TOTP e invitaciones revocables de un solo uso para el portal de pacientes',
      ],
    },
  },
  {
    slug: 'bisync-pos',
    index: '02',
    title: 'Bisync POS & ERP',
    tagline: {
      en: 'Local-First P2P Dual-Currency POS',
      es: 'POS P2P Bimoneda Local-First',
    },
    summary: {
      en: 'Pure Local-First P2P Point of Sale and dual-currency (USD/VES) invoicing engine with zero central cloud business DB, built for Windows desktop (Rust/Tauri v2), Android tablets, and backoffice ERP.',
      es: 'Sistema de Punto de Venta (POS) y facturación bimoneda (USD/VES) con arquitectura Local-First P2P pura ($0 nube para datos de negocio), en Windows (Rust/Tauri v2), tablets Android y ERP backoffice.',
    },
    categories: ['offline', 'pos'],
    primaryStack: 'Rust/Tauri + React Native + SQLite WAL',
    stack: ['React Native (Expo SDK 52)', 'Rust (Tauri v2)', 'SQLite WAL (op-sqlite)', 'mDNS P2P Sync', 'UUIDv7', 'decimal.js', 'Go (Ed25519 CLI)', 'NSIS / MSI'],
    role: {
      en: 'Creator & Systems Architect',
      es: 'Creador y Arquitecto de Sistemas',
    },
    consolidates: ['simple-pos', 'pos-web', 'erp'],
    liveUrl: 'https://pos.bisync.dev',
    isPrivate: true,
    plateSrc: '/assets/plates/card-02-plate.png',
    screenshots: [
      {
        key: 'pos-caja',
        caption: {
          en: 'Touch-friendly dual-currency (USD / VES) checkout terminal',
          es: 'Terminal táctil de cobro y facturación bimoneda (USD / VES)',
        },
        alt: {
          en: 'Bisync POS checkout screen',
          es: 'Pantalla de caja de Bisync POS',
        },
      },
      {
        key: 'pos-inventario',
        caption: {
          en: 'Commutative Kardex inventory management and catalog lookup',
          es: 'Gestión de inventario por Kardex conmutativo y catálogo',
        },
        alt: {
          en: 'Bisync POS inventory management screen',
          es: 'Pantalla de inventario de Bisync POS',
        },
      },
    ],
    challenge: {
      en: 'Retail stores operating with unreliable internet and volatile dual-currency (USD/VES) pricing cannot depend on cloud-only POS backends or risk stock overwrites when multiple registers sync late.',
      es: 'Los comercios que operan con internet inestable y precios bimoneda (USD/VES) no pueden depender de un POS exclusivamente en la nube ni arriesgar sobrescritura de inventario entre cajas.',
    },
    architectureSummary: {
      en: 'Every register runs the full SQLite WAL relational engine locally via op-sqlite inside React Native (Expo SDK 52) and a Rust Tauri v2 Windows desktop wrapper (NSIS/MSI installers with hardware HWID). Registers discover peers over store Wi-Fi via mDNS (_cajapos._tcp) and exchange immutable UUIDv7 delta records directly, while an offline Go CLI issues Ed25519-signed commercial licenses.',
      es: 'Cada caja ejecuta el motor relacional SQLite WAL localmente mediante op-sqlite dentro de React Native (Expo SDK 52) y un wrapper de escritorio en Rust Tauri v2 (instaladores NSIS/MSI con HWID de hardware). Las terminales se descubren en el Wi-Fi local vía mDNS (_cajapos._tcp) e intercambian deltas inmutables UUIDv7 directamente, con un CLI offline en Go que firma licencias Ed25519.',
    },
    decisions: [
      {
        title: { en: 'Commutative Kardex Delta Ledger', es: 'Kardex Conmutativo por Deltas' },
        detail: {
          en: 'Registers never overwrite total stock counts. Every sale or restock appends an immutable signed delta (+10.0000, -1.0000) to stock_movements, ensuring conflict-free convergence across peers.',
          es: 'Ninguna caja sobrescribe el saldo total. Cada venta o entrada agrega un movimiento inmutable (+10.0000, -1.0000) en stock_movements, garantizando convergencia sin conflictos.',
        },
      },
      {
        title: { en: 'UUIDv7 & Fixed-Precision Arithmetic', es: 'UUIDv7 y Matemática de Precisión Fija' },
        detail: {
          en: 'Chronologically sortable UUIDv7 identifiers prevent offline collisions and B-Tree fragmentation. Native floats are forbidden; decimal.js maintains 4 internal decimals with ROUND_HALF_UP settlement.',
          es: 'Los identificadores UUIDv7 evitan colisiones offline y fragmentación de índices. Se prohíben flotantes nativos; decimal.js opera con 4 decimales internos y redondeo ROUND_HALF_UP.',
        },
      },
      {
        title: { en: 'Immutable BCV-Rate Invoicing', es: 'Facturación Inmutable con Tasa BCV' },
        detail: {
          en: 'Each finalized invoice freezes the applied official exchange rate, USD total, and VES equivalent permanently — never retroactively recalculated.',
          es: 'Cada factura congela permanentemente la tasa BCV aplicada, el monto en USD y su equivalente en VES sin recálculos retrospectivos.',
        },
      },
      {
        title: { en: 'Ed25519 Offline Licensing & Hardware ID', es: 'Licenciamiento Offline Ed25519 y HWID' },
        detail: {
          en: 'Rust extracts an immutable Windows HWID (SHA-256 of Motherboard UUID + CPU serial) while the app verifies Go-issued Ed25519 signatures strictly using an embedded public key.',
          es: 'Rust extrae un HWID inmutable en Windows (SHA-256 de placa base + CPU) y la app verifica firmas Ed25519 emitidas offline en Go usando solo la llave pública embebida.',
        },
      },
    ],
    guarantees: {
      en: [
        'Zero central cloud server required for daily store operations',
        'Conflict-free LAN peer sync over Wi-Fi mDNS (_cajapos._tcp)',
        'Deterministic 4-decimal monetary precision with zero float drift',
        'Touch-first UI (48×48 px minimum targets, 64 px checkout controls)',
      ],
      es: [
        'Cero dependencia de servidores en la nube para operar la tienda',
        'Sincronización LAN sin conflictos vía Wi-Fi mDNS (_cajapos._tcp)',
        'Precisión monetaria determinista de 4 decimales sin error de coma flotante',
        'Interfaz táctil (mínimo 48×48 px, 64 px en cobro y teclado numérico)',
      ],
    },
  },
  {
    slug: 'bisync-rest-food',
    index: '03',
    title: 'Bisync Rest & Food',
    tagline: {
      en: 'Hospitality POS & BOM Engine',
      es: 'POS para Restaurantes y Motor BOM',
    },
    summary: {
      en: 'Local-first P2P restaurant POS extending the Bisync engine with recipes (BOM), automatic ingredient stock explosion, modifiers/addons, kitchen orders, waste tracking, and dual-currency blind Z-closures.',
      es: 'POS P2P local-first para restaurantes que extiende el motor Bisync con recetas (BOM), explosión automática de insumos, modificadores/extras, comandas de cocina, mermas y cierres Z ciegos bimoneda.',
    },
    categories: ['offline', 'pos'],
    primaryStack: 'React Native + Rust/Tauri + BOM Engine',
    stack: ['React Native (Expo SDK 52)', 'Rust (Tauri v2)', 'SQLite WAL', 'mDNS P2P', 'Go (Ed25519)', 'Cloudflare Workers', 'PostgreSQL (License Portal)'],
    role: {
      en: 'Creator & Systems Architect',
      es: 'Creador y Arquitecto de Sistemas',
    },
    isPrivate: true,
    diagramKind: 'rest-food',
    challenge: {
      en: 'Food businesses need fast touch ordering with ingredient removals and paid addons, automated kitchen tickets, and accurate ingredient-level inventory deduction — all while remaining resilient offline.',
      es: 'Los negocios de alimentos requieren toma rápida de pedidos con ingredientes a remover y adicionales, impresión de comandas de cocina y descuento exacto por insumo sin depender de internet.',
    },
    architectureSummary: {
      en: 'Shares the pure Local-First P2P SQLite WAL foundation with Bisync POS (v0.15.0) while adding a relational Bill of Materials (BOM) explosion engine, modifier customization modals, waste/reconciliation ledgers, and auxiliary Cloudflare Workers solely for license issuance and email OTP verification (zero business data in the cloud).',
      es: 'Comparte la base P2P local-first SQLite WAL con Bisync POS (v0.15.0) e incorpora un motor relacional de explosión de recetas (BOM), personalización de modificadores, registro de mermas/cuadre y Cloudflare Workers auxiliares exclusivamente para licencias y códigos OTP (cero datos operativos en la nube).',
    },
    decisions: [
      {
        title: { en: 'Automatic BOM Ingredient Explosion', es: 'Explosión Automática de Recetas (BOM)' },
        detail: {
          en: 'Invoicing a combo or dish explodes unit conversions into individual ingredient deltas inside stock_movements, with full commutative reversal on order void.',
          es: 'Al facturar un combo o plato se convierten unidades y se descargan los ingredientes individuales en stock_movements, con reversión conmutativa al anular.',
        },
      },
      {
        title: { en: 'Modifiers, Kitchen Orders & Waste', es: 'Modificadores, Comandas y Mermas' },
        detail: {
          en: 'Supports suspended invoices, kitchen ticket printing, ingredient removals/addons per item, explicit WASTE movements, and inventory-vs-sales reconciliation.',
          es: 'Soporta facturas suspendidas, comandas de cocina, ingredientes removidos/adicionales por ítem, movimientos WASTE y cuadre entre inventario y ventas.',
        },
      },
      {
        title: { en: 'Blind X/Z Shift Closures (USD & VES)', es: 'Cierres X/Z Ciegos Independientes (USD y VES)' },
        detail: {
          en: 'Cash shifts track opening floats, binding BCV exchange rates with audit logs, and blind reconciliation separately across USD and VES payment methods.',
          es: 'Los turnos de caja controlan fondo inicial, tasa BCV vinculante con bitácora y arqueos X/Z ciegos separados por USD y VES.',
        },
      },
    ],
    guarantees: {
      en: [
        '100% Local-First business data with mDNS terminal sync',
        'Atomic BOM recipe deduction and commutative void reversals',
        'Dual-currency blind Z-closures and audited BCV rate history',
        'Cross-platform Windows (NSIS/MSI) and Android tablet APK builds',
      ],
      es: [
        'Datos operativos 100% Local-First con sincronización mDNS',
        'Descuento atómico de recetas BOM y reversión conmutativa al anular',
        'Cierres Z ciegos bimoneda con historial auditado de tasa BCV',
        'Compilaciones nativas para Windows (NSIS/MSI) y tablets Android (APK)',
      ],
    },
  },
  {
    slug: 'telollevo',
    index: '04',
    title: 'TeLoLlevo',
    tagline: {
      en: 'Real-Time Motorcycle Delivery Platform',
      es: 'Plataforma de Delivery en Moto en Tiempo Real',
    },
    summary: {
      en: 'Full-stack delivery ecosystem combining a Go + PostGIS + Redis WebSocket backend, React dispatch/merchant web portals, public live tracker, and two React Native (Expo) apps for drivers and clients.',
      es: 'Ecosistema completo de delivery en moto con backend Go + PostGIS + Redis WebSockets, portal web de despacho y comercios, rastreador público en vivo y dos apps React Native (Expo) para motorizados y clientes.',
    },
    categories: ['realtime'],
    primaryStack: 'Go + PostGIS + Redis + Expo',
    stack: ['Go', 'PostgreSQL', 'PostGIS', 'Redis (Geo / Pub-Sub)', 'WebSockets', 'React', 'Vite', 'TypeScript', 'React Native (Expo)', 'FCM', 'WhatsApp Cloud API'],
    role: {
      en: 'Creator & Full-Stack Lead',
      es: 'Creador y Full-Stack Lead',
    },
    isPrivate: true,
    diagramKind: 'telollevo',
    challenge: {
      en: 'Local motorcycle delivery fleets need instant dispatching, reliable background driver GPS tracking, transparent customer ETAs via shareable web links, and verifiable photo/PIN proof of delivery.',
      es: 'Las flotas locales de delivery en moto requieren despacho instantáneo, rastreo GPS en segundo plano, seguimiento web en vivo compartible para el cliente y prueba de entrega verificable con foto/PIN.',
    },
    architectureSummary: {
      en: 'Monorepo uniting a Go REST & WebSocket (/ws) API over PostgreSQL/PostGIS and Redis geo/pub-sub, shared TypeScript contracts, a React dispatch/merchant portal with Nominatim geocoding and public tracker (/t/:code), plus Driver (expo-task-manager background GPS) and Client (deep linking telollevo://track/:code) Expo apps.',
      es: 'Monorepo que integra una API REST y WebSocket (/ws) en Go sobre PostgreSQL/PostGIS y Redis geo/pub-sub, contratos TypeScript compartidos, portal web de despacho/comercios con geocodificación Nominatim y tracker público (/t/:code), más apps Expo de Conductor y Cliente con deep linking (telollevo://track/:code).',
    },
    decisions: [
      {
        title: { en: 'Redis Geo/Pub-Sub + WebSocket Broadcast', es: 'Redis Geo/Pub-Sub + Difusión WebSocket' },
        detail: {
          en: 'Decouples high-frequency GPS coordinate ingestion from connected dispatchers, merchants, and public customer trackers for smooth real-time fleet visibility.',
          es: 'Desacopla la ingesta frecuente de coordenadas GPS de los paneles de despacho, comercios y enlaces públicos para una visualización fluida en vivo.',
        },
      },
      {
        title: { en: 'Background GPS & Verifiable PoD', es: 'GPS en Segundo Plano y Prueba de Entrega' },
        detail: {
          en: 'Driver mobile app leverages expo-task-manager for persistent location updates, Google Maps handoff, and mandatory photo or PIN proof-of-delivery capture.',
          es: 'La app de motorizados utiliza expo-task-manager para actualizaciones continuas, navegación en Google Maps y captura de prueba de entrega por foto o PIN.',
        },
      },
      {
        title: { en: 'Zero-Friction Public Web Tracker', es: 'Rastreador Web Público sin Fricción' },
        detail: {
          en: 'Customers track orders immediately via /t/:code shared through WhatsApp Cloud API or wa.me links, with deep linking into the native app.',
          es: 'Los clientes siguen su envío de inmediato en /t/:code vía WhatsApp Cloud API o enlaces wa.me, con deep linking directo a la app móvil.',
        },
      },
    ],
    guarantees: {
      en: [
        'Role-scoped JWT authentication (Dispatcher, Merchant, Driver, Client)',
        'PostGIS spatial indexing paired with Redis real-time geo state',
        'Shared TypeScript domain contracts across web and mobile apps',
        'Automated FCM push and WhatsApp notification hooks',
      ],
      es: [
        'Autenticación JWT por roles (Despachador, Local Aliado, Conductor, Cliente)',
        'Indexación espacial PostGIS combinada con estado geo en Redis',
        'Contratos TypeScript compartidos entre web y ambas apps móviles',
        'Notificaciones push FCM y soporte integrado para WhatsApp',
      ],
    },
  },
  {
    slug: 'bi-sync-system',
    index: '05',
    title: 'BI-Sync System',
    tagline: {
      en: 'Multi-Tenant BIaaS & Data Warehouse',
      es: 'BIaaS Multi-Tenant y Data Warehouse',
    },
    summary: {
      en: 'Enterprise Business Intelligence platform ingesting heterogeneous ERP databases into a Schema-per-Tenant PostgreSQL 16 Data Warehouse, orchestrated by a Go scheduler, Valkey locks, React 19 admin UI, and Apache Superset.',
      es: 'Plataforma empresarial de Business Intelligence que ingesta bases transaccionales heterogéneas hacia un Data Warehouse PostgreSQL 16 Schema-per-Tenant, orquestado con Go, Valkey, React 19 y Apache Superset.',
    },
    categories: ['bi'],
    primaryStack: 'Go + PostgreSQL DW + Superset + K8s',
    stack: ['Go 1.24', 'PostgreSQL 16 (DW)', 'Schema-per-Tenant', 'Valkey 8 (Redis)', 'React 19', 'Vite', 'Apache Superset', 'Docker Compose', 'Kubernetes (Kustomize)'],
    role: {
      en: 'Creator & Data Platform Architect',
      es: 'Creador y Arquitecto de Plataforma de Datos',
    },
    consolidates: ['bi-system', 'rahal-system'],
    isPrivate: true,
    diagramKind: 'bi-sync',
    challenge: {
      en: 'Multi-branch retail businesses run fragmented transactional ERPs (MySQL, SQL Server, REST APIs) without unified executive visibility into sales margins, stagnant inventory, or dual-currency cash flow.',
      es: 'Empresas multi-sede operan con ERPs fragmentados (MySQL, SQL Server, APIs) sin visibilidad ejecutiva unificada sobre márgenes, inventario estancado o flujo bimoneda.',
    },
    architectureSummary: {
      en: 'Go 1.24 Control Plane API and incremental watermark Sync Scheduler extract multi-branch data into isolated PostgreSQL 16 schemas (raw → analytics → marts), coordinated via Valkey 8 distributed locks. Managed from a React 19 Admin Panel and visualized through Apache Superset executive dashboards, deployable via Docker/Podman Compose or Kubernetes Kustomize.',
      es: 'Control Plane API en Go 1.24 y Sync Scheduler incremental por watermark extraen datos de múltiples sedes hacia esquemas aislados en PostgreSQL 16 (raw → analytics → marts), coordinados con locks distribuidos en Valkey 8. Administrado desde React 19 y visualizado en Apache Superset, desplegable en Docker/Podman o Kubernetes Kustomize.',
    },
    decisions: [
      {
        title: { en: 'Schema-per-Tenant Isolation', es: 'Aislamiento Schema-per-Tenant' },
        detail: {
          en: 'Auto-provisions dedicated tenant_<code/> schemas inside the central warehouse alongside control-plane metadata (bi_control), balancing strong tenant boundaries with manageable operational cost.',
          es: 'Auto-provisiona esquemas dedicados tenant_<código> en el DW central junto a metadatos en bi_control, equilibrando aislamiento fuerte y eficiencia operativa.',
        },
      },
      {
        title: { en: 'Watermark Incremental Sync & Valkey Locks', es: 'Sincronización Incremental por Watermark y Valkey' },
        detail: {
          en: 'Distributed job locking in Valkey prevents overlapping ETL runs while watermark tracking minimizes load on external production ERPs.',
          es: 'Locks distribuidos en Valkey evitan ejecuciones ETL concurrentes, mientras el seguimiento por watermark minimiza carga en los ERPs origen.',
        },
      },
      {
        title: { en: 'Layered Medallion Warehouse Design', es: 'Diseño en Capas raw → analytics → marts' },
        detail: {
          en: 'Separates raw source replicas from normalized fact/dimension tables (21 analytics tables in the Rahal demo model) and reporting marts consumed by Superset.',
          es: 'Separa réplicas origen de dimensiones y hechos normalizados (21 tablas analíticas en el modelo demo Rahal) y vistas mart consumidas por Superset.',
        },
      },
    ],
    guarantees: {
      en: [
        'OS-agnostic deployment: Docker Compose, Podman, and Kubernetes Kustomize',
        'Deterministic PostgreSQL port isolation and automated DDL provisioning',
        'Safe distributed scheduling with Valkey locks and audit logs',
        'Synthetic demo dataset generator clearly separated from real client data',
      ],
      es: [
        'Despliegue agnóstico: Docker Compose, Podman y Kubernetes Kustomize',
        'Aislamiento determinista de puertos PostgreSQL y auto-provisión DDL',
        'Programación distribuida segura con locks Valkey y bitácora de auditoría',
        'Generador de datos sintéticos claramente separado de datos reales',
      ],
    },
  },
  {
    slug: 'bisync-laundry',
    index: '06',
    title: 'BISync Laundry',
    tagline: {
      en: 'Multi-Branch Operations & Traceability',
      es: 'Operaciones Multi-Sede y Trazabilidad',
    },
    summary: {
      en: 'Multi-tenant, multi-branch laundry management platform providing end-to-end per-bag operational traceability, plant supply inventory, role-scoped workflows, and dual-currency (USD/Bs) billing.',
      es: 'Plataforma multi-tenant y multi-sede de lavandería con trazabilidad operativa por bolsa, inventario de insumos en planta, flujos por rol y facturación bimoneda (USD/Bs).',
    },
    categories: ['bi', 'offline'],
    primaryStack: 'Go + PostgreSQL 16 + React PWA',
    stack: ['Go', 'chi/v5', 'pgx/v5', 'shopspring/decimal', 'PostgreSQL 16', 'React', 'Vite', 'TypeScript', 'Tailwind CSS', 'PWA', 'Docker Compose'],
    role: {
      en: 'Creator & Full-Stack Architect',
      es: 'Creador y Arquitecto Full-Stack',
    },
    isPrivate: true,
    diagramKind: 'laundry',
    challenge: {
      en: 'Commercial laundries operate across separated reception desks, central washing/ironing plants, and delivery drivers — leading to lost garment bags, unclear plant supply usage, and dual-currency billing friction.',
      es: 'Las lavanderías comerciales operan entre recepciones, planta central y delivery, generando riesgo de extravío de bolsas, control impreciso de insumos y fricción en facturación bimoneda.',
    },
    architectureSummary: {
      en: 'Go REST API (chi/v5, pgx/v5, shopspring/decimal) with embedded SQL migrations for PostgreSQL 16 and an automated daily BCV exchange-rate worker, paired with a React + Vite + TypeScript + Tailwind PWA separating core domain logic (src/core/) cleanly from the UI.',
      es: 'API REST en Go (chi/v5, pgx/v5, shopspring/decimal) con migraciones SQL embebidas para PostgreSQL 16 y un worker diario de tasa BCV, junto a una PWA en React + Vite + TypeScript + Tailwind que desacopla la lógica de dominio (src/core/) de la interfaz.',
    },
    decisions: [
      {
        title: { en: 'Per-Bag Chain-of-Custody Workflow', es: 'Trazabilidad por Bolsa en Cadena de Custodia' },
        detail: {
          en: 'Role-specific module visibility guides each operator (Cashier/Reception, Washer, Ironer, Delivery, Admin) through exact custody handoffs across branches.',
          es: 'La visibilidad modular por rol guía a cada operador (Recepción/Caja, Lavador, Planchador, Delivery, Admin) en cada traspaso entre sedes.',
        },
      },
      {
        title: { en: 'Automated Daily BCV Rate Worker', es: 'Worker Diario Automatizado de Tasa BCV' },
        detail: {
          en: 'Go background worker fetches and records official daily exchange rates so USD/Bs billing stays accurate using shopspring/decimal exact arithmetic.',
          es: 'Un worker en Go consulta y registra la tasa oficial diaria para garantizar facturación exacta USD/Bs usando aritmética shopspring/decimal.',
        },
      },
      {
        title: { en: 'Decoupled Core & Embedded Migrations', es: 'Core Desacoplado y Migraciones Embebidas' },
        detail: {
          en: 'Domain logic lives under src/core/ independently from React components, while SQL migrations ship embedded in the Go binary for reproducible deployments.',
          es: 'La lógica de negocio vive en src/core/ separada de la UI, mientras las migraciones SQL viajan embebidas en el binario Go para despliegues reproducibles.',
        },
      },
    ],
    guarantees: {
      en: [
        'Exact decimal financial math via shopspring/decimal',
        'Multi-branch RBAC scoping across reception, plant, and delivery roles',
        'Idempotent Docker Compose + VPS deployment with Caddy reverse proxy',
        'Automated daily exchange-rate worker for dual-currency invoices',
      ],
      es: [
        'Cálculo financiero exacto con shopspring/decimal',
        'RBAC multi-sede para recepción, planta y delivery',
        'Despliegue idempotente en Docker Compose + VPS con Caddy',
        'Worker diario automático de tasa oficial para facturación bimoneda',
      ],
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev: ProjectItem; next: ProjectItem } {
  const idx = projects.findIndex((p) => p.slug === slug);
  const safeIdx = idx === -1 ? 0 : idx;
  const prev = projects[(safeIdx - 1 + projects.length) % projects.length];
  const next = projects[(safeIdx + 1) % projects.length];
  return { prev, next };
}
