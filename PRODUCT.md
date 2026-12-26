# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro + Tailwind CSS + React islands (static output, deployable to Cloudflare Pages / Vercel / GitHub Pages)

## Users

- **Primary:** Technical recruiters and hiring managers (international and Latin American remote teams) evaluating Erick López for Senior Full-Stack Engineer or Technical Lead roles.
- **Secondary:** Prospective B2B or consulting clients exploring architecture walkthroughs or custom software capabilities through the BISync product suite.

## Product Purpose

A bilingual personal engineering portfolio (`EN` default with instant `ES` switching) that presents Erick López's 8+ years of commercial full-stack engineering and 16+ year enterprise systems foundation alongside 6 consolidated production-grade applications from the `bisync` ecosystem. Success means a hiring manager can assess architectural depth within seconds, inspect real case studies, verify corporate impact from the CV, download the ATS resume in one click, and reach out without friction.

## Positioning

Combines proven enterprise delivery (Fleetr, Develative/Copefrut, Jooycar, PDVSA) with end-to-end ownership of six multi-tenant, offline-first, and real-time software systems spanning Go, Rust/Tauri, React 19, Angular 21, React Native (Expo), PostgreSQL/PostGIS, SQLite WAL, Valkey, and Kubernetes.

## Operating Context

- Evaluated on desktop (1440px, 1280px) and mobile (390px) browsers by recruiters scanning quickly and technical leads drilling into system architecture.
- Static deployment with zero runtime backend dependencies; frictionless contact via one-click email copy, prefilled `mailto:` links, LinkedIn, GitHub, and direct PDF download.
- Bilingual route structure: English default (`/`, `/projects/<slug>`) and Spanish (`/es/`, `/es/projects/<slug>`) with route-preserving language switching.

## Capabilities and Constraints

- Dedicated Case Study route for each of the 6 consolidated `bisync` applications:
  1. **MedTrack.ve** (consolidating `health`, `medical-web`, `medical-clinica`, `odontologia`) — offline-first multi-tenant clinical SaaS. Public site: `https://medtrack.ve`.
  2. **Bisync POS & ERP** (consolidating `simple-pos`, `pos-web`, `erp`) — local-first P2P dual-currency POS & backoffice ERP. Public site: `https://pos.bisync.dev`.
  3. **Bisync Rest & Food** (`restorant-pos`) — local-first P2P restaurant POS with BOM/recipes. Private repo (demo on request).
  4. **TeLoLlevo** (`telollevo`) — real-time motorcycle delivery platform with PostGIS, Redis, WebSockets, and Expo mobile apps. Private repo (demo on request).
  5. **BI-Sync System** (consolidating `bi-system` & `rahal-system`) — multi-tenant BIaaS & Schema-per-Tenant Data Warehouse with Apache Superset. Private repo (demo on request).
  6. **BISync Laundry** (`laundry`) — multi-tenant, multi-branch laundry operations PWA with per-bag traceability and daily BCV exchange-rate worker. Private repo (demo on request).
- Full corporate experience timeline from the CV PDF (Fleetr, Develative/Copefrut, Jooycar, Develative/Rouse Services, Routing Solutions & Consulting, Develative/YachtLife, PDVSA), plus education, EF SET B2 certification, SAP HR certification, and categorized skills matrix.
- Modern visual design featuring `ease-in-out` transitions (including view transitions between home and case studies) and scroll-driven parallax layers.
- No personal photograph; portrait-free engineering presentation.
- Never fabricate live URLs, metrics, testimonials, phone numbers, or public repository links for private commercial projects.

## Brand Commitments

- Name: **Erick López** — Senior Full-Stack Engineer | Technical Lead.
- Location: Punto Fijo, Falcón, Venezuela.
- Verified public links: `erick83@gmail.com`, `https://www.linkedin.com/in/erick83`, `https://github.com/erick83`, `https://medtrack.ve`, `https://pos.bisync.dev`.
- Product suite name: **BISync** (for the 6 showcased applications).

## Evidence on Hand

- ATS CV PDF: `C:\Users\Erick\Downloads\Curriculum Vitae - Erick López ATS.pdf` (to be copied to `public/Erick-Lopez-CV.pdf`).
- Verified real screenshots for **MedTrack.ve**: `..\bisync\medical-web\src\assets\hero-agenda-teaser.png`, `ref-clinica.png`, `ref-consulta.png`, `ref-especialidades.png`.
- Verified real screenshots for **Bisync POS**: `..\bisync\pos-web\src\assets\screens\caja.png` (`.webp`), `inventario.png` (`.webp`).
- Technical documentation and git histories for all 6 consolidated `bisync` applications in `..\bisync`.
- **Absences (do not fabricate):** No personal portrait photo; no exported screenshots for Bisync Rest & Food, TeLoLlevo, BI-Sync System, or BISync Laundry (to be represented with authored architectural system diagrams); no public phone number; no public source repos for commercial `bisync` apps.

## Product Principles

1. **Architecture as proof:** Lead with concrete engineering guarantees (UUIDv7, commutative Kardex deltas, RLS isolation, RFC 3161 timestamping, PostGIS/WebSockets) rather than generic buzzwords.
2. **Scannable first, deep on demand:** Keep the home showcase crisp for a 30-second recruiter scan while giving technical leads full architecture breakdowns on dedicated case study routes.
3. **Zero broken promises:** Link only verified public sites and profiles; present private commercial projects clearly as case studies with demo/walkthrough requests.
4. **Fluid, restrained motion:** Pair purposeful `ease-in-out` transitions and scroll-linked parallax with full `prefers-reduced-motion` support and content visibility by default.
5. **Bilingual parity:** Maintain full English (default) and Spanish accuracy without awkward machine phrasing.

## Accessibility & Inclusion

- WCAG AA color contrast across all interactive elements and text.
- Full keyboard navigation, visible focus states, semantic HTML landmarks, and accessible labels in both EN and ES.
- Respect `prefers-reduced-motion: reduce` by disabling parallax offsets and heavy transitions.
- Touch targets sized at least 44×44px on mobile viewports.
