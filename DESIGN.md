---
name: Erick López — Engineering Portfolio
description: A bilingual engineering portfolio framed as a warm anodized matte-grey technical specification manual with calibrated signal-orange accents.
colors:
  signal: "#e04f26"
  signal-hover: "#c9411b"
  signal-fill: "#c43e18"
  signal-fill-hover: "#a83312"
  paper: "#e6e6e3"
  paper-light: "#efefec"
  paper-muted: "#dcdcd7"
  ink: "#16171a"
  ink-secondary: "#45484f"
  ink-muted: "#5b5e66"
  ink-spec: "#6f6f6c"
  rule: "#c5c7c2"
  rule-strong: "#9fa29c"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Cairo, Hanken Grotesk, sans-serif"
    fontSize: "4.1875rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Cairo, Hanken Grotesk, sans-serif"
    fontSize: "2.625rem"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Cairo, Hanken Grotesk, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0em"
  body:
    fontFamily: "Hanken Grotesk, Helvetica Neue, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  none: "0px"
  full: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "20px"
  xl: "24px"
  2xl: "28px"
  section-sm: "64px"
  section-lg: "96px"
components:
  button-primary:
    backgroundColor: "{colors.signal-fill}"
    textColor: "{colors.white}"
    rounded: "{rounded.none}"
    padding: "10px 20px"
    height: "46px"
  button-primary-hover:
    backgroundColor: "{colors.signal-fill-hover}"
    textColor: "{colors.white}"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  button-copy-active:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 16px"
    height: "46px"
  filter-tab:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
    height: "40px"
  filter-tab-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "8px 14px"
    height: "40px"
  card-surface:
    backgroundColor: "{colors.paper-light}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "20px"
  diagram-node-default:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px"
  diagram-node-accent:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "16px"
  diagram-node-dark:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "16px"
  status-dot:
    backgroundColor: "{colors.signal}"
    rounded: "{rounded.full}"
    size: "10px"
---

# Design System: Erick López — Engineering Portfolio

## Overview

**Creative North Star: "The Precision Specification Manual"**

Inspired by Braun and Dieter Rams industrial documentation printed on warm anodized matte-grey stock, this portfolio treats software architecture with the clarity of a calibrated hardware booklet. Every section is divided by crisp 1px hairline rules rather than floating shadows or rounded card boxes, giving technical recruiters and engineering leads an uncluttered surface where system guarantees, real screenshots, and corporate history read immediately.

The palette holds almost the entire viewport in quiet neutral tones—warm matte grey paper, pale specification sheet highlights, and deep graphite charcoal ink—so that a single calibrated signal orange carries instant authority. Typography pairs the geometric authority of Cairo for headings with the readable neutrality of Hanken Grotesk for prose and JetBrains Mono for indices, stack metadata, and system coordinates.

Motion is restrained and mechanical: Astro View Transitions glide between home and case studies over 320ms (`ease-in-out`), scroll-linked parallax plates shift subtly on GPU transforms, and index accordions expand via CSS grid rows. Everything respects `prefers-reduced-motion: reduce` by removing parallax offsets and transition durations while keeping all content visible by default.

**Key Characteristics:**
- Warm anodized matte-grey paper canvas paired with graphite charcoal ink and zero decorative shadows.
- Single calibrated signal-orange accent strictly reserved for the 4px top edge stripe, active status indicators, focus rings, and primary CTAs.
- Sharp 0px rectilinear geometry across every container, button, tab, and diagram node, punctuated only by tiny circular status dots.
- Crisp 1px hairline rules and subtle corner registration crosshairs organizing an asymmetric 12-column specification grid.
- Trimmed, portrait-free industrial hierarchy pairing Cairo display type, Hanken Grotesk body copy, and tabular JetBrains Mono metadata.

## Colors

A disciplined two-temperature industrial palette built on warm matte neutrals with one high-visibility signal accent and zero secondary or tertiary hues.

### Primary
- **Calibrated Signal Orange** (`colors.signal`, `#e04f26`): Strictly reserved for the fixed 4px top edge stripe, active language underline, primary CTA buttons, text selection background, keyboard focus rings, status indicator dots, accordion chevrons, and directional arrows in architecture diagrams.
- **Signal Orange Deep** (`colors.signal-hover`, `#c9411b`): Hover state fill for primary CTA buttons.

### Neutral
- **Warm Anodized Paper** (`colors.paper`, `#e6e6e3`): Primary page canvas, header background (at 95% opacity with 4px backdrop blur), diagram card bases, and default button fills.
- **Light Specification Sheet** (`colors.paper-light`, `#efefec`): Subtle elevated tonal surface for project cards, experience credential boxes, contact panel, filter tabs, and architecture diagram frames.
- **Muted Paper Stock** (`colors.paper-muted`, `#dcdcd7`): Recessed tonal surface for the site footer (at 40% opacity) and custom scrollbar track.
- **Graphite Charcoal Ink** (`colors.ink`, `#16171a`): Primary text, active filter tab background, inverted dark architecture diagram nodes, and strong hover borders/buttons.
- **Slate Graphite** (`colors.ink-secondary`, `#45484f`): Body prose, project summaries, role subtitles, and inactive tab labels.
- **Technical Grey** (`colors.ink-muted`, `#5b5e66`): Monospace metadata, dates, indices, footer links, and inactive language toggles.
- **Drafting Note Grey** (`colors.ink-spec`, `#6f6f6c`): Ultra-compact monospace specification micro-lines inside the hero masthead.
- **Standard Hairline Rule** (`colors.rule`, `#c5c7c2`): Default 1px structural dividers, section borders, header/footer rules, and resting card outlines.
- **Strong Rule** (`colors.rule-strong`, `#9fa29c`): Emphasized borders on the hero fact strip, default diagram nodes, scrollbar thumb, and 18px registration crosshair marks.
- **Pure White** (`colors.white`, `#ffffff`): Foreground ink on signal-orange primary buttons, copied clipboard state, and text selection.

### Named Rules
**The Signal Ration Rule.** Signal orange (`colors.signal`) never acts as a decorative section background or ambient wash; it appears strictly as the 4px top edge stripe, active indicators, focus rings, directional diagram markers, and primary action buttons.

**The Single-Ink Hierarchy Rule.** All non-accent contrast is resolved between graphite charcoal ink and warm matte paper tiers (`paper-muted`, `paper`, `paper-light`). No blue, green, purple, or secondary semantic hues are introduced.

## Typography

**Display Font:** Cairo (with Hanken Grotesk and sans-serif fallbacks)
**Body Font:** Hanken Grotesk (with Helvetica Neue and sans-serif fallbacks)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SFMono-Regular, monospace fallbacks)

**Character:** All three families are self-hosted WOFF2 variable fonts (`400–700`, `font-display: swap`). Cairo supplies crisp, wide-shouldered geometric display weight; Hanken Grotesk handles dense case-study reading cleanly; JetBrains Mono encodes indices, stacks, dates, and schematic labels with `font-variant-numeric: tabular-nums`.

### Hierarchy
- **Display** (`700`, `46px` mobile / `56px` lg / `67px` xl, `line-height: 1.0`, `letter-spacing: -0.025em`): Primary hero masthead name (`Erick López`) only.
- **Headline** (`700`, `34px` mobile / `42px` md, `line-height: 1.08`, `letter-spacing: -0.02em`): Top-level section titles (Projects, Experience, Stack, Contact).
- **Title** (`700`, `20px–24px`, `line-height: 1.25`): Project card headings, corporate role companies, and architecture diagram headings.
- **Body** (`400–500`, `14.5px–16px`, `line-height: 1.45–1.6`): Summaries, experience highlights (constrained to `max-w-[68ch]`), hero lead (`max-w-[38ch]`), and contact copy (`max-w-[54ch]`).
- **Label** (`500–700`, `10px–12.5px`, `letter-spacing: 0.02em–0.06em`, tabular numerals): Monospace indices (`01–06`), stack tags, date ranges, filter tabs, diagram node tags, and header system tag.

### Named Rules
**The Tabular Index Rule.** Every numeric index (`01`–`06`), employment period, and counter uses JetBrains Mono with `tabular-nums` so vertical columns stay rigidly aligned across viewport widths.

## Layout

The page lives inside a centered `1440px` maximum-width specification frame with horizontal gutters of `20px` on mobile (`px-5`) and `28px` on desktop (`md:px-7`). Above `lg` (`1024px`), the first viewport deploys an asymmetric 12-column hardware booklet grid: a 4-column left masthead (~33%) separated by a 1px vertical rule from an 8-column right showcase (~67%) displaying two flagship schematic plates side by side (`01 MedTrack.ve` and `02 Bisync POS & ERP`).

Below the hero plates sits a full-width 1px-divided accordion index strip for projects `03–06`. Subsequent sections follow a consistent vertical rhythm (`64px` top/bottom padding on mobile, `96px` on desktop) separated by full-bleed `1px` horizontal hairline rules:
- **Flagship Projects Catalog:** Responsive 1-to-2-column grid with client-side category filter tabs.
- **Corporate Experience Timeline:** Full-width 12-column rows (4 columns metadata / 8 columns highlights and stack tags) separated by hairline rules.
- **Skills Matrix & Credentials:** Border-collapsed 3-column grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) above a 3-column credential card row.
- **Direct Static Contact:** Single framed 12-column panel (7 columns actions / 5 columns availability and links with a vertical rule on `lg`).

The header sticks directly beneath the fixed `4px` signal-orange top bar (`top-[4px]`, height `64px` mobile / `70px` desktop). On viewports below `md` (`768px`), primary links relocate into a compact horizontal mobile nav strip with `44px` minimum touch targets.

## Elevation & Depth

This system is deliberately flat with zero decorative drop shadows, ambient glows, or z-depth box stacking. Depth and grouping are achieved strictly through tonal stepping between three warm matte paper tiers (`paper-muted` → `paper` → `paper-light`), crisp `1px` hairline borders (`rule` and `rule-strong`), and high-contrast ink inversion (`ink` background with `paper` text on active tabs and core architecture nodes).

The only translucent surface in the entire site is the sticky header (`bg-paper/95` with `backdrop-blur-[4px]`), allowing scrolled content to register lightly underneath without breaking the planar paper illusion.

### Named Rules
**The Flat-By-Default Rule.** Zero `box-shadow` utilities are used anywhere in the system. Separation relies on tonal paper stepping and `1px` hairline rules.

## Shapes

Every structural silhouette is sharp and rectilinear (`0px` border radius): buttons, cards, filter tabs, image frames, skill cells, accordion panels, scrollbars, and diagram nodes share strictly squared corners that mirror drafted technical plates.

The sole exception is the tiny circular status indicator dot (`rounded-full`, `6px–10px` diameter) used beside flagship project titles, active employment periods, live availability, active filter tabs, and architecture diagram flow badges. Thin `18px × 18px` CSS crosshair registration marks (`.reg-cross`) anchor corners of the hero sheet and architecture diagram plates.

## Components

Tactile, drafted, and unambiguous: every interactive element signals state through high-contrast color inversion, border darkening, or a signal-orange indicator rather than soft elevation changes.

### Buttons
- **Shape:** Sharp rectilinear corners (`0px` radius). Minimum height `40px–46px` for comfortable keyboard and mobile touch targeting.
- **Primary (`button-primary`):** Solid signal orange (`#e04f26`) with pure white text (`#ffffff`), `10px 20px` padding, `14.5px–15px` semibold label, and trailing arrow glyph (`→`). Transitions background to `#c9411b` on hover over `200ms ease-in-out`.
- **Secondary / Outline (`button-secondary`):** Paper fill (`#e6e6e3` or `paper-light` at 60%) with graphite charcoal text (`#16171a`) and `1px` border (`ink` or `ink/70`). Inverts to `#16171a` background with `#e6e6e3` text on hover.
- **Copy Email Utility (`button-copy-active`):** Starts as a monospace secondary outline button (`46px` height) with a `16px` Lucide copy icon. On successful copy, transitions to solid `#e04f26` fill, `#e04f26` border, white text, and check icon for `2400ms` with `aria-live="polite"`.
- **Focus:** Global `2px solid #e04f26` outline with `2px` offset (`:focus-visible`).

### Filter Tabs & Chips
- **Filter Tabs (`filter-tab`, `filter-tab-active`):** Squared `40px`-height monospace tabs (`12px`, `0.02em` tracking). Inactive tabs use `#efefec` background, `#45484f` text, and `#c5c7c2` border, darkening border/text to `#16171a` on hover. Selected tab inverts to `#16171a` background, `#e6e6e3` text, and displays a leading `6px` circular signal-orange dot.
- **Skill / Stack Tags:** Flat `0px` bordered metadata pills (`11px` mono or `13.5px` sans) on `paper` or `paper-light/60` with `1px` `#c5c7c2` border and zero interactive hover effect.

### Cards / Containers
- **Corner Style:** Strictly squared (`0px` radius).
- **Background:** `#efefec` at 35%–70% opacity over `#e6e6e3` canvas.
- **Shadow Strategy:** None; flat tonal layering per the Flat-By-Default Rule.
- **Border:** `1px solid #c5c7c2`, shifting to `1px solid #16171a` on interactive card hover (`200ms ease-in-out`).
- **Internal Padding:** `20px–24px` (`p-5 md:p-6`); media/schematic zones sit flush inside `1px` inner rules.

### Navigation
- **Header:** Sticky single-row bar (`top-[4px]`, `64px` mobile / `70px` desktop) on translucent warm paper with bottom `1px` `#c5c7c2` border.
- **Brand Mark:** Uppercase Cairo bold wordmark (`19px–21px`, `-0.02em`) paired with a desktop-only monospace system tag.
- **Links & Locale Toggle:** `14px` medium sans links shifting to `#e04f26` on hover. Bilingual `EN / ES` monospace switch marks the active locale in bold `#16171a` with a `2px` signal-orange underline (`decoration-signal decoration-2`).
- **Mobile Treatment:** Below `768px`, primary navigation drops into a scrollable second row inside the header with `44px` minimum tap height.

### Index Accordion & Architecture Diagram
- **Index Accordion (Projects `03–06`):** Hairline-divided `44px+` rows using CSS `grid-template-rows: 0fr -> 1fr` over `300ms ease-in-out`. Right-aligned `#e04f26` SVG chevron rotates `180deg` over `260ms ease-in-out` when expanded.
- **Architecture Diagram (`ArchitectureDiagram.tsx`):** Framed `#efefec` plate marked with four corner `.reg-cross` crosshairs, a header bar with monospace code and signal-dotted flow pill, and a 3-column grid of flow nodes linked by `→` markers. Nodes come in three calibrated variants:
  - **Default (`diagram-node-default`):** `#e6e6e3` fill, `1px` `#9fa29c` border, `#16171a` text.
  - **Accent (`diagram-node-accent`):** `#e6e6e3` fill, `1px` `#e04f26` border (70% opacity), signal tag and `6px` dot.
  - **Dark (`diagram-node-dark`):** Inverted `#16171a` fill and border with `#e6e6e3` text for core engines/APIs.

## Do's and Don'ts

### Do:
- **Do** reserve `#e04f26` strictly for the 4px top edge stripe, active indicators, focus rings, directional diagram markers, and primary CTA buttons (**The Signal Ration Rule**).
- **Do** keep every container, button, tab, tag, and diagram node strictly sharp (`0px` border radius), allowing `9999px` only for tiny `6px–10px` status dots.
- **Do** use `1px` hairline rules (`#c5c7c2` and `#9fa29c`) and tonal paper stepping (`#dcdcd7`, `#e6e6e3`, `#efefec`) instead of shadows to separate sections and panels (**The Flat-By-Default Rule**).
- **Do** apply `tabular-nums` with JetBrains Mono on all project indices (`01–06`), dates, and schematic codes (**The Tabular Index Rule**).
- **Do** maintain `44px` minimum interactive touch targets on mobile navigation links and buttons, plus `prefers-reduced-motion: reduce` overrides for parallax and view transitions.

### Don't:
- **Don't** add drop shadows, ambient glows, gradients, or rounded corners (`>= 4px`) to cards, buttons, tabs, or inputs.
- **Don't** introduce secondary accent colors (blues, greens, purples) for badges, success states, or diagram nodes; even the copied email state uses `#e04f26`.
- **Don't** flood large hero sections or card backgrounds with signal orange; keep the canvas warm matte grey paper (`#e6e6e3`).
- **Don't** bypass `2px solid #e04f26` `:focus-visible` outlines or rely on low-contrast text below WCAG AA.
