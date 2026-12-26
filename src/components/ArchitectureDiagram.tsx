import type { DiagramKind } from '../data/projects';

interface Props {
  kind: DiagramKind;
  locale: 'en' | 'es';
}

interface NodeDef {
  id: string;
  tag: string;
  title: string;
  detail: string;
  accent?: boolean;
  dark?: boolean;
}

interface DiagramSpec {
  code: string;
  heading: string;
  columns: NodeDef[][];
  flowLabel: string;
  footerNote: string;
}

function getSpec(kind: DiagramKind, locale: 'en' | 'es'): DiagramSpec {
  const es = locale === 'es';

  switch (kind) {
    case 'medtrack':
      return {
        code: 'ARCH // 01-CLINICAL-SAAS',
        heading: es
          ? 'Arquitectura Clínica Multi-Tenant Offline-First'
          : 'Offline-First Multi-Tenant Clinical Architecture',
        flowLabel: es ? 'DEXIE VAULT + GO 1.26 + POSTGRESQL RLS' : 'DEXIE VAULT + GO 1.26 + POSTGRESQL RLS',
        footerNote: es
          ? 'Exportación PDF dinámica con sellado temporal RFC 3161; cero almacenamiento de binarios en el MVP.'
          : 'Dynamic PDF export with RFC 3161 timestamping; zero binary file bloat in the MVP database.',
        columns: [
          [
            { id: 'pwa', tag: 'REACT 19 PWA', title: es ? 'Interfaz Clínica Offline-First' : 'Offline-First Clinical UI', detail: es ? 'Consulta general + 6 especialidades modulares' : 'General care + 6 modular specialty packs', accent: true },
            { id: 'vault', tag: 'LOCAL STORAGE', title: 'Dexie / IndexedDB Vault', detail: es ? 'Bóveda cifrada + cola outbox de sincronización' : 'Encrypted local vault + outbox sync queue' },
          ],
          [
            { id: 'go', tag: 'GO 1.26 API', title: 'chi + pgx/v5 + sqlc', detail: es ? 'bcrypt · TOTP 2FA · Portal paciente con tokens' : 'bcrypt · TOTP 2FA · Tokenized patient portal', dark: true },
            { id: 'pdf', tag: 'DOCUMENTS', title: es ? 'Exportación PDF RFC 3161' : 'RFC 3161 PDF Pipeline', detail: es ? 'Ingesta lab vía webhook/email y anclaje temporal' : 'Lab ingestion via webhook/email & timestamping' },
          ],
          [
            { id: 'pg', tag: 'POSTGRESQL 16', title: 'Row-Level Security (RLS)', detail: es ? 'Aislamiento estricto por tenant y por médico' : 'Strict tenant & per-doctor SQL isolation' },
            { id: 'audit', tag: 'INTEGRITY', title: es ? 'Historia Clínica Inmutable' : 'Immutable Clinical Records', detail: es ? 'Roles de mínimos privilegios y auditoría' : 'Least-privilege DB roles & audit trail' },
          ],
        ],
      };
    case 'rest-food':
      return {
        code: 'ARCH // 03-BOM-P2P',
        heading: es
          ? 'Motor POS P2P de Restaurante con Explosión BOM'
          : 'Local-First Restaurant POS & BOM Explosion Flow',
        flowLabel: es ? 'SINCRONIZACIÓN LAN mDNS (_cajapos._tcp) · CERO NUBE OPERATIVA' : 'LAN mDNS SYNC (_cajapos._tcp) · ZERO CLOUD BUSINESS DB',
        footerNote: es
          ? 'Servicios Cloudflare Workers estrictamente auxiliares para licencias Ed25519 y OTP por correo.'
          : 'Cloudflare Workers strictly auxiliary for Ed25519 licensing and email OTP verification.',
        columns: [
          [
            { id: 'pos', tag: 'UI / TOUCH', title: 'POS Terminal', detail: es ? 'Modificadores · Facturas suspendidas · Comandas' : 'Modifiers · Suspended bills · Kitchen orders', accent: true },
            { id: 'bom', tag: 'ENGINE', title: es ? 'Recetas (BOM) y Combos' : 'BOM Recipe Engine', detail: es ? 'Conversión de unidades y explosión de insumos' : 'Unit conversion & automatic ingredient explosion' },
          ],
          [
            { id: 'sqlite', tag: 'STORAGE', title: 'SQLite WAL (op-sqlite)', detail: es ? 'UUIDv7 · decimal.js (4 dec) · Cierre X/Z ciego' : 'UUIDv7 · decimal.js (4 dec) · Blind X/Z shifts', dark: true },
            { id: 'kardex', tag: 'LEDGER', title: 'stock_movements', detail: es ? 'Deltas conmutativos · WASTE · Anulación inversa' : 'Commutative deltas · WASTE · Reversal on void' },
          ],
          [
            { id: 'peer', tag: 'LAN P2P', title: es ? 'Otras Cajas / Cocina' : 'Peer Registers / Kitchen', detail: es ? 'Descubrimiento mDNS + transporte HTTP directo' : 'mDNS discovery + direct local HTTP sync' },
            { id: 'tauri', tag: 'RUNTIME', title: 'Rust Tauri v2 + Expo', detail: es ? 'Windows NSIS/MSI (HWID) · Android Tablet APK' : 'Windows NSIS/MSI (HWID) · Android Tablet APK' },
          ],
        ],
      };
    case 'telollevo':
      return {
        code: 'ARCH // 04-REALTIME-GIS',
        heading: es
          ? 'Flujo de Despacho y Rastreo GPS en Tiempo Real'
          : 'Real-Time Dispatch & GPS Telemetry Architecture',
        flowLabel: 'HTTPS REST + WEBSOCKET (/ws) · PUB/SUB GEO',
        footerNote: es
          ? 'Contratos TypeScript compartidos en packages/shared entre web y ambas apps móviles Expo.'
          : 'Shared TypeScript contracts in packages/shared across web portals and both Expo mobile apps.',
        columns: [
          [
            { id: 'driver', tag: 'EXPO APP', title: es ? 'App Motorizado' : 'Driver Mobile App', detail: es ? 'GPS background (expo-task-manager) · PoD foto/PIN' : 'Background GPS (expo-task-manager) · Photo/PIN PoD', accent: true },
            { id: 'client', tag: 'EXPO / WEB', title: es ? 'App Cliente & /t/:code' : 'Client App & /t/:code', detail: es ? 'Rastreo en vivo · Deep link telollevo://' : 'Live WS tracking · Deep link telollevo://' },
          ],
          [
            { id: 'go', tag: 'CORE API', title: 'Go Backend + /ws', detail: es ? 'JWT RBAC · FCM · WhatsApp Cloud API' : 'JWT RBAC · FCM · WhatsApp Cloud API', dark: true },
            { id: 'dispatch', tag: 'REACT WEB', title: es ? 'Panel Despacho y Locales' : 'Dispatch & Merchant UI', detail: es ? 'Geocodificación Nominatim · Flota en vivo' : 'Nominatim geocoding · Live fleet map' },
          ],
          [
            { id: 'postgis', tag: 'SPATIAL DB', title: 'PostgreSQL + PostGIS', detail: es ? 'Órdenes, rutas, zonas y pruebas de entrega' : 'Orders, routes, zones & proof of delivery' },
            { id: 'redis', tag: 'REAL-TIME', title: 'Redis Geo / Pub-Sub', detail: es ? 'Posición de flota y fan-out WebSocket' : 'Fleet coordinates & WebSocket fan-out' },
          ],
        ],
      };
    case 'bi-sync':
      return {
        code: 'ARCH // 05-BIAAS-DW',
        heading: es
          ? 'Data Warehouse Multi-Tenant Schema-per-Tenant'
          : 'Multi-Tenant BIaaS & Schema-per-Tenant Warehouse',
        flowLabel: es ? 'INGESTA INCREMENTAL POR WATERMARK · DOCKER / K8S KUSTOMIZE' : 'INCREMENTAL WATERMARK ETL · DOCKER / K8S KUSTOMIZE',
        footerNote: es
          ? 'El entorno demo (rahal-system) usa datos 100% sintéticos con 21 tablas en analytics y 6 vistas en marts.'
          : 'Demo environment (rahal-system) uses 100% synthetic data: 21 analytics tables and 6 mart views.',
        columns: [
          [
            { id: 'sources', tag: 'SOURCES', title: es ? 'ERPs Externos (N Sedes)' : 'External ERPs (N Branches)', detail: 'MySQL · SQL Server · REST APIs' },
            { id: 'admin', tag: 'REACT 19', title: es ? 'Panel de Administración' : 'Admin Control Panel', detail: es ? 'Tenants, conectores, watermarks y logs' : 'Tenants, connectors, watermarks & logs' },
          ],
          [
            { id: 'scheduler', tag: 'GO 1.24', title: 'BI-Sync Control Plane', detail: es ? 'API REST + Sync Scheduler incremental' : 'REST API + incremental Sync Scheduler', dark: true },
            { id: 'valkey', tag: 'LOCK / CACHE', title: 'Valkey 8 (Redis)', detail: es ? 'Locks distribuidos de jobs y sesiones' : 'Distributed ETL locks & sessions' },
          ],
          [
            { id: 'dw', tag: 'PG 16 DW', title: 'raw → analytics → marts', detail: es ? 'Aislamiento tenant_<código> + bi_control' : 'Isolated tenant_<code> + bi_control', accent: true },
            { id: 'superset', tag: 'ANALYTICS', title: 'Apache Superset', detail: es ? 'Dashboards CEO, margen, rotación y cartera' : 'CEO dashboards, margin, rotation & AR' },
          ],
        ],
      };
    case 'laundry':
      return {
        code: 'ARCH // 06-OPERATIONS',
        heading: es
          ? 'Trazabilidad por Bolsa y Facturación Bimoneda'
          : 'Per-Bag Operational Traceability & Dual-Currency Billing',
        flowLabel: es ? 'MULTI-TENANT · MULTI-SEDE · WORKER DIARIO BCV' : 'MULTI-TENANT · MULTI-BRANCH · DAILY BCV WORKER',
        footerNote: es
          ? 'Frontend desacopla lógica de dominio en src/core/ con migraciones SQL embebidas en Go.'
          : 'Frontend isolates domain logic inside src/core/ with SQL migrations embedded in the Go binary.',
        columns: [
          [
            { id: 'reception', tag: 'ROLE S02', title: es ? 'Recepción y Caja' : 'Reception & Cashier', detail: es ? 'Ingreso por bolsa · Factura USD / Bs' : 'Bag intake · Dual-currency USD / Bs billing', accent: true },
            { id: 'plant', tag: 'ROLE S01', title: es ? 'Planta: Lavado y Planchado' : 'Plant: Wash & Iron', detail: es ? 'Estados de bolsa y consumo de insumos' : 'Bag state handoffs & supply inventory' },
          ],
          [
            { id: 'goapi', tag: 'GO REST', title: 'chi/v5 + pgx/v5', detail: es ? 'shopspring/decimal · Migraciones embebidas' : 'shopspring/decimal · Embedded migrations', dark: true },
            { id: 'worker', tag: 'CRON WORKER', title: es ? 'Worker Tasa BCV' : 'Daily BCV Rate Worker', detail: es ? 'Actualización diaria oficial USD / VES' : 'Automated daily official USD / VES rate' },
          ],
          [
            { id: 'pg', tag: 'PG 16+', title: 'PostgreSQL 16', detail: es ? 'Trazabilidad por sede, turnos y auditoría' : 'Branch traceability, shifts & audit log' },
            { id: 'delivery', tag: 'ROLE S03', title: es ? 'Listos, Cobros y Delivery' : 'Ready, Collections & Delivery', detail: es ? 'PWA React + Vite + Tailwind + Caddy VPS' : 'React + Vite + Tailwind PWA + Caddy VPS' },
          ],
        ],
      };
  }
}

export default function ArchitectureDiagram({ kind, locale }: Props) {
  const spec = getSpec(kind, locale);

  return (
    <div className="border border-rule bg-paper-light p-5 md:p-7 relative">
      {/* Subtle corner crosshair marks */}
      <span className="reg-cross absolute top-2 left-2" aria-hidden="true" />
      <span className="reg-cross absolute top-2 right-2" aria-hidden="true" />
      <span className="reg-cross absolute bottom-2 left-2" aria-hidden="true" />
      <span className="reg-cross absolute bottom-2 right-2" aria-hidden="true" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-6 border-b border-rule px-2">
        <div>
          <p className="font-mono text-[12px] tracking-[0.05em] text-ink-muted">{spec.code}</p>
          <h3 className="font-display font-bold text-[18px] md:text-[20px] text-ink mt-0.5">{spec.heading}</h3>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.02em] text-ink-secondary border border-rule bg-paper px-2.5 py-1 self-start sm:self-center">
          <span className="w-2 h-2 rounded-full bg-signal shrink-0" aria-hidden="true" />
          {spec.flowLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-7 px-2 items-stretch">
        {spec.columns.map((col, colIdx) => (
          <div key={colIdx} className="flex flex-col gap-4 relative">
            {col.map((node) => (
              <div
                key={node.id}
                className={`relative border p-4 flex-1 flex flex-col justify-between transition-colors duration-200 ease-in-out ${
                  node.dark
                    ? 'bg-ink border-ink text-paper'
                    : node.accent
                      ? 'bg-paper border-signal/80 text-ink'
                      : 'bg-paper border-rule-strong/70 text-ink'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`font-mono text-[12px] font-medium tracking-[0.04em] uppercase ${
                      node.dark ? 'text-paper/80' : node.accent ? 'text-ink' : 'text-ink-muted'
                    }`}
                  >
                    {node.tag}
                  </span>
                  {node.accent && <span className="w-2 h-2 rounded-full bg-signal shrink-0" aria-hidden="true" />}
                </div>
                <p className={`font-display font-bold text-[16px] leading-snug ${node.dark ? 'text-paper' : 'text-ink'}`}>
                  {node.title}
                </p>
                <p className={`text-[13px] leading-relaxed mt-1.5 ${node.dark ? 'text-paper/85' : 'text-ink-secondary'}`}>
                  {node.detail}
                </p>

                {colIdx < spec.columns.length - 1 && (
                  <span
                    className="hidden md:flex items-center justify-center absolute -right-[22px] top-1/2 -translate-y-1/2 font-mono text-[14px] font-bold text-ink select-none z-10"
                    aria-hidden="true"
                  >
                    →
                  </span>
                )}
              </div>
            ))}

            {colIdx < spec.columns.length - 1 && (
              <div className="flex md:hidden items-center justify-center py-0.5 font-mono text-[15px] font-bold text-ink select-none" aria-hidden="true">
                ↓
              </div>
            )}
          </div>
        ))}
      </div>

      <p className="font-mono text-[12px] text-ink-muted mt-6 pt-3 border-t border-rule/80 px-2">
        {spec.footerNote}
      </p>
    </div>
  );
}
