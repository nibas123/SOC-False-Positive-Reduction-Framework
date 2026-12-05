# SentinelAI – Feature-by-Feature Functional Documentation

**Platform Name:** SentinelAI (Enterprise Edition)  
**Tagline:** AI-Powered Security Intelligence  
**Purpose:** An intelligent security alert management, false-positive reduction, and threat prioritization platform designed for Security Operations Centers (SOCs).

---

## 1. Executive Summary (What SentinelAI Does)

Modern Security Operations Centers receive thousands of automated security alerts every day from network monitors, firewalls, and SIEM (Security Information and Event Management) tools. Over **70%** of these alerts are **false positives**—routine, harmless activities such as scheduled vulnerability scans, automated database backups, or normal system clock updates. Because analysts have to manually review this noise, they experience **alert fatigue**, which slows down response times and increases the risk of missing real cyberattacks.

**SentinelAI** acts as an intelligent filtering and prioritization layer on top of existing security monitoring tools. Every incoming security event passes through a multi-stage AI analysis pipeline that evaluates threat probability, statistical anomalies, and historical user/system behavior. Benign noise is automatically suppressed, while genuine threats are prioritized, explained in plain language, grouped into correlated incidents, and routed to analysts for fast decision-making.

---

## 2. Global Navigation & Workspace Layout

Every screen in SentinelAI shares a consistent, enterprise-grade workspace layout designed for clarity and rapid decision-making:

### A. Left Navigation Sidebar
- **Brand Identity:** Displays the **SentinelAI Enterprise** shield logo and subtitle (*AI-Powered Security Intelligence*).
- **6 Core Sections:**
  1. **Overview** – Main SOC operations dashboard.
  2. **Security Alerts** – Full searchable alert queue with a live badge showing the total alert count.
  3. **Alert Investigation** – Deep-dive forensic inspection and AI explanation view.
  4. **Incidents** – Correlated multi-alert attack cases with a live badge showing active incident count.
  5. **AI Analytics** – Research benchmarks, alert reduction statistics, and model comparisons.
  6. **Model Management** – Model specification registry, analyst feedback history, and continuous retraining controls.
- **Operational Footer:** Shows system health (**Operational** with a live green indicator), active role (**SOC Analyst**), and engine version (**v1.4.2 – Production Cluster**).

### B. Top Header Bar
- **Dynamic Breadcrumbs:** Clearly shows the current screen path (e.g., `SentinelAI / Overview`).
- **Live Cluster Status Pill:** Displays `ENTERPRISE SOC CLUSTER: ONLINE • LIVE MONITORING`.
- **Current Date Display:** Shows the formatted current operating date.
- **Notification Bell:** Clicking the bell displays a live summary of high-confidence threat alerts awaiting analyst review.
- **Analyst Profile Badge:** Identifies the active user (**SOC Analyst – Tier-2 Incident Response**).

### C. Non-Intrusive Toast Notifications
- Whenever an analyst saves feedback, updates an incident status, adds a note, or retrains the AI model, a temporary pop-up confirmation appears in the bottom-right corner so the user always gets immediate feedback.

---

## 3. Feature-by-Feature Breakdown

---

### Feature 1: Security Operations Overview (Main Dashboard)
**Menu Item:** `Overview`

The Overview screen gives SOC managers and analysts an immediate snapshot of security operations, alert volume reduction, and urgent threats.

#### What It Includes:
1. **Top Status Bar:**
   - Displays the operational status badge (`INGESTION ENGINE: ACTIVE • REAL-TIME TELEMETRY`).
2. **Four Key Performance Indicator (KPI) Cards:**
   - **Total Security Alerts (12,482 ingested):** Shows total alert volume entering the platform along with a `+4.2% vs historical baseline` trend indicator.
   - **Likely False Positives (8,921):** Highlights benign alerts automatically suppressed (**71.5% Filtered**), demonstrating alert fatigue reduction.
   - **Potential Threats (304):** Highlights high-priority threats (**2.4% of total ingest volume**) needing analyst attention.
   - **Correlated Incidents (27 active cases):** Tracks multi-stage security campaigns, highlighting **3 Critical** cases requiring immediate triage.
3. **Interactive Data Visualizations:**
   - **Security Alert Trends – Last 7 Days:** A dual-line area chart comparing daily *Raw Ingested* alerts (grey) against *AI Prioritized* alerts (blue), visually proving how ~1,800 daily alerts are reduced to ~490 actionable alerts.
   - **Risk Distribution:** A doughnut chart and numerical summary breaking down alerts across **Critical (128)**, **High (476)**, **Medium (2,957)**, and **Low (8,921)** severity levels.
   - **AI Alert Classification:** Visual progress bars showing the split between *Likely False Positive*, *Requires Investigation*, and *Potential Threat*.
4. **High-Priority Security Incidents Preview:**
   - Displays the top 3 active incidents with their IDs, severity badges (`Critical` / `High`), summaries, correlated alert counts, and direct links to review them.
5. **Recent Security Alerts Table:**
   - A quick-access table showing **Alert ID, Alert Name, Source IP, Destination IP, Detection Type, AI Classification, Risk Level & Score, Timestamp**, and an **Investigate** action button.
   - Includes instant text search, **Risk Level** filter, **AI Classification** filter, and page-by-page pagination (6 alerts per page).

---

### Feature 2: Security Alert Management
**Menu Item:** `Security Alerts`

This page serves as the central workbench where analysts browse, filter, sort, and triage the complete inventory of security alerts.

#### What It Includes:
1. **Live Alert Counter:**
   - Shows the exact total number of alerts currently in the catalog.
2. **Comprehensive Search & Filter Toolbar:**
   - **Keyword Search:** Filters alerts instantly by Alert Name, Alert ID (e.g., `ALT-1082`), Source IP, Destination IP, or detection rule name.
   - **Risk Level Filter:** Narrow down by `All Levels`, `Critical`, `High`, `Medium`, or `Low`.
   - **AI Classification Filter:** Narrow down by `Likely False Positive`, `Potential Threat`, or `Requires Investigation`.
   - **Detection Type Filter:** Filter by detection method (`Behavioral Threshold`, `ML Anomaly`, `Signature Heuristic`, `Rule-Based SIEM`, `Threat Intel Match`, `SentinelAI Deep Inspection Pipeline`).
   - **Sorting Options:** Sort alerts by *Risk Score (High to Low)*, *Risk Score (Low to High)*, *Timestamp (Newest)*, or *Alert ID*.
   - **One-Click Reset:** Restores all filters and search text back to default.
3. **Detailed Alert Table & Pagination:**
   - Displays alert rules, source/destination endpoints with protocol/port, AI triage badges, numeric risk scores out of `100`, timestamps, and current workflow status (`New`, `Under Investigation`, `Confirmed Threat`, `Dismissed (False Positive)`, or `Escalated`).
   - Displays 8 alerts per page with **Previous / Next** navigation controls.
   - Clicking **Investigate →** on any row opens that exact alert in the Deep Investigation screen.

---

### Feature 3: Alert Deep Investigation & Explainable AI
**Menu Item:** `Alert Investigation`

When an analyst needs to understand *why* SentinelAI flagged or dismissed a specific alert, this screen provides full forensic context, transparent reasoning, and triage actions.

#### What It Includes:
1. **Quick Alert Switcher:**
   - A dropdown at the top right lets analysts switch between any alert in the system without leaving the investigation screen.
2. **Alert Telemetry Overview Card:**
   - Shows the Alert ID, Alert Name, Severity badge, Source Endpoint, Destination Target, Protocol/Port, Event Timestamp, Triggered Detection Rule, and Detection Type.
3. **AI Multi-Stage Risk Assessment:**
   - Displays four individual score meters with progress bars:
     - **Threat Probability (%)** – Likelihood of a known threat pattern.
     - **Anomaly Score (%)** – How unusual the event is compared to normal activity.
     - **Behavioural Risk (%)** – Deviation from normal user or machine behavior.
     - **Final Risk Score (/100)** – Overall combined priority score.
   - **AI Reasoning Summary:** A plain-English explanation describing what happened (for example: *47 authentication failures within 120 seconds followed immediately by a successful root session*).
4. **Explainable AI (XAI) Feature Attribution:**
   - Uses **SHAP TreeExplainer Attribution** bars to show which specific factors influenced the AI's decision:
     - **Red positive bars** show factors pushing the alert toward a threat (e.g., *Login Failure Velocity +38%*, *Unusual Geolocation ASN +24%*, *Off-Hours Administrative Access +19%*).
     - **Green negative bars** show factors proving the event is safe/false positive (e.g., *Known Scanner Whitelist Asset -45%*, *Maintenance Schedule Match -32%*).
5. **Analyst Triage Decision & Feedback Loop:**
   - Analysts can type custom investigation notes and choose one of three actions:
     - **Confirm Threat** (Marks alert as a confirmed threat).
     - **Mark as False Positive** (Dismisses the alert as benign noise).
     - **Escalate Incident** (Flags the alert for higher-tier incident response).
   - Once submitted, the decision and analyst notes are saved immediately, displayed in a confirmation card on the alert, reflected in the Security Alerts table, and sent to **Model Management** for future learning.
   - Also includes a quick button (**Open Incident Console →**) to jump to correlated incidents.

---

### Feature 4: Security Incidents Management
**Menu Item:** `Incidents`

Instead of forcing analysts to investigate dozens of isolated alerts one by one, SentinelAI groups related threats targeting the same user, host, or IP address into unified **Incidents**.

#### What It Includes:
1. **Master-Detail Case Layout:**
   - **Left Panel (Correlated Cases List):** Lists all active incidents (such as *Coordinated Multi-Vector Authentication Attack on Active Directory*, *Anomalous Cloud Privilege Escalation & Impossible Travel*, and *Suspicious Workstation Data Staging & Exfiltration Attempt*), showing severity badges, correlated alert counts, and status.
   - **Right Panel (Case Detail Workspace):** Displays complete details for the selected incident.
2. **Incident Status Management:**
   - Analysts can update an incident's status directly via a dropdown between `Open`, `Investigating`, `Contained`, and `Closed`.
3. **Forensic Context & MITRE ATT&CK Mapping:**
   - **Incident Summary:** High-level narrative of the multi-step attack.
   - **Common Pivoting Entity:** Identifies the shared IP address, hostname, or user account connecting the alerts.
   - **MITRE ATT&CK Mapping:** Automatically maps the incident to standard cybersecurity attack techniques and tactics (such as `T1110.001 – Password Guessing & Brute Force`, `T1078.004 – Valid Accounts: Cloud Accounts`, and `T1048.003 – Exfiltration Over Alternative Protocol`).
4. **Correlated Attack Timeline:**
   - A chronological, color-coded visual timeline showing how the attack unfolded step by step over time.
5. **Correlated Alerts In Scope:**
   - Displays clickable alert badges (e.g., `ALT-1082`, `ALT-1088`) that link directly to the Alert Investigation page for deeper inspection.
6. **Analyst Investigation Notes:**
   - Shows existing response actions taken by the SOC team and allows analysts to type and append new notes in real time.

---

### Feature 5: AI Analytics & Research Benchmarks
**Menu Item:** `AI Analytics`

This page presents the quantitative effectiveness, accuracy benchmarks, and architectural design of the SentinelAI framework.

#### What It Includes:
1. **SOC Alert Fatigue Reduction Impact:**
   - Visualizes how **12,482** original raw SIEM alerts were filtered down to **3,561** alerts requiring human investigation, eliminating **8,921** false positives—achieving **71.5% Alert Suppression**.
2. **SentinelAI Model Performance Metrics:**
   - **Precision:** `94.2%` (accuracy of threat alerts).
   - **Recall:** `91.8%` (capture rate of genuine malicious events).
   - **F1-Score:** `93.0%` (overall balanced effectiveness).
   - **False Positive Rate (FPR):** `5.8%` (kept below a 6% threshold).
3. **Model Architecture Comparison Chart:**
   - A grouped bar chart comparing **Logistic Regression**, **Random Forest**, **XGBoost**, and the **SentinelAI Hybrid** framework across Precision, Recall, F1 Score, and False Positive Rate.
4. **Framework Core Research Modules (5 Pillars):**
   - Explains the five core capabilities in accessible terms:
     1. *Supervised ML Classification* (Random Forest)
     2. *Isolation Forest Anomaly Detection*
     3. *Behavioural Baseline Profiling*
     4. *Context-Aware Risk Scoring*
     5. *Explainable AI (XAI)*
5. **System Architecture Position:**
   - Explains clearly how SentinelAI integrates between raw SIEM engines (such as Splunk, Elastic, or Microsoft Sentinel) and human SOC analysts, displaying the end-to-end 9-step workflow.

---

### Feature 6: Model Management & Active Learning
**Menu Item:** `Model Management`

This page governs the AI engine's configuration, tracks human analyst feedback, and demonstrates continuous model improvement.

#### What It Includes:
1. **Active Model Artifact Overview:**
   - Displays details of the **SentinelAI Hybrid Decision Model** (`Version 1.4.0`, status `Active Production`):
     - **Classification Engine:** Random Forest (150 Trees, Gini Impurity, Max Depth 16)
     - **Anomaly Detection:** Isolation Forest (100 Estimators, Contamination 0.05)
     - **Explainability (XAI):** SHAP Feature Attribution (TreeExplainer Kernel Approximations)
     - **Inference Execution:** High-Throughput TensorRT / ONNX (Sub-10ms latency)
2. **Continuous Active Learning & Model Retraining:**
   - Tracks the live count of **Pending Ground Truth Feedback** submitted by analysts across the platform.
   - Clicking **Execute Model Retraining** runs a multi-step retraining progress workflow (*Ingesting analyst feedback* → *Recomputing Random Forest split entropies* → *Updating Isolation Forest anomaly centroids* → *Calibrating probability thresholds*), advancing the model version from `1.4.0` to `1.4.1` and updating its status to `Active Production (Retrained)`.
3. **Analyst Feedback History Log:**
   - Lists every triage decision recorded by analysts (Alert ID, Action taken, Analyst Notes, Timestamp) with running totals for **Confirmed Threats**, **False Positives**, and **Escalated** alerts.

---

## 4. How All Features Work Together (End-to-End Flow)

All six sections of SentinelAI share a unified live state, meaning actions taken on one screen automatically update the rest of the application:

1. **Overview & Prioritization:** SOC analysts start on **Overview** to monitor total ingested alert volume, suppressed false-positive rates (71.5%), trend charts, and high-priority incidents.
2. **Search & Triage:** Analysts browse and filter the full alert queue in **Security Alerts** by severity, classification, detection method, or IP/ID.
3. **Human Verification:** Opening any alert in **Alert Investigation** reveals its multi-stage risk scores, plain-language explanation, and SHAP attribution bars. Clicking **Confirm Threat**, **Mark as False Positive**, or **Escalate Incident** with notes immediately updates the alert's status.
4. **Incident Correlation:** Multi-stage attacks sharing common hosts, users, or IP addresses are tracked in **Incidents** with MITRE ATT&CK mapping, chronological timelines, and collaborative analyst notes.
5. **Continuous Improvement:** Analyst triage decisions are logged in **Model Management**, where **Execute Model Retraining** incorporates the feedback to recalibrate and refine the AI decision boundaries.
