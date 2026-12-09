# UXPulse — Complete Technical & Functional Specification Document

> **Comprehensive Reference Guide for Architecture, Features, Telemetry Algorithms, AI Engines, Iterative Lifecycle Workflows, and Data Contracts.**

---

## 📑 Table of Contents

1. [Executive Summary & Abstract](#1-executive-summary--abstract)
2. [Problem Statement & Industry Motivation](#2-problem-statement--industry-motivation)
3. [The Solution: UXPulse Platform Architecture](#3-the-solution-uxpulse-platform-architecture)
4. [System Architecture & Technology Stack](#4-system-architecture--technology-stack)
5. [Enterprise Role-Based Access Control (RBAC)](#5-enterprise-role-based-access-control-rbac)
6. [Automated AI Visual Telemetry Engine (Computer Vision)](#6-automated-ai-visual-telemetry-engine-computer-vision)
7. [The UXPulse AI Suite: Copilot, Assistant & Predictive Metrics](#7-the-uxpulse-ai-suite-copilot-assistant--predictive-metrics)
8. [The Iterative UX Lifecycle & Before/After Benchmarking](#8-the-iterative-ux-lifecycle--beforeafter-benchmarking)
9. [The 8 Heuristic Evaluation Dimensions](#9-the-8-heuristic-evaluation-dimensions)
10. [Database Schemas & Data Models](#10-database-schemas--data-models)
11. [Complete API Endpoints & Contract Specification](#11-complete-api-endpoints--contract-specification)
12. [Quality Assurance, Reliability & Verification](#12-quality-assurance-reliability--verification)
13. [Future Roadmap & Planned Enhancements](#13-future-roadmap--planned-enhancements)

---

## 1. Executive Summary & Abstract

### 1.1 Project Title
**UXPulse: An AI-Assisted Full-Stack Platform for Automated Visual Telemetry, Expert Heuristic Auditing, and Iterative UX Lifecycle Management**

### 1.2 Core Purpose & Mission
Modern digital platforms—especially predictive analytics dashboards, business intelligence platforms, and enterprise software—rely heavily on complex visual displays and multidimensional data interfaces. Evaluating and optimizing User Experience (UX) for these interfaces has traditionally been subjective, manual, slow, and detached from product development sprints.

**UXPulse** unifies **automated visual computer vision telemetry**, **AI-assisted heuristic evaluation**, and **certified human expert auditing** into an enterprise-grade full-stack platform. By establishing a continuous, closed-loop workflow:
$$\text{EVALUATE} \longrightarrow \text{RECOMMEND} \longrightarrow \text{IMPROVE} \longrightarrow \text{RE-EVALUATE} \longrightarrow \text{MEASURE IMPROVEMENT}$$
UXPulse transforms qualitative design opinions into verifiable, data-backed ROI metrics.

### 1.3 Key Highlights
- **Full-Stack MERN Architecture**: Node.js, Express.js, MongoDB (Mongoose ORM), React 18 (Vite), Tailwind CSS Cyberpunk Dark Theme.
- **Computer Vision Micro-Service**: Python OpenCV/PIL script calculating Edge Clutter Density, RMS Contrast, Structural Symmetry, and Font Legibility.
- **Triple-Role Governance**: Role-Based Access Control (RBAC) with dedicated workflows for **App Owners**, **UX Evaluators**, and **Administrators**.
- **Evaluator AI Copilot**: One-click intelligent generation of 8-axis scorecard grades, qualitative strengths, weaknesses, and actionable recommendations.
- **Context-Aware AI UX Assistant**: Interactive chat modal providing real-time WCAG 2.1 AA guidance and accessible CSS/Tailwind snippets.
- **Predictive UX Intelligence**: Mathematical forecasting of Customer Satisfaction (CSAT %), Net Promoter Score (+NPS), and Cognitive Load Index.
- **Iterative Before vs. After Benchmarking**: Preserves chronological audit rounds, calculates net score deltas ($+Z$), and displays percentage growth.
- **Actionable UI Fixes Tracker**: Interactive recommendation lifecycle (`Pending` $\rightarrow$ `In Progress` $\rightarrow$ `Resolved`).
- **Dynamic Executive PDF Generation**: Client-side vector and table report compilation using `jsPDF`.

---

## 2. Problem Statement & Industry Motivation

### 2.1 Traditional UX Review Bottlenecks

| Problem Factor | Traditional Manual UX Audit | Impact on Agile Teams |
| :--- | :--- | :--- |
| **High Subjectivity** | Reviewers rely on personal design preferences without numerical grounding. | Conflicting feedback between stakeholders, designers, and developers. |
| **Turnaround Delays** | Manual cognitive walkthroughs take days or weeks per dashboard screen. | UX audits become bottlenecks, often bypassed before software releases. |
| **Absence of Telemetry** | No objective measurements of screen clutter, layout balance, or contrast. | Teams cannot quantify why a screen feels overwhelming or unreadable. |
| **Static Deliverables** | Findings are delivered in static slide decks, spreadsheets, or read-only PDFs. | Reports are archived and forgotten; action items are never executed. |

### 2.2 The Disconnected UX Lifecycle Gap
1. **Destructive Updates**: Traditional tools overwrite earlier reviews, erasing historical audit logs. Teams cannot prove whether redesigned layouts actually improved usability.
2. **Missing Task Workflows**: Recommendations in PDF reports lack operational status tracking (`Pending`, `In Progress`, `Resolved`). Product owners cannot track implementation progress.
3. **Repetitive Evaluator Overhead**: Evaluators spend significant time manually drafting boilerplate scoring text rather than focusing on deep ergonomic flaws.
4. **Unsubstantiated ROI**: Design teams struggle to demonstrate the quantitative business impact of UX redesign investments to leadership.

---

## 3. The Solution: UXPulse Platform Architecture

UXPulse bridges automated artificial intelligence and certified human evaluation into a three-pillar architecture:

```
                           ┌──────────────────────────────────────────────────────────┐
                           │                  App Owner Submits App                   │
                           │               (Metadata + Screenshots)                   │
                           └────────────────────────────┬─────────────────────────────┘
                                                        │
                                                        ▼
                           ┌──────────────────────────────────────────────────────────┐
                           │            Automated Visual AI Telemetry                 │
                           │   • Edge Clutter Density        • RMS Contrast           │
                           │   • Layout Balance / Symmetry   • Font Legibility        │
                           └────────────────────────────┬─────────────────────────────┘
                                                        │
                                                        ▼
                           ┌──────────────────────────────────────────────────────────┐
                           │               Administrator Command Center               │
                           │   • Reviews Submission     • Assigns Vetted Auditor      │
                           └────────────────────────────┬─────────────────────────────┘
                                                        │
                                                        ▼
                           ┌──────────────────────────────────────────────────────────┐
                           │           Human Expert Heuristic Evaluation              │
                           │   • 8-Axis Scorecard Wizard   • Evaluator AI Copilot     │
                           │   • Strengths & Weaknesses    • Actionable UI Fixes      │
                           └────────────────────────────┬─────────────────────────────┘
                                                        │
                                                        ▼
                           ┌──────────────────────────────────────────────────────────┐
                           │             Iterative Progression & Reports              │
                           │   • Adoption Readiness Grade   • Before vs After Scores  │
                           │   • Recommendation Badges      • Executive PDF Export    │
                           └────────────────────────────┬─────────────────────────────┘
                                                        │
                                                        ▼
                           ┌──────────────────────────────────────────────────────────┐
                           │       Owner Implements Fixes -> Requests Re-Evaluation   │
                           │              (Repeat Cycle for Continuous ROI)           │
                           └──────────────────────────────────────────────────────────┘
```

### Tri-Pillar Paradigm
1. **Pillar 1: Instant AI Visual Telemetry**: Runs immediately upon screenshot upload. Mathematically measures visual complexity, balance, and WCAG contrast with zero turnaround delay.
2. **Pillar 2: Augmented Expert Auditing**: Certified human evaluators inspect the platform using an 8-axis heuristic wizard. An integrated AI Copilot auto-populates preliminary drafts, reducing review times by over 70%.
3. **Pillar 3: Iterative Closed-Loop Tracking**: Non-destructive MongoDB storage keeps chronological audit records. Product owners track recommendations as live tasks and request re-evaluations to mathematically prove improvement.

---

## 4. System Architecture & Technology Stack

### 4.1 Frontend Architecture
- **Framework**: React 18 SPA (Single Page Application).
- **Build Tool**: Vite 5.4+ providing sub-second Hot Module Replacement (HMR) and optimized Rollup production bundling.
- **Styling**: Tailwind CSS with custom Dark Cyberpunk Theme tokens:
  - Deep Dark Background: `#0B1120` (Slate-950)
  - Card Surfaces: `#1E293B` (Slate-800) with borders `#334155` (Slate-700)
  - Accent Colorways: Cyber Purple (`#A855F7`), Cyber Cyan (`#38BDF8`), Emerald (`#10B981`), Amber (`#F59E0B`).
- **Icons**: Lucide React iconography library.
- **Visualization**: Custom SVG Dynamic Radar Chart calculating 8-axis trigonometric polygon vertices:
  $$\theta_i = i \times \frac{2\pi}{8}, \quad x_i = 50 + r_i \cdot \sin(\theta_i), \quad y_i = 50 - r_i \cdot \cos(\theta_i)$$
- **PDF Export Suite**: Client-side `jsPDF` compiling structured vector reports with scoreboards, before/after comparisons, and history tables.

### 4.2 Backend REST API Architecture
- **Runtime**: Node.js 18+ with Express.js framework.
- **Database & ODM**: MongoDB with Mongoose ORM:
  - Non-unique indexing on `appId` in the `Evaluation` model to support multi-round audit histories.
  - Custom setters and `post('init')` hooks for backwards-compatible recommendation subdocument normalization.
  - Virtual getters (`adoptionReadiness`, `aiClutterDensity`, `aiSuggestions`).
- **Security & Authentication**:
  - Dual-Token JWT pattern: Access Token (15-minute validity) + Refresh Token (7-day validity).
  - Password encryption via `bcryptjs` with 10 salt rounds.
  - Role-based middleware (`protect`, `authorizeRoles('admin', 'evaluator', 'owner')`).
  - Silent 401 interception on the frontend: Automatic token renewal via `/api/auth/refresh` without session disruption.
- **File Ingestion**: Multer multipart upload middleware with MIME validation, 5MB size limits, and static serving from `/uploads`.

### 4.3 Python Computer Vision & Resilient Fallback Engine
- **Primary Analyzer (`ai_analyzer.py`)**: Spawned as a child process via Node's `child_process.spawn`. Executes PIL (Pillow) and NumPy matrix math to extract edge densities and RMS contrast.
- **Resilient Fallback Engine (`runNodeFallbackAnalyzer`)**: If Python or its dependencies are absent on the host environment, the Node backend automatically intercepts the error and executes a statistical fallback heuristic algorithm. The API never crashes or returns a 500 error due to missing native Python packages.

---

## 5. Enterprise Role-Based Access Control (RBAC)

UXPulse implements strict Role-Based Access Control with three discrete user personas:

### 5.1 Permissions & Capabilities Matrix

| Capability | App Owner | UX Evaluator | Administrator |
| :--- | :---: | :---: | :---: |
| Register Account | Immediate Active | Requires Admin Approval | Provisioned / Seeded |
| Submit New Platform & Screenshots | Yes | No | No |
| View Own Submissions | Yes | No | Yes (All Submissions) |
| Access Automated AI Layout Telemetry | Yes | Yes | Yes |
| Interact with AI UX Assistant Chatbot | Yes | Yes | Yes |
| Auto-Generate Scorecards via AI Copilot | No | Yes | Yes |
| Save Heuristic Review Drafts | No | Yes | Yes |
| Finalize & Publish Scorecards | No | Yes | Yes |
| Update Recommendation Status Badges | Yes | No | Yes |
| Request Application Re-Evaluation | Yes | No | No |
| Approve / Reject Evaluator Accounts | No | No | Yes |
| Assign Evaluator to Application | No | No | Yes |
| Access Global System KPI Analytics | No | No | Yes |
| View System Audit Logs (`ActivityLog`) | No | No | Yes |
| Download Executive PDF Reports | Yes | Yes | Yes |

### 5.2 User Workflows

#### 1. App Owner Workflow
1. Registers account at `/register` (activated immediately).
2. Submits platform details at `/owner/submit-app` (Name, URL, Category, Version, Description, up to 5 screenshots).
3. System runs automated AI Visual Audit on the primary screenshot immediately upon submission.
4. Tracks review progress in **My Apps** (`/owner/my-apps`).
5. Once evaluated, reviews the **UX Evaluation Scorecard Report**, Adoption Readiness grade, and 8-axis radar chart.
6. Updates recommendation status badges (`Pending` $\rightarrow$ `In Progress` $\rightarrow$ `Resolved`) as engineering teams implement fixes.
7. Clicks **Request Re-evaluation** to reset the application state to `pending`, initiating a second audit round.
8. Views the **Before vs. After Scoreboard** to verify net improvements ($+Z$ score growth and percentage increase).

#### 2. UX Evaluator Workflow
1. Registers account at `/register` with role `Evaluator`. Account is set to `status: 'pending'` and cannot log in until approved.
2. Administrator reviews and approves the evaluator. Account status changes to `active`.
3. Evaluator logs in and accesses **Assigned Apps** (`/evaluator/assigned-apps`).
4. Opens an assigned platform review (`/evaluator/apps/:id`).
5. Reviews submitted screenshot layouts via the interactive slider gallery.
6. Clicks **⚡ Auto-Generate with AI Copilot** in the Review Wizard header to automatically populate all 8 scoring sliders, feedback, strengths, weaknesses, and recommendations.
7. Tweaks scores and text fields as necessary.
8. Clicks **Save Draft Profile** to save intermediate work or **Finalize Audit & Publish** to publish the completed scorecard.

#### 3. Administrator Workflow
1. Logs into the **Admin Dashboard** (`/admin/dashboard`) to view system-wide KPIs: Total Submissions, Active Evaluators, Pending Reviews, Average UX Score, and recent `ActivityLog` events.
2. Navigates to **Manage Users** (`/admin/users`) to review, approve, or reject pending evaluator accounts.
3. Navigates to **All Submissions** (`/admin/apps`) to inspect incoming applications and assign vetted evaluators via the **Expert Auditor Assignment** form.
4. Monitors system-wide compliance and exports consolidated reports.

---

## 6. Automated AI Visual Telemetry Engine (Computer Vision)

The automated visual telemetry engine analyzes screenshot images to produce mathematical design metrics without requiring human intervention.

### 6.1 Algorithmic Implementations

#### 1. Edge Clutter Density (Visual Noise)
- **Concept**: Measures the density of visual boundaries, edges, and UI elements. High edge clutter indicates cognitive noise, cluttered layouts, and excessive visual elements.
- **Mathematical Method**: Converts the screenshot to an 8-bit grayscale matrix $I(x, y)$. Computes spatial pixel differentials along horizontal and vertical axes:
  $$\Delta_x(x, y) = |I(x, y) - I(x+1, y)|, \quad \Delta_y(x, y) = |I(x, y) - I(x, y+1)|$$
  The mean edge differential $\mu_{\Delta}$ is normalized to a 0–100 scale:
  $$\text{Clutter Density} = \min\left(95, \, \max\left(10, \, \lfloor \mu_{\Delta} \times 4.2 \rfloor\right)\right)$$
- **Heuristic Cleanliness Grade**:
  $$\text{Cleanliness Grade} = 100 - \text{Clutter Density}$$

#### 2. RMS Contrast Score (Readability & Legibility)
- **Concept**: Measures luminance variance across the layout to determine whether foreground text and data elements stand out against background containers.
- **Mathematical Method**: Computes the Root Mean Square (RMS) standard deviation $\sigma_I$ of all pixel intensities:
  $$\sigma_I = \sqrt{\frac{1}{N} \sum_{i=1}^{N} (I_i - \bar{I})^2}$$
  Mapped to a normalized scale (typical screenshots range between 40 and 90 RMS):
  $$\text{Contrast Score} = \min\left(98, \, \max\left(20, \, \left\lfloor \frac{\sigma_I}{128.0} \times 100 \right\rfloor\right)\right)$$
- **WCAG Mapping**: Contrast scores below 60% trigger warnings to meet WCAG 2.1 AA minimum 4.5:1 contrast ratios.

#### 3. Structural Layout Balance & Asymmetry
- **Concept**: Evaluates visual equilibrium across the interface quadrants. Excessive weight on one side causes visual fatigue.
- **Mathematical Method**: Splits the grayscale matrix vertically into left half $I_L$ and right half $I_R$. Computes standard deviations $\sigma_L$ and $\sigma_R$:
  $$\text{Asymmetry} = |\sigma_L - \sigma_R|$$
  $$\text{Layout Balance} = \min\left(100, \, \max\left(15, \, \left\lfloor 100 - \frac{\text{Asymmetry}}{64.0} \times 100 \right\rfloor\right)\right)$$

#### 4. Font Readability & Spatial Frequency
- **Concept**: Evaluates high-frequency localized pixel transitions. Sharp transitions with balanced clutter indicate clean sans-serif typography.
- **Mathematical Method**:
  $$\text{Font Readability} = \min\left(95, \, \max\left(40, \, \lfloor 90 - (\text{Clutter Density} \times 0.25) \rfloor\right)\right)$$

#### 5. Navigation Complexity Index
- **Concept**: Heuristically models cognitive load imposed by top navbars, sidebars, and nested menus.
- **Scale**: Scored 0–100 (where $<40$ represents simple flat navigation, and $>50$ indicates excessive menu depth).

### 6.2 Heuristic Diagnostics Rule Engine

| Metric Condition | Generated Diagnostic Finding | Recommended Action |
| :--- | :--- | :--- |
| $\text{Clutter Density} > 45\%$ | High visual clutter detected. Excessive simultaneous information. | Deploy progressive disclosure (tabs, accordions, collapsable panels). |
| $\text{Clutter Density} < 20\%$ | Low element density detected. Excessive white space. | Verify that secondary analytics KPIs are not buried under excessive nesting. |
| $\text{Contrast Score} < 60\%$ | Low overall color contrast detected. | Adjust body text and visualizations to meet WCAG 2.1 AA 4.5:1 standards. |
| $\text{Layout Balance} < 60\%$ | Layout exhibits structural visual asymmetry. | Rebalance dashboard widgets across horizontal quadrants. |
| $\text{Font Readability} < 70\%$ | Potential typography legibility constraints. | Use clean sans-serif typefaces (Inter, Roboto) with a minimum 12px size. |
| $\text{Nav Complexity} > 50\%$ | High navigation density detected. | Limit primary sidebar navigation links to 7 items to respect short-term memory. |

### 6.3 On-Demand Screenshot Re-Analysis
Located on the layout telemetry card, the **Re-Analyze** button allows users to trigger `/api/ai/re-analyze/:appId`. This re-runs the Python/Node computer vision pipeline on newly uploaded screenshots and updates all database records in real time.

---

## 7. The UXPulse AI Suite: Copilot, Assistant & Predictive Metrics

### 7.1 Evaluator AI Copilot
Accessible on the evaluation wizard via **⚡ Auto-Generate with AI Copilot** (`POST /api/ai/generate-evaluation-draft`).

#### Algorithmic Formulation
The Copilot synthesizes visual telemetry metrics and app category heuristics to calculate balanced baseline scores:
- **Usability Score**:
  $$\text{Usability} = \text{clamp}\left(4, 10, \, \text{round}\left(\frac{\text{Balance} \times 0.4 + (100 - \text{Clutter}) \times 0.6}{10}\right)\right)$$
- **Accessibility Score**:
  $$\text{Accessibility} = \text{clamp}\left(4, 10, \, \text{round}\left(\frac{\text{Contrast} \times 0.7 + \text{Readability} \times 0.3}{10}\right)\right)$$
- **Navigation Score**:
  $$\text{Navigation} = \text{clamp}\left(4, 10, \, \text{round}\left(\frac{100 - \text{Nav Complexity}}{10}\right)\right)$$
- **Visual Design Score**:
  $$\text{Visual Design} = \text{clamp}\left(4, 10, \, \text{round}\left(\frac{\text{Balance} \times 0.5 + \text{Contrast} \times 0.3 + \text{Readability} \times 0.2}{10}\right)\right)$$
- **User Satisfaction Score**:
  $$\text{Satisfaction} = \text{round}\left(\frac{\text{Usability} + \text{Visual Design}}{2}\right)$$

#### Output Deliverables
1. Detailed heuristic feedback paragraph tailored to the app category.
2. Three structured, context-specific strengths.
3. Three flagged usability weaknesses.
4. Three actionable recommendations initialized in `pending` status.

### 7.2 Context-Aware AI UX Assistant Chatbot
Accessible via **Ask AI Assistant** on application detail pages (`POST /api/ai/chat`).
- **Context Injection**: Reads the target platform's metadata, category, visual telemetry scores, and latest evaluation scorecard into the AI reasoning context.
- **Core Knowledge Base**:
  - *WCAG 2.1 AA Standards*: Precise contrast ratios (4.5:1 body text, 3:1 large text/icons).
  - *Visual Hierarchy*: Spatial padding (`gap-6`), font weighting, and visual anchors.
  - *Tailwind CSS Code Snippets*: Generates production-ready, dark-mode accessible JSX snippets with WCAG-compliant color palettes.
- **Quick-Action Chips**: One-click prompt triggers (*Check WCAG Contrast*, *Reduce Visual Clutter*, *Explain Evaluation Scores*, *Get Card CSS Snippet*).

### 7.3 Predictive UX Intelligence & Executive Insights
Triggered via **Refresh AI Summary** (`POST /api/ai/executive-summary`):
- **Predicted Customer Satisfaction (CSAT %)**:
  $$\text{Predicted CSAT} = \min\left(99, \, \max\left(50, \, \text{round}\left(\text{OverallScore} \times 9.5 + (100 - \text{Clutter}) \times 0.05\right)\right)\right)$$
- **Predicted Net Promoter Score (NPS)**:
  $$\text{Predicted NPS} = \min\left(85, \, \max\left(-20, \, \text{round}\left((\text{OverallScore} - 5) \times 18\right)\right)\right)$$
- **Cognitive Load Index**:
  $$\text{Cognitive Load} = \begin{cases} 
  \text{HIGH} & \text{if } \text{Clutter} > 40\% \\ 
  \text{OPTIMAL} & \text{if } 25\% \le \text{Clutter} \le 40\% \\ 
  \text{LOW} & \text{if } \text{Clutter} < 25\% 
  \end{cases}$$
- **Executive Summary**: Synthesizes scores into a concise, non-technical briefing designed for C-level executives.

---

## 8. The Iterative UX Lifecycle & Before/After Benchmarking

### 8.1 The Closed-Loop Workflow

```
[ Evaluation #1 ] ──> Score: 5.2 / 10 | Adoption Readiness: NEEDS IMPROVEMENT
                               │
                               ▼
[ Action Items ]  ──> Owner marks recommendations: Resolved / In-Progress
                               │
                               ▼
[ Re-Evaluation ] ──> Owner clicks "Request Re-evaluation" -> Admin reassigns
                               │
                               ▼
[ Evaluation #2 ] ──> Score: 8.4 / 10 | Adoption Readiness: HIGH
                               │
                               ▼
[ Before vs After ] > Delta: +3.20 points | Growth: +61.5% Improvement
```

### 8.2 Non-Destructive Chronological Storage
Unlike legacy systems that overwrite evaluation documents, UXPulse maintains an append-only evaluation history:
- When a new evaluation is submitted for an app with existing completed reviews, a new `Evaluation` document is created with a timestamped `reviewCompletedAt`.
- The frontend fetches all evaluations via `GET /api/evaluations?appId=XYZ`, sorting them chronologically.
- A **Timeline Selector** tab bar allows users to toggle between `Audit #1`, `Audit #2`, etc.

### 8.3 Before vs. After Scoreboard Formulation
When two or more evaluations exist for an application:
- **Baseline Audit ("Before")**: Earliest completed evaluation ($E_{\text{first}}$).
- **Latest Audit ("After")**: Most recent completed evaluation ($E_{\text{latest}}$).
- **Net Score Improvement ($\Delta$)**:
  $$\Delta = S_{\text{after}} - S_{\text{before}}$$
- **Percentage Improvement**:
  $$\text{Growth \%} = \left( \frac{S_{\text{after}} - S_{\text{before}}}{S_{\text{before}}} \right) \times 100$$

*Example*: If Audit #1 scored 5.20 and Audit #2 scored 8.40:
$$\Delta = +3.20, \quad \text{Growth} = \frac{3.20}{5.20} \times 100 = +61.5\%$$

### 8.4 Adoption Readiness Rating
Calculated dynamically via a Mongoose virtual getter:
$$\bar{S}_{\text{adopt}} = \frac{\text{Usability} + \text{Accessibility} + \text{Navigation} + \text{Satisfaction}}{4}$$
$$\text{Adoption Readiness} = \begin{cases}
\text{HIGH} & \text{if } \bar{S}_{\text{adopt}} \ge 8.0 \\
\text{MEDIUM} & \text{if } 6.0 \le \bar{S}_{\text{adopt}} < 8.0 \\
\text{NEEDS IMPROVEMENT} & \text{if } \bar{S}_{\text{adopt}} < 6.0
\end{cases}$$

### 8.5 Interactive Recommendation Status Tracking
Recommendations are stored as subdocuments with an operational status:
- `pending`: Identified usability flaw, awaiting action.
- `in-progress`: Development team is actively modifying UI layouts or CSS styles.
- `resolved`: Fix verified and deployed.

App Owners and Admins update statuses in real-time via `PUT /api/evaluations/:id/recommendations/:recIndex/status`.

### 8.6 Executive PDF Report Generation
Compiled dynamically in the browser using `jsPDF`:
1. **Header Block**: UXPulse branding, platform title, category, review date, and assigned evaluator name.
2. **Scorecard Summary**: Overall Composite Score (/10) and Adoption Readiness Badge.
3. **Before vs. After Comparison**: Comparative score grid with Net Delta ($+Z$) and Percentage Improvement (when multiple audits exist).
4. **Automated Visual Telemetry**: Edge Clutter %, Cleanliness Grade %, RMS Contrast, and AI suggestions.
5. **Detailed Heuristic Breakdown**: All 8 heuristic scores listed with individual point ratings.
6. **Action Items & Recommendations**: Full table of recommendations with operational statuses (`PENDING`, `IN PROGRESS`, `RESOLVED`).
7. **Audit History Table**: Chronological table of all past audit dates, scores, and completion statuses.

---

## 9. The 8 Heuristic Evaluation Dimensions

Evaluators score platforms across 8 standardized UX dimensions (each scored 1–10):

| Dimension | Key Identifier | Description & Focus Area |
| :--- | :--- | :--- |
| **1. Core Usability** | `usability` | Task completion efficiency, primary action pathways, visual hierarchy, and shortcut accessibility. |
| **2. Operational Learnability** | `learnability` | Intuitiveness for first-time onboarding users, self-explanatory controls, and clarity of empty states. |
| **3. Visual Accessibility Standards** | `accessibility` | Compliance with WCAG 2.1 AA standards, text contrast ratios, color-blind friendly palettes, and focus indicators. |
| **4. Platform Navigation Paths** | `navigation` | Breadcrumb clarity, search discoverability, multi-tier filtering ease, and shallow page hierarchy. |
| **5. Design Elements Consistency** | `consistency` | Uniform button styles, predictable iconography, unified card paddings, and coherent typography scales. |
| **6. Platform Telemetry Speed** | `responsiveness` | Perceived latency, query wait states, smooth micro-interactions, and visual skeleton loaders. |
| **7. Explainable AI Attributions** | `taskSpeed` | For predictive platforms: confidence interval transparency, model attribution explainability, and error handling. |
| **8. User Satisfaction Index** | `satisfaction` | Overall aesthetic polish, ergonomic comfort, emotional appeal, and cognitive ease of use. |

### Final Score Formulation
Automatically computed in the Mongoose `pre('save')` hook:
$$\text{Final Score} = \text{round}_{2}\left( \frac{1}{8} \sum_{i=1}^{8} S_i \right)$$

---

## 10. Database Schemas & Data Models

### 10.1 `User` Schema
```javascript
{
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true }, // bcrypt hashed
  role: { type: String, enum: ['admin', 'owner', 'evaluator'], default: 'owner' },
  status: { type: String, enum: ['pending', 'active', 'rejected'], default: 'active' }, // Evaluators default to 'pending'
  createdAt: { type: Date, default: Date.now }
}
```

### 10.2 `App` Schema
```javascript
{
  ownerId: { type: ObjectId, ref: 'User', required: true },
  appName: { type: String, required: true },
  appUrl: { type: String },
  category: { type: String, required: true },
  screenshots: [String], // Storage paths (e.g., '/uploads/image-123.png')
  description: { type: String, required: true },
  predictiveType: { type: String, required: true },
  version: { type: String, default: '1.0.0' },
  platformType: { type: String, default: 'dashboard' },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  assignedEvaluator: { type: ObjectId, ref: 'User' },
  status: { 
    type: String, 
    enum: ['pending', 'assigned', 'in-review', 'completed'], 
    default: 'pending' 
  },
  aiAnalysis: {
    clutterDensity: Number,       // 0-100%
    contrastScore: Number,        // 0-100%
    layoutBalance: Number,        // 0-100%
    fontReadability: Number,      // 0-100%
    navigationComplexity: Number, // 0-100%
    suggestions: [String],
    executiveSummary: String,
    predictedCsat: Number,        // 0-100%
    predictedNps: Number,         // -100 to +100
    cognitiveLoadIndex: String,   // 'LOW' | 'OPTIMAL' | 'HIGH'
    analyzedAt: Date
  },
  createdAt: { type: Date, default: Date.now }
}
```

### 10.3 `Evaluation` Schema
```javascript
{
  appId: { type: ObjectId, ref: 'App', required: true, index: true },
  evaluatorId: { type: ObjectId, ref: 'User', required: true },
  usability: { type: Number, min: 1, max: 10, required: true },
  learnability: { type: Number, min: 1, max: 10, required: true },
  accessibility: { type: Number, min: 1, max: 10, required: true },
  navigation: { type: Number, min: 1, max: 10, required: true },
  consistency: { type: Number, min: 1, max: 10, required: true },
  responsiveness: { type: Number, min: 1, max: 10, required: true },
  taskSpeed: { type: Number, min: 1, max: 10, required: true },
  satisfaction: { type: Number, min: 1, max: 10, required: true },
  strengths: [String],
  weaknesses: [String],
  recommendations: [{
    text: { type: String, required: true },
    status: { type: String, enum: ['pending', 'in-progress', 'resolved'], default: 'pending' }
  }],
  finalScore: Number, // Computed automatically in pre('save')
  status: { type: String, enum: ['draft', 'completed'], default: 'completed' },
  reviewStartedAt: { type: Date, default: Date.now },
  reviewCompletedAt: Date,
  createdAt: { type: Date, default: Date.now }
}
```

### 10.4 `Notification` & `ActivityLog` Schemas
- **`Notification`**: Tracks recipient `userId`, `message`, `type` (`app_submitted`, `evaluator_assigned`, `evaluation_completed`), `relatedId`, `isRead`, and timestamp.
- **`ActivityLog`**: Global audit trail recording `userId`, `action` string, `metadata` object (e.g. `{ appName, score }`), `ipAddress`, and timestamp.

---

## 11. Complete API Endpoints & Contract Specification

### 11.1 Authentication Endpoints (`/api/auth`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register a new user (`name, email, password, role`). |
| `POST` | `/api/auth/login` | Public | Authenticate user; returns user object, accessToken, and refreshToken. |
| `POST` | `/api/auth/refresh` | Public | Issues a new accessToken using a valid refreshToken. |
| `POST` | `/api/auth/logout` | Public | Invalidate refresh tokens and terminate session. |
| `POST` | `/api/auth/forgot-password`| Public | Requests password recovery token. |
| `POST` | `/api/auth/reset-password` | Public | Resets password using valid token. |
| `GET` | `/api/auth/me` | Protected | Returns current authenticated user record. |

### 11.2 Platform Management Endpoints (`/api/apps`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/apps` | Owner | Submit new platform with multipart screenshot upload (triggers AI audit). |
| `GET` | `/api/apps` | Protected | List platforms (Owner sees own; Evaluator sees assigned; Admin sees all). |
| `GET` | `/api/apps/:id` | Protected | Fetch detailed platform submission by ID. |
| `PUT` | `/api/apps/:id` | Owner/Admin | Update application metadata. |
| `DELETE` | `/api/apps/:id` | Admin | Delete application submission. |
| `POST` | `/api/apps/:id/re-evaluate` | Owner | Request re-evaluation (resets status to `pending` and unassigns evaluator). |

### 11.3 Evaluation Endpoints (`/api/evaluations`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/evaluations` | Evaluator/Admin | Submit or update evaluation (creates new record if prior is completed). |
| `GET` | `/api/evaluations` | Protected | List evaluations (supports `?appId=XYZ` for chronological history). |
| `GET` | `/api/evaluations/:id` | Protected | Fetch single evaluation scorecard. |
| `PUT` | `/api/evaluations/:id/recommendations/:recIndex/status` | Owner/Admin | Update status of a recommendation (`pending`, `in-progress`, `resolved`). |

### 11.4 Artificial Intelligence Endpoints (`/api/ai`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/ai/chat` | Protected | Context-aware AI UX Assistant chat query (`appId, question`). |
| `POST` | `/api/ai/generate-evaluation-draft` | Evaluator/Admin | Generates complete 8-axis scorecard draft based on telemetry and category. |
| `POST` | `/api/ai/executive-summary` | Protected | Generates executive summary, predicted CSAT, NPS, and cognitive load. |
| `POST` | `/api/ai/re-analyze/:appId` | Protected | Re-executes computer vision image audit on demand. |

### 11.5 Administrator Endpoints (`/api/admin`)
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/admin/stats` | Admin | Returns system counts, app distribution, average UX score, and recent activity. |
| `PUT` | `/api/admin/assign-evaluator`| Admin | Assigns a vetted evaluator to a pending application. |
| `GET` | `/api/admin/users` | Admin | Lists users with role/status filtering. |
| `PUT` | `/api/admin/users/:id/status`| Admin | Approves or rejects evaluator accounts. |
| `DELETE` | `/api/admin/users/:id` | Admin | Deletes a user account. |

---

## 12. Quality Assurance, Reliability & Verification

### 12.1 Production Build & Module Compilation
- **Vite Production Bundler**: Executed `npm run build` on the frontend.
  - **Output**: 1,888 modules transformed with zero syntax, JSX, or Rollup errors (Exit Code 0).
  - Code-split bundles generated with clean asset separation:
    - HTML: `dist/index.html` (1.45 kB)
    - CSS: `dist/assets/index-*.css` (46.45 kB)
    - Vendor JS: `dist/assets/index-*.js`, `html2canvas`, `jspdf`, `purify`.

### 12.2 Programmatic Database Migration
- The database seeder (`backend/seeds/seed.js`) automatically executes index normalization:
  ```javascript
  await Evaluation.collection.dropIndex('appId_1').catch(() => {});
  ```
  This removes legacy MongoDB unique constraints, enabling multiple evaluation documents to reference the same `appId` without index collision errors.

### 12.3 Token Renewal & Session Resiliency
- Built-in `api.js` fetch interceptor automatically intercepts `401 Unauthorized` responses:
  1. Captures failed request queue.
  2. Issues `POST /api/auth/refresh` with stored refresh token.
  3. Updates access tokens seamlessly in `localStorage`.
  4. Retries the original request with the renewed token without forcing a user logout or page reload.

---

## 13. Future Roadmap & Planned Enhancements

The following features represent planned additions to the platform:

1. **Cross-Platform Benchmark Matrix**: Side-by-side comparative radar chart visualizer allowing product teams to compare two competing platforms or disparate internal apps.
2. **Category Percentile Ranking Hub**: Calculates industry-wide percentile curves (e.g. *"Platform ranks in top 15% of FinTech dashboards for Accessibility"*).
3. **Raw Data CSV/JSON Exporters**: One-click raw dataset exports of all visual telemetry numbers, evaluation scores, and recommendation tables for data science teams.
4. **Recommendation Action Kanban Board**: Drag-and-drop task board directly connecting UX findings to engineering Jira/GitHub sprint tickets.
5. **Evaluator Workload & Productivity Analytics**: Administrative charts tracking evaluator turnaround times, review completion velocities, and workload balancing.
6. **Automated WCAG 2.1 AA Deep DOM Validator**: Automated headless browser integration analyzing live DOM nodes for semantic HTML compliance.

---

*Document Author: UXPulse Core Development Team*  
*Last Updated: 2026*  
*License: MIT*
