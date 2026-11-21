# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Angular 19+, TypeScript, Tailwind CSS, Lucide icons, Apache ECharts, Angular Material (code-led, Operate mode)

## Users

Primary user: SOC Analyst (Tier 1/2 Security Operations Center analyst) monitoring, triaging, and investigating high-volume security alerts; secondary audience: M.Tech project academic evaluators and cybersecurity researchers evaluating alert fatigue reduction and AI-driven triage frameworks.

## Product Purpose

SentinelAI acts as an intelligent AI-driven alert analysis, false-positive reduction, and prioritization layer placed on top of Security Information and Event Management (SIEM) systems. It processes raw and normalized security events through a multi-stage machine learning and behavioral pipeline to distinguish benign anomalies (likely false positives) from genuine threats, reducing SOC analyst alert fatigue by over 70%.

## Positioning

Unlike traditional static SIEM rule systems that flood analysts with unprioritized alerts or opaque black-box AI tools, SentinelAI provides transparent, multi-stage AI reasoning (Supervised Classification + Isolation Forest Anomaly Detection + Behavioral Baseline Profiling + Simulated SHAP Explanations) alongside a real-time Live Simulation Console that visually demonstrates the exact event pipeline execution and feeds continuous analyst feedback into the model.

## Operating Context

Enterprise Security Operations Centers (SOCs) monitoring 24/7 security telemetries. High-stress environment where rapid decision-making, high contrast, clean typography, low visual noise, and explainable evidence are critical. Evaluated during research thesis defense and technical demonstrations.

## Capabilities and Constraints

- Fully client-side standalone Angular 19+ enterprise web application; no paid external APIs or backend required at this phase.
- Architecture ready for future Python FastAPI + PostgreSQL backend integration.
- Dedicated interactive Live Simulation Console with 9-stage animated visual pipeline, deterministic attack scenarios (Brute Force, Port Scan, Data Transfer, Login Anomaly, Normal Activity, Mixed), live streaming event feed, real-time AI decision panel, and post-simulation summary metrics.
- Global reactive state architecture (Angular Signals & RxJS) dynamically synchronizing simulation events, alert catalogs, incident correlation, dashboard KPIs, and analytical metrics.
- Full drill-down investigation with simulated SHAP feature attribution bars and analyst feedback loop (Confirm Threat, Mark False Positive, Escalate Incident).
- All simulated metrics, demo data, and AI decisions are clearly and ethically labeled as simulated research demonstrations.

## Brand Commitments

- Name: SentinelAI
- Tagline: AI-Powered Security Intelligence
- Tone: Crisp, authoritative, restrained, trustworthy, institutional enterprise cybersecurity.
- Visual Palette: Light-themed slate/navy foundation, pure white elevated cards, high-contrast crisp text, subtle borders, focused cobalt/azure blue primary accent, semantic risk color coding (Critical: Red-600, High: Orange-500, Medium: Amber-500, Low: Emerald-600).

## Evidence on Hand

- Standard benchmark dataset schemas referenced for realistic simulation: CICIDS2017, UNSW-NB15, and synthetic enterprise SOC event telemetry.
- Curated deterministic event sequence models for realistic SOC scenario demonstrations.
- Realistic network attributes: internal IP subnets (10.0.x.x, 192.168.x.x), public threat vectors (185.220.x.x, 45.33.x.x), MITRE ATT&CK techniques (T1110, T1046, T1048, T1078).

## Product Principles

1. Restraint Over Spectacle: Every visual element serves analyst comprehension, rapid triage, and actionable signal over decorative fluff.
2. Transparent Intelligence: Never present opaque scores without contextual behavioral evidence and explainable contributing factors.
3. Unified Living State: Events generated or processed anywhere immediately propagate across the dashboard, alert catalog, incident correlation, and metrics.
4. Professional Rigor: High typographic hierarchy, clean data grids, accessible contrasts, and crisp data visualization tailored for expert users.

## Accessibility & Inclusion

WCAG 2.1 AA compliant contrast ratios throughout, clear focus indicators, readable font scales (minimum 12px for micro-metadata, 14-16px for primary data), semantic HTML table structures, accessible badges, and ARIA labels.
