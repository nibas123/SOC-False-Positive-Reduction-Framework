---
name: SentinelAI
description: AI-Driven Security Alert Management Platform (M.Tech SOC Framework)
colors:
  primary: "#2563EB"
  primary-hover: "#1D4ED8"
  primary-light: "#EFF6FF"
  primary-dark: "#1E40AF"
  neutral-bg: "#F8FAFC"
  card-bg: "#FFFFFF"
  border-subtle: "#E2E8F0"
  scrollbar-track: "#F1F5F9"
  scrollbar-thumb: "#CBD5E1"
  scrollbar-thumb-hover: "#94A3B8"
  text-primary: "#0F172A"
  text-secondary: "#475569"
  text-slate-500: "#64748B"
  text-muted: "#94A3B8"
  risk-critical: "#E11D48"
  risk-high: "#F59E0B"
  risk-medium: "#3B82F6"
  risk-low: "#10B981"
  status-operational: "#10B981"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.25
  heading:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.35
  body:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  mono:
    fontFamily: "JetBrains Mono, Fira Code, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
  micro:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.3
  nano:
    fontFamily: "Inter, system-ui, -apple-system, sans-serif"
    fontSize: "10px"
    fontWeight: 600
    lineHeight: 1.2
rounded:
  xs: "3px"
  sm: "6px"
  md: "8px"
  lg: "12px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    rounded: "{rounded.md}"
    padding: "8px 16px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  card-default:
    backgroundColor: "{colors.card-bg}"
    rounded: "{rounded.lg}"
    padding: "20px"
---

## Overview

SentinelAI is an institutional, high-clarity SOC intelligence platform designed for Tier 1/2 analysts and cybersecurity researchers. It prioritizes rapid scanability, high text contrast, calm light grounds, restrained blue accents, and unambiguous risk telemetry over decorative fluff or neon novelty styling.

## Colors

- **Primary Brand / Action:** Cobalt Blue (`#2563EB`) and Dark Cobalt (`#1D4ED8`) for primary commands, active routes, and prioritized signal indicators.
- **Backgrounds:** Clean crisp neutral canvas (`#F8FAFC`, `#F1F5F9`) with elevated pure white cards (`#FFFFFF`).
- **Borders & Dividers:** 1px hairline borders in Slate-200 (`#E2E8F0`) providing structured grouping without visual clutter.
- **Scrollbars:** Track (`#F1F5F9`), Thumb (`#CBD5E1`), Thumb Hover (`#94A3B8`).
- **Risk Severity Scale:**
  - Critical: Crimson / Rose (`#E11D48`)
  - High: Amber / Orange (`#F59E0B`)
  - Medium: Sky / Azure (`#3B82F6`)
  - Low / Benign: Emerald (`#10B981`)
- **Text:** Slate-900 (`#0F172A`) for high-contrast primary text, Slate-600 (`#475569`) for supporting labels, Slate-400 (`#94A3B8`) for secondary metadata.

## Typography

- **Primary Interface Font:** Inter (or modern system sans stack) calibrated with clean vertical rhythms.
- **Telemetry & Data Font:** JetBrains Mono for IP addresses, CIDR blocks, port numbers, event IDs, timestamps, and model evaluation metrics.
- **Micro & Nano Scales:** 11px micro labels for secondary table metadata and 10px nano badges for uppercase status indicators.
- **Hierarchy:** No kickers or eyebrows above titles. Titles carry their own weight (`text-2xl font-bold`). Section headers use `text-base font-semibold`.

## Layout

- **Persistent Navigation:** 260px Slate-900 sidebar with high-contrast active state indicators and operational heartbeat footer.
- **Top Bar:** 64px white header with breadcrumb path, date/time, and prominent "DEMO ENVIRONMENT – SIMULATED DATA" research indicator.
- **Content Grids:** Standard 12-column and responsive 4-column cards with consistent 24px gutters.

## Elevation & Depth

- **Depth Strategy:** Bounded 1px hairline borders (`border-slate-200`) combined with subtle, soft blur shadows (`shadow-sm` or `shadow-md`).
- **Refused:** No harsh neobrutalist block shadows, no glowing neon haloes, and no multi-layered gradient glassmorphism.

## Shapes

- **Cards & Containers:** `rounded-xl` (12px) for cards, `rounded-lg` (8px) for buttons and inputs, `rounded-md` (6px) for badges and chips, `rounded-xs` (3px) for scrollbars.
- **Status Pills:** `rounded-full` (9999px) with accompanying status dots.

## Components

- **Visual Processing Pipeline:** 9 distinct sequential nodes connected by directional animation flows. Active stage highlighted with blue accent ring and pulse status indicator.
- **Explainable AI (XAI) Attribution Bars:** Two-way contribution meters displaying positive (threat driving) and negative (benign driving) SHAP factors.
- **Data Tables:** Dense, clean tabular view with sticky headers, alternate row hover highlights, and right-aligned action buttons.

## Do's and Don'ts

### Do's
- Keep the light theme crisp, clear, and readable in high ambient lighting.
- Format all IP addresses, hashes, event IDs, and numerical percentages with monospace figures.
- Explicitly label all demo figures, synthetic models, and SHAP explanations as simulated research data.
- Ensure all buttons, filters, pagination, and feedback loops update living frontend state.

### Don'ts
- Do not use dark neon "hacker" aesthetics or illegible low-contrast text.
- Do not use kickers or eyebrows above headers.
- Do not use gradient text.
- Do not use dead buttons or unfunctional dummy controls.
