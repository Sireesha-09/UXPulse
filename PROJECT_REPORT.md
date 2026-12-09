# PROJECT REPORT

# UXPulse: AI-Assisted UX Evaluation & Iterative Auditing Platform for Predictive Analytics Applications

---

**Project Type:** Full-Stack Web Application & Visual Telemetry System  
**Technology Stack:** MongoDB, Express.js, React 18 (Vite), Node.js, Tailwind CSS, Python (PIL / NumPy), OpenAI Responses API  
**License:** ISC / MIT  
**Workspace:** `uxpulse` (`backend/` & `frontend/`)  

---

## Table of Contents

1. [Abstract](#1-abstract)
2. [Introduction & Problem Statement](#2-introduction--problem-statement)
   - 2.1 [Background](#21-background)
   - 2.2 [Problem Statement](#22-problem-statement)
   - 2.3 [Objectives](#23-objectives)
   - 2.4 [Scope of the System](#24-scope-of-the-system)
3. [System Requirements & Technology Stack](#3-system-requirements--technology-stack)
   - 3.1 [Hardware & Software Requirements](#31-hardware--software-requirements)
   - 3.2 [Backend Dependencies](#32-backend-dependencies)
   - 3.3 [Frontend Dependencies](#33-frontend-dependencies)
   - 3.4 [Environment Configuration](#34-environment-configuration)
4. [System Architecture & Design](#4-system-architecture--design)
   - 4.1 [High-Level Architecture](#41-high-level-architecture)
   - 4.2 [Repository Directory Structure](#42-repository-directory-structure)
   - 4.3 [Role-Based Access Control (RBAC) Matrix](#43-role-based-access-control-rbac-matrix)
   - 4.4 [Authentication & Token Lifecycle](#44-authentication--token-lifecycle)
5. [Database Schema & Data Modeling](#5-database-schema--data-modeling)
   - 5.1 [User Model (`User.js`)](#51-user-model-userjs)
   - 5.2 [Application Model (`App.js`)](#52-application-model-appjs)
   - 5.3 [Evaluation Model (`Evaluation.js`)](#53-evaluation-model-evaluationjs)
   - 5.4 [Notification & ActivityLog Models](#54-notification--activitylog-models)
6. [Core Modules & Algorithmic Implementation](#6-core-modules--algorithmic-implementation)
   - 6.1 [Automated Visual Telemetry Engine (`ai_analyzer.py` & `aiAnalyzer.js`)](#61-automated-visual-telemetry-engine-ai_analyzerpy--aianalyzerjs)
   - 6.2 [AI Integration Suite (`aiController.js` & `AiAssistantModal.jsx`)](#62-ai-integration-suite-aicontrollerjs--aiassistantmodaljsx)
   - 6.3 [Iterative UX Audit Workflow (Evaluate → Recommend → Improve → Re-Evaluate)](#63-iterative-ux-audit-workflow-evaluate--recommend--improve--re-evaluate)
   - 6.4 [Adoption Readiness & Before vs. After Comparison](#64-adoption-readiness--before-vs-after-comparison)
   - 6.5 [Client-Side Multi-Page PDF Report Generator](#65-client-side-multi-page-pdf-report-generator)
7. [API Reference & Frontend Routing](#7-api-reference--frontend-routing)
   - 7.1 [REST API Endpoints](#71-rest-api-endpoints)
   - 7.2 [Frontend Application Routes](#72-frontend-application-routes)
8. [User Interface & Role Workflows](#8-user-interface--role-workflows)
   - 8.1 [Design System & Theme Architecture](#81-design-system--theme-architecture)
   - 8.2 [App Owner Workflow](#82-app-owner-workflow)
   - 8.3 [UX Evaluator Workflow](#83-ux-evaluator-workflow)
   - 8.4 [Administrator Workflow](#84-administrator-workflow)
9. [Build, Seeding & Verification](#9-build-seeding--verification)
   - 9.1 [Database Seeding (`seeds/seed.js`)](#91-database-seeding-seedsseedjs)
   - 9.2 [Production Build Verification](#92-production-build-verification)
   - 9.3 [Known Architectural Notes & Limitations](#93-known-architectural-notes--limitations)
10. [Conclusion & Future Enhancements](#10-conclusion--future-enhancements)

---

## 1. Abstract

Modern predictive analytics platforms and enterprise dashboards present dense, multi-dimensional datasets—including forecasts, confidence intervals, model parameters, and telemetry charts—that require carefully engineered User Experience (UX) to remain usable and trustworthy. Traditional UX audits rely heavily on manual reviews and static documents, leading to subjective feedback, long review cycles, and no structured mechanism to track whether subsequent redesigns actually improved usability.

**UXPulse** is a full-stack web platform built on the MERN stack (**MongoDB**, **Express.js**, **React 18**, **Node.js**) paired with a **Python visual telemetry script** and **OpenAI integration**. It unifies automated screenshot visual analysis with structured human heuristic evaluation across eight UX dimensions (*Usability*, *Learnability*, *Accessibility*, *Navigation*, *Consistency*, *Responsiveness*, *Explainable AI / Task Speed*, and *User Satisfaction*).

Through strict **Role-Based Access Control (RBAC)** for **App Owners**, **UX Evaluators**, and **Administrators**, UXPulse establishes a closed-loop iterative lifecycle: **Evaluate → Recommend → Improve → Re-Evaluate → Measure Improvement**. Key capabilities include automated Edge Clutter Density and RMS Contrast analysis with a resilient Node.js fallback, an Evaluator AI Copilot for scorecard draft generation, a context-aware AI UX Assistant chatbot, predictive CSAT/NPS and Cognitive Load indicators, interactive recommendation status tracking (`pending`, `in-progress`, `resolved`), chronological audit history without overwriting prior evaluations, Before-vs-After score comparison, Adoption Readiness classification, and downloadable multi-page PDF reports.

---

## 2. Introduction & Problem Statement

### 2.1 Background

Predictive analytics software and machine learning dashboards expose complex workflows—such as hyperparameter tuning, time-series forecasting, and tabular AutoML pipelines—to both technical and business users. Even accurate predictive models fail in production when interfaces suffer from visual clutter, low text contrast, opaque loading states, or confusing navigation paths.

### 2.2 Problem Statement

Conventional UX evaluation processes face four major challenges:
1. **Delayed Initial Feedback:** App owners submitting a platform for UX review typically wait days before receiving any visual diagnostics.
2. **Subjectivity & Evaluator Effort:** Human evaluators spend substantial time authoring repetitive baseline observations rather than focusing on domain-specific cognitive bottlenecks.
3. **Lack of Action Tracking:** Recommendations delivered in static documents are disconnected from the product workflow, with no status tracking for fixes.
4. **No Longitudinal Comparison:** Overwriting an earlier evaluation destroys historical scores, making it difficult to measure net improvement (`After - Before`) and percentage growth across product iterations.

### 2.3 Objectives

UXPulse was designed and implemented to achieve the following concrete objectives:
- Provide an authenticated multi-role platform separating **Owner**, **Evaluator**, and **Admin** responsibilities.
- Run automated screenshot visual analysis immediately upon platform submission (and on demand) using Python (`PIL` + `numpy`) with an automatic Node.js fallback.
- Support structured 8-axis heuristic scoring with live SVG radar visualization, draft saving, and finalized publishing.
- Enable iterative re-evaluation workflows that preserve full evaluation history in MongoDB and display Before-vs-After comparisons.
- Track individual recommendations (`pending`, `in-progress`, `resolved`), compute an Adoption Readiness indicator (`HIGH`, `MEDIUM`, `NEEDS IMPROVEMENT`), and export multi-page PDF reports.
- Integrate AI capabilities including an Evaluator AI Copilot, Predictive UX Intelligence (CSAT/NPS/Cognitive Load), and an interactive AI UX Assistant modal.

### 2.4 Scope of the System

The system covers user registration and approval, dual-token JWT session management, platform submission with multi-screenshot uploads (up to 5 images, 5 MB each), visual telemetry extraction, administrator auditor assignment, heuristic scoring, notification polling, activity logging, AI assistance, and client-side PDF report generation.

---

## 3. System Requirements & Technology Stack

### 3.1 Hardware & Software Requirements

- **Runtime:** Node.js 18+ and npm
- **Database:** MongoDB (local instance at `mongodb://127.0.0.1:27017/uxpulse` or via `MONGO_URI`)
- **Python Environment (Optional, with fallback):** Python 3 with `Pillow` (`PIL`) and `numpy` for screenshot matrix analysis
- **Browser:** Modern ES2020+ browser (Chrome, Edge, Firefox)

### 3.2 Backend Dependencies (`backend/package.json`)

| Package | Version | Purpose |
| :--- | :--- | :--- |
| `express` | `^4.19.2` | HTTP server and REST API routing |
| `mongoose` | `^8.4.0` | MongoDB ODM, schemas, virtuals, hooks |
| `jsonwebtoken` | `^9.0.2` | JWT access, refresh, and password-reset tokens |
| `bcryptjs` | `^2.4.3` | Password hashing and comparison |
| `multer` | `^1.4.5-lts.1` | Multipart screenshot upload handling |
| `express-validator` | `^7.1.0` | Request payload validation |
| `cors` | `^2.8.5` | Cross-origin resource sharing (`http://localhost:3000`) |
| `dotenv` | `^16.4.5` | Environment variable loading |
| `openai` | `^7.15.0` | OpenAI Responses API client for AI Assistant chat |
| `socket.io` | `^4.8.3` | Installed dependency (not yet mounted in `server.js`) |
| `nodemon` | `^3.1.0` | Development auto-restart (`devDependencies`) |

### 3.3 Frontend Dependencies (`frontend/package.json`)

| Package | Version | Purpose |
| :--- | :--- | :--- |
| `react` / `react-dom` | `^18.3.1` | Component-based Single Page Application UI |
| `react-router-dom` | `^6.23.1` | Client-side routing and `ProtectedRoute` guards |
| `vite` | `^5.2.11` | Dev server (port `3000`) with `/api` & `/uploads` proxy and bundler |
| `tailwindcss` | `^3.4.3` | Utility-first styling with `class`-based dark mode |
| `lucide-react` | `^0.379.0` | Vector icon suite |
| `jspdf` | `^2.5.1` | Multi-page client-side PDF report generation |
| `chart.js` / `react-chartjs-2` | `^4.4.2` / `^5.2.0` | Installed charting libraries |
| `html2pdf.js` | `^0.10.1` | Installed HTML-to-PDF dependency |
| `socket.io-client` | `^4.8.3` | Installed client dependency |

### 3.4 Environment Configuration

Backend configuration is read from `backend/.env` (with defaults in code where noted):
- `PORT` (default `5000`)
- `MONGO_URI` (default `mongodb://127.0.0.1:27017/uxpulse`)
- `ACCESS_TOKEN_SECRET`
- `REFRESH_TOKEN_SECRET`
- `OPENAI_API_KEY` (required by `/api/ai/chat`)

---

## 4. System Architecture & Design

### 4.1 High-Level Architecture

UXPulse follows a decoupled client-server architecture:

1. **Presentation Layer (`frontend/`):** React 18 SPA served on port `3000` in development via Vite. Vite proxies `/api` and `/uploads` requests to `http://localhost:5000`. Global state is managed via `AuthContext` and `ThemeContext`, while `useNotifications` polls `/api/notifications` every 30 seconds (`30000` ms).
2. **API & Middleware Layer (`backend/`):** Express server on port `5000` handling CORS, JSON parsing, static `/uploads` serving, JWT validation (`protect`), role checks (`authorizeRoles`), and Multer upload filtering.
3. **Computer Vision Micro-Process (`backend/ai_analyzer.py` + `backend/utils/aiAnalyzer.js`):** Node spawns `python ai_analyzer.py <imagePath>` on the primary uploaded screenshot and parses JSON output; on non-zero exit, missing dependencies, or parse failure, `runNodeFallbackAnalyzer` returns fallback heuristic metrics seamlessly.
4. **Persistence Layer (`MongoDB`):** Five Mongoose collections (`User`, `App`, `Evaluation`, `Notification`, `ActivityLog`).

### 4.2 Repository Directory Structure

```text
uxpulse/
├── backend/
│   ├── config/db.js                  # Mongoose connection initializer
│   ├── controllers/
│   │   ├── adminController.js        # Stats, user management, evaluator assignment
│   │   ├── aiController.js           # AI chat, evaluation draft, executive summary, re-analyze
│   │   ├── appController.js          # App CRUD, screenshot upload, re-evaluation request
│   │   ├── authController.js         # Register, login, refresh, logout, password reset
│   │   └── evaluationController.js   # Submit/draft audits, list/get, rec status update
│   ├── middleware/
│   │   ├── authMiddleware.js         # protect & authorizeRoles middleware
│   │   └── uploadMiddleware.js       # Multer disk storage (5MB limit, JPG/JPEG/PNG/WEBP)
│   ├── models/                       # User, App, Evaluation, Notification, ActivityLog
│   ├── routes/                       # authRoutes, appRoutes, evaluationRoutes, adminRoutes, aiRoutes, notificationRoutes
│   ├── seeds/seed.js                 # Database seeder & legacy index dropper
│   ├── uploads/                      # Stored screenshot files
│   ├── utils/
│   │   ├── aiAnalyzer.js             # Python child_process spawner + Node fallback
│   │   └── emailMock.js              # Console email mock logger
│   ├── ai_analyzer.py                # PIL + NumPy visual telemetry script
│   └── server.js                     # Express app entrypoint
├── frontend/
│   ├── src/
│   │   ├── components/ai/AiAssistantModal.jsx
│   │   ├── components/common/ProtectedRoute.jsx
│   │   ├── context/                  # AuthContext.jsx, ThemeContext.jsx
│   │   ├── hooks/                    # useAuth.js, useNotifications.js, useTheme.js
│   │   ├── layouts/DashboardLayout.jsx
│   │   ├── pages/
│   │   │   ├── AppDetails.jsx        # Shared audit workspace, wizard, history, PDF & AI tools
│   │   │   ├── admin/                # AdminDashboard, ManageUsers, AllSubmissions, ReportsMatrix
│   │   │   ├── owner/                # OwnerDashboard, SubmitApp, MyApps, Reports
│   │   │   ├── evaluator/            # EvaluatorDashboard, AssignedApps
│   │   │   └── public/               # Home, About, Contact, Login, Register, ForgotPassword, ResetPassword
│   │   └── services/api.js           # Fetch wrapper with 401 refresh interception
│   ├── tailwind.config.js
│   └── vite.config.js
├── README.md
└── USER_GUIDE.md
```

### 4.3 Role-Based Access Control (RBAC) Matrix

| Capability | `owner` | `evaluator` | `admin` |
| :--- | :---: | :---: | :---: |
| Self-registration status | `active` immediately | `pending` (requires admin approval) | Seeded |
| Submit platform & upload screenshots | Yes | No (via `POST /api/apps` UI) | No |
| View submitted apps (`GET /api/apps`) | Own apps only | Assigned apps only | All apps |
| View/use AI Visual Telemetry & Re-Analyze | Yes | Yes | Yes |
| Use AI UX Assistant Modal | Yes | Yes | Yes |
| Generate AI Copilot Evaluation Draft | No | Yes | Yes |
| Save Draft / Submit UX Evaluation | No | Assigned apps only | Yes |
| Update Recommendation Status (`pending`/`in-progress`/`resolved`) | Own apps only | No | Yes |
| Request Re-evaluation (`POST /api/apps/:id/re-evaluate`) | Own completed apps | No | No |
| Approve/Reject Evaluators & Assign Evaluators | No | No | Yes |
| Delete Apps / Delete Non-Admin Users | No | No | Yes |
| Download Multi-Page PDF Report | Yes | Yes | Yes |

### 4.4 Authentication & Token Lifecycle

- **Registration & Hashing:** Passwords are salted (`genSalt(10)`) and hashed via `bcryptjs`. Evaluators receive a mock confirmation email and cannot log in while `status === 'pending'` (`403 Forbidden`).
- **Dual-Token JWT Flow:** `login` (and owner `register`) issues an **Access Token** (`15m` expiry, containing `{ id, role }`) and a **Refresh Token** (`7d` expiry, persisted in `user.refreshTokens[]` to support multi-device sessions).
- **Silent Token Refresh (`frontend/src/services/api.js`):** When an API call returns HTTP `401` and a `refreshToken` exists in `localStorage`, `api.js` automatically invokes `POST /api/auth/refresh`, updates the stored `accessToken`, and retries the failed request transparently. If refresh fails, tokens are cleared and `auth_session_expired` is dispatched.
- **Password Recovery:** `POST /api/auth/forgot-password` generates a 1-hour JWT reset link logged via `emailMock.js`, and `POST /api/auth/reset-password` hashes the new password and clears all `refreshTokens`.

---

## 5. Database Schema & Data Modeling

### 5.1 User Model (`backend/models/User.js`)

- `name` (`String`, required), `email` (`String`, required, unique, lowercase), `password` (`String`, required)
- `role`: enum `['admin', 'owner', 'evaluator']`, default `'owner'`
- `status`: enum `['pending', 'active', 'rejected']` — custom default function assigns `'pending'` when `role === 'evaluator'`, `'active'` otherwise
- `avatar`, `lastLogin`, `refreshTokens` (`[String]`), `createdAt`

### 5.2 Application Model (`backend/models/App.js`)

- `ownerId` (ref `User`, required), `appName`, `appUrl`, `category`, `screenshots` (`[String]`), `description`, `predictiveType`, `version` (`'1.0.0'`), `platformType` (`'dashboard'`), `priority` (`'low' | 'medium' | 'high'`)
- `assignedEvaluator` (ref `User`)
- `status`: enum `['pending', 'assigned', 'in-review', 'completed']`, default `'pending'`
- `aiAnalysis` embedded object:
  - `clutterDensity`, `contrastScore`, `layoutBalance`, `fontReadability`, `navigationComplexity` (`Number`, 0–100)
  - `suggestions` (`[String]`), `executiveSummary` (`String`), `predictedCsat` (`Number`), `predictedNps` (`Number`), `cognitiveLoadIndex` (`String`), `analyzedAt` (`Date`)
- **Virtuals (`toJSON` / `toObject` enabled):** `aiClutterDensity` (maps `aiAnalysis.clutterDensity`) and `aiSuggestions` (maps `aiAnalysis.suggestions`).

### 5.3 Evaluation Model (`backend/models/Evaluation.js`)

- `appId` (ref `App`, required — **non-unique** so multiple chronological audits can reference the same app), `evaluatorId` (ref `User`, required)
- **8 Scored Dimensions (integers 1–10):** `usability`, `learnability`, `accessibility`, `navigation`, `consistency`, `responsiveness`, `taskSpeed`, `satisfaction`
- `strengths` (`[String]`), `weaknesses` (`[String]`)
- `recommendations`: subdocument array `[{ text: String, status: 'pending' | 'in-progress' | 'resolved' }]` with a schema `set` handler and a `post('init')` hook normalizing legacy plain-string entries into `{ text, status: 'pending' }`
- `finalScore` (`Number`): automatically computed in `pre('save')` as the arithmetic mean of all 8 dimensions rounded to 2 decimal places (`parseFloat((sum / 8).toFixed(2))`)
- `status`: enum `['draft', 'completed']`, default `'completed'`
- `reviewStartedAt`, `reviewCompletedAt`, `createdAt`
- **Virtual `adoptionReadiness`:** Computed from the average of `[usability, accessibility, navigation, satisfaction]`:
  - `avg >= 8` → `'HIGH'`
  - `avg >= 6` → `'MEDIUM'`
  - `avg < 6` → `'NEEDS IMPROVEMENT'`

### 5.4 Notification & ActivityLog Models

- **`Notification.js`:** `userId` (ref `User`), `message`, `type` (`'app_submitted' | 'evaluator_assigned' | 'review_completed' | 'user_status_changed'`), `relatedId`, `read` (`Boolean`), `createdAt`.
- **`ActivityLog.js`:** `userId` (ref `User`), `action` (`String`), `metadata` (`Mixed`), `ipAddress`, `createdAt`.

---

## 6. Core Modules & Algorithmic Implementation

### 6.1 Automated Visual Telemetry Engine (`ai_analyzer.py` & `aiAnalyzer.js`)

When an owner uploads screenshots in `POST /api/apps` (or invokes `POST /api/ai/re-analyze/:appId`), `analyzeScreenshot(imagePath)` executes `python ai_analyzer.py <imagePath>`.

Using `PIL.Image` and `numpy` on the grayscale matrix (`img.convert('L')`), `ai_analyzer.py` computes:
1. **Edge Clutter Density (`clutterDensity`):** Computes mean horizontal and vertical pixel intensity differentials (`diff_x`, `diff_y`), scaled by `4.2` and clamped to `[10, 95]`. The frontend also derives **Heuristic Cleanliness Grade** as `100 - clutterDensity`.
2. **Contrast Score (`contrastScore`):** Computes RMS standard deviation (`np.std(pixels)`), normalized against `128.0` and clamped to `[20, 98]`.
3. **Layout Balance (`layoutBalance`):** Splits the image into left and right halves along `width // 2`, computes `asymmetry = abs(std(left) - std(right))`, and maps `100 - (asymmetry / 64.0) * 100` clamped to `[15, 100]`.
4. **Font Readability (`fontReadability`):** Computed as `90 - (clutter_density * 0.25)` clamped to `[40, 95]`.
5. **Navigation Complexity (`navigationComplexity`) & Suggestions:** Initialized heuristically and paired with rule-based UX suggestions covering progressive disclosure (>45% clutter), WCAG 2.1 AA contrast (<60% contrast), structural balance (<60% balance), typography (<70% readability), and navigation density (>50%).

If Python or required packages fail, `aiAnalyzer.js` catches the error and returns structured statistical fallback metrics via `runNodeFallbackAnalyzer` so uploads never fail.

### 6.2 AI Integration Suite (`aiController.js` & `AiAssistantModal.jsx`)

UXPulse implements four AI endpoints under `/api/ai`:

1. **Interactive AI UX Assistant (`POST /api/ai/chat` & `AiAssistantModal.jsx`):**
   - Uses the official `openai` Node SDK (`openai.responses.create` with `model: 'gpt-5.6-luna'`, configured via `process.env.OPENAI_API_KEY`).
   - Loads the target `App` and latest `Evaluation` into a structured `appContext` JSON payload and enforces system instructions to distinguish actual app metrics from general UX/WCAG recommendations, provide concise UI/CSS examples, and avoid leaking secrets.
   - Returns `{ answer, quickActions }` rendered in `AiAssistantModal.jsx` with clickable quick-action chips.
2. **Evaluator AI Copilot (`POST /api/ai/generate-evaluation-draft`):**
   - Restricted to `evaluator` and `admin` roles.
   - Synthesizes `app.aiAnalysis` metrics (`clutterDensity`, `contrastScore`, `layoutBalance`, `fontReadability`, `navigationComplexity`) into baseline scores (`usabilityScore`, `accessibilityScore`, `navigationScore`, `visualDesignScore`, `userSatisfactionScore` clamped 4–10), `detailedFeedback`, `strengths`, `weaknesses`, and `recommendations`, which populate the Heuristic Review Wizard sliders and textareas via the **Auto-Generate with AI Copilot** button.
3. **Predictive UX Intelligence & Executive Summary (`POST /api/ai/executive-summary`):**
   - Computes and persists `predictedCsat`, `predictedNps`, `cognitiveLoadIndex` (`HIGH` if clutter > 40, `OPTIMAL` if > 25, else `LOW`), and an `executiveSummary` string in `app.aiAnalysis`, logging the action to `ActivityLog`.
4. **On-Demand Visual Re-Analysis (`POST /api/ai/re-analyze/:appId`):**
   - Re-runs `analyzeScreenshot` on the primary uploaded screenshot (`app.screenshots[0]`), merges updated metrics into `app.aiAnalysis`, and records an `ActivityLog` entry.

### 6.3 Iterative UX Audit Workflow (Evaluate → Recommend → Improve → Re-Evaluate)

In `evaluationController.js` (`submitEvaluation`):
- Checks whether a `'draft'` evaluation exists for `appId`. If so, updates the draft; otherwise creates a new `Evaluation` document.
- Preserves all prior `'completed'` evaluation documents in MongoDB (supported by dropping the legacy `appId_1` unique index in `seed.js`).
- Updates `app.status` to `'in-review'` (for drafts) or `'completed'` (for finalized audits) and dispatches notifications to the owner and mock email alerts.

In `appController.js` (`requestReevaluation`):
- Executed by the app owner on a `'completed'` app via `POST /api/apps/:id/re-evaluate`.
- Resets `app.status` back to `'pending'`, clears `assignedEvaluator`, creates a notification and `ActivityLog` entry, allowing an administrator to assign a reviewer for the next audit round.

### 6.4 Adoption Readiness & Before vs. After Comparison

In `frontend/src/pages/AppDetails.jsx`:
- Fetches all evaluations for the app via `GET /api/evaluations?appId=...`, filters completed audits, and sorts them chronologically.
- When `history.length > 1`, renders:
  - **Evaluation History Tabs** (`Audit #1`, `Audit #2`, ...) allowing inspection of any historical round.
  - **Before vs. After Summary Cards:** Displays **Baseline UX Score** (`history[0].finalScore`), **Current UX Score** (`history[history.length - 1].finalScore`), **Net Improvement** (`after - before`), and **Improvement Percentage** (`((after - before) / before) * 100`).
  - **Per-Dimension Comparison:** Displays `Before X → After Y` across all 8 dimensions.
- Displays the **Adoption Readiness** badge (`HIGH`, `MEDIUM`, `NEEDS IMPROVEMENT`) and allows owners to update individual recommendation statuses (`Pending`, `In Progress`, `Resolved`) via `PUT /api/evaluations/:id/recommendations/:recIndex/status`.

### 6.5 Client-Side Multi-Page PDF Report Generator

`generatePDFReport` in `AppDetails.jsx` uses `jsPDF` (A4 portrait) to compile and download `UXPulse-Heuristics-Report-<appName>.pdf`:
- **Page 1 (Cover):** Dark-themed header, app metadata (`category`, `platformType`, `version`, `Audited Date`, `Lead Auditor`), and Overall UX Grade badge.
- **Page 2 (Heuristic Metrics Breakdown):** Visual progress bars and numeric scores (`/ 10`) for all 8 dimensions.
- **Page 3 (Qualitative Feedback):** Core Strengths, Bottlenecks & Weaknesses, and Actionable Recommendations with each item's current status (`PENDING`, `IN PROGRESS`, `RESOLVED`).
- **Page 4 (Iterative Progress Timeline, when `history.length > 1`):** Adoption Readiness level, Baseline vs. Current score gain summary with net margin & percentage, and chronological audit history list.

---

## 7. API Reference & Frontend Routing

### 7.1 REST API Endpoints

| Group | Method | Endpoint | Access | Handler / Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **Health** | `GET` | `/api/health` | Public | Server operational health check |
| **Auth** | `POST` | `/api/auth/register` | Public | Register Owner (`active`) or Evaluator (`pending`) |
| **Auth** | `POST` | `/api/auth/login` | Public | Authenticate & issue JWT access/refresh tokens |
| **Auth** | `POST` | `/api/auth/refresh` | Public | Renew access token via refresh token |
| **Auth** | `POST` | `/api/auth/logout` | Public | Revoke refresh token & log activity |
| **Auth** | `POST` | `/api/auth/forgot-password` | Public | Generate 1h reset link (logged via mock email) |
| **Auth** | `POST` | `/api/auth/reset-password` | Public | Reset password & clear refresh tokens |
| **Auth** | `GET` | `/api/auth/me` | Protected | Return current authenticated user |
| **Apps** | `POST` | `/api/apps` | Protected | Submit platform + up to 5 screenshots + AI audit |
| **Apps** | `GET` | `/api/apps` | Protected | Role-filtered app list |
| **Apps** | `GET` | `/api/apps/:id` | Protected | Single app details with ownership/assignment check |
| **Apps** | `PUT` | `/api/apps/:id` | Owner / Admin | Update platform metadata |
| **Apps** | `DELETE` | `/api/apps/:id` | Admin | Delete submission |
| **Apps** | `POST` | `/api/apps/:id/re-evaluate` | Owner | Reset completed app to `pending` for next round |
| **Evaluations** | `POST` | `/api/evaluations` | Evaluator / Admin | Save draft or finalize evaluation (`1-10` validated) |
| **Evaluations** | `GET` | `/api/evaluations` | Protected | List evaluations (supports `?appId=...`) |
| **Evaluations** | `GET` | `/api/evaluations/:id` | Protected | Get evaluation by ID or `appId` |
| **Evaluations** | `PUT` | `/api/evaluations/:id/recommendations/:recIndex/status` | Owner / Admin | Update recommendation status |
| **AI** | `POST` | `/api/ai/chat` | Protected | Context-aware OpenAI UX Assistant response |
| **AI** | `POST` | `/api/ai/generate-evaluation-draft` | Evaluator / Admin | Auto-generate scorecard & qualitative draft |
| **AI** | `POST` | `/api/ai/executive-summary` | Protected | Compute/persist CSAT, NPS, Cognitive Load, summary |
| **AI** | `POST` | `/api/ai/re-analyze/:appId` | Protected | Re-run visual screenshot analysis |
| **Admin** | `GET` | `/api/admin/stats` | Admin | Global counts, status/category charts, avg UX score, logs |
| **Admin** | `PUT` | `/api/admin/assign-evaluator` | Admin | Assign active evaluator to app |
| **Admin** | `GET` | `/api/admin/users` | Admin | Filter/search users by role, status, query |
| **Admin** | `PUT` | `/api/admin/users/:id/status` | Admin | Approve or reject evaluator account |
| **Admin** | `DELETE` | `/api/admin/users/:id` | Admin | Delete non-admin user |
| **Notifications** | `GET` | `/api/notifications` | Protected | Fetch latest 50 notifications for current user |
| **Notifications** | `PUT` | `/api/notifications/:id/read` | Protected | Mark one notification read |
| **Notifications** | `PUT` | `/api/notifications/read-all` | Protected | Mark all notifications read |

### 7.2 Frontend Application Routes (`frontend/src/App.jsx`)

- **Public:** `/` (`Home`), `/about` (`About`), `/contact` (`Contact`), `/login` (`Login`), `/register` (`Register`), `/forgot-password` (`ForgotPassword`), `/reset-password` (`ResetPassword`)
- **Admin (`/admin`, `allowedRoles={['admin']}`):** `/admin/dashboard`, `/admin/users`, `/admin/apps`, `/admin/reports`, `/admin/apps/:id`
- **Owner (`/owner`, `allowedRoles={['owner']}`):** `/owner/dashboard`, `/owner/submit-app`, `/owner/my-apps`, `/owner/reports`, `/owner/apps/:id`
- **Evaluator (`/evaluator`, `allowedRoles={['evaluator']}`):** `/evaluator/dashboard`, `/evaluator/assigned-apps`, `/evaluator/apps/:id`

---

## 8. User Interface & Role Workflows

### 8.1 Design System & Theme Architecture

Configured in `frontend/tailwind.config.js`, the UI uses class-based dark/light theme switching (`ThemeContext.jsx`) with custom semantic palette tokens (`darkBg: #090d16`, `darkCard: #111726`, `cyberIndigo`, `cyberPurple`, `cyberCyan`, `cyberEmerald`, `cyberAmber`, `cyberRose`) and typography (`Inter` body, `Outfit` display). `DashboardLayout.jsx` provides a responsive collapsible sidebar, header notification dropdown with unread badge counter, theme toggle, and user profile menu.

### 8.2 App Owner Workflow

1. Navigate to **Submit Platform** (`/owner/submit-app`), enter platform details, and attach up to 5 screenshots.
2. Inspect immediate **AI Automated Layout Telemetry** (Edge Clutter Density, Heuristic Cleanliness Grade, Predictive UX Intelligence, and diagnostic suggestions) on `/owner/apps/:id`.
3. Once evaluated, inspect the **UX Evaluation Scorecard Report**, 8-axis SVG Compliance Radar, Adoption Readiness badge, and qualitative breakdown.
4. Update **Actionable UI Fixes** status dropdowns (`Pending`, `In Progress`, `Resolved`), consult the **Ask AI Assistant** modal for guidance, download the PDF report, or click **Request Re-evaluation** to initiate another audit round and compare Before vs. After scores.

### 8.3 UX Evaluator Workflow

1. Register as an evaluator and await administrator approval.
2. Open **Assigned Audits** (`/evaluator/assigned-apps`) and select an assigned application.
3. Inspect submitted screenshots in the slider gallery and review AI Layout Telemetry.
4. Use the **Interactive Heuristic Review Wizard** (optionally clicking **Auto-Generate with AI Copilot** to pre-fill scores and text), preview the live SVG Compliance Radar, and click **Save Draft Profile** or **Finalize Audit & Publish**.

### 8.4 Administrator Workflow

1. Monitor system metrics on **Admin Dashboard** (`/admin/dashboard`).
2. Approve or reject pending evaluators under **Manage Users** (`/admin/users`).
3. Assign active evaluators to pending submissions on **All Submissions** (`/admin/apps`) or directly on the app detail view.
4. Review all completed evaluations across the platform in **UX Reports Matrix** (`/admin/reports`).

---

## 9. Build, Seeding & Verification

### 9.1 Database Seeding (`backend/seeds/seed.js`)

Running `npm run seed` in `backend/`:
- Clears existing collections (`User`, `App`, `Evaluation`, `Notification`, `ActivityLog`) and drops legacy unique index `appId_1` on `Evaluation`.
- Provisions 5 demo accounts (`admin@uxpulse.com`, `owner1@uxpulse.com`, `owner2@uxpulse.com`, active `evaluator1@uxpulse.com`, and pending `evaluator2@uxpulse.com`).
- Seeds 3 predictive analytics platforms (`Vertex AI Studio Explorer`, `SageMaker Forecast Hub`, and `Dataiku AutoPilot ML Suite`), 2 completed evaluations (`8.13/10` and `5.50/10` stored across 8 criteria), 5 notifications, and 7 activity logs.

### 9.2 Build & Syntax Verification

Verified directly against the current workspace:
- **Frontend Production Build (`npm run build` / `vite build`):** Exited with code `0` in `38.13s`, transforming `1888` modules into `dist/index.html` (`1.45 kB`), CSS (`46.45 kB`), and JS chunks (including `purify.es`, `html2canvas.esm`, and main bundle `742.64 kB`).
- **Backend JavaScript Syntax (`node -c`):** Passed (`exit code 0`) on `server.js`, `aiController.js`, `evaluationController.js`, and `appController.js`.
- **Python Analyzer Syntax (`python -m py_compile`):** Passed (`exit code 0`) on `backend/ai_analyzer.py`.

### 9.3 Known Architectural Notes & Limitations

During codebase inspection, the following implementation details were observed and are documented transparently for maintenance:
1. **`chatWithAi` Property Mapping (`backend/controllers/aiController.js`):** `chatWithAi` requires `OPENAI_API_KEY` in `backend/.env` and maps `app.name`, `visualAnalysis.clutterScore`/`layoutScore`/`typographyScore`, and `latestEvaluation.visualDesign`/`feedback`, whereas the `App` and `Evaluation` schemas store `appName`, `clutterDensity`/`layoutBalance`/`fontReadability`, and `consistency`/`responsiveness`/`strengths`/`weaknesses`. Aligning those field names in `appContext` will improve OpenAI context fidelity.
2. **Executive Summary Baseline Lookup (`aiController.js`):** `generateExecutiveSummary` references `latestEval.overallScore` (falling back to `7.5`), while `Evaluation.js` persists the composite score under `finalScore`.
3. **Notification Route Ordering (`backend/routes/notificationRoutes.js`):** `PUT /:id/read` is registered before `PUT /read-all` (distinct paths because of `/read`, so `/read-all` still matches correctly).
4. **Admin Dashboard Activity Key (`frontend/src/pages/admin/AdminDashboard.jsx`):** `adminController.js` returns `recentActivity` at top-level response JSON while `AdminDashboard.jsx` reads `statsData.stats.recentLogs`.
5. **Screenshot Image Path Prefix (`AppDetails.jsx`):** Screenshot URLs are stored with a leading slash (`/uploads/...`), and `<img src={`/${app.screenshots[activeSlide]}`} />` prepends an extra `/`, which resolves cleanly under `http://localhost:3000` in some browsers unless protocol-relative `//uploads/...` is interpreted as a host—a minor detail worth normalizing in future cleanup.

---

## 10. Conclusion & Future Enhancements

UXPulse delivers a cohesive, full-stack UX evaluation platform combining automated screenshot computer vision telemetry, human 8-axis heuristic auditing, AI copilot/assistant tooling, iterative Before-vs-After score tracking, recommendation status management, and downloadable multi-page PDF reporting.

### Planned Future Enhancements (Not Yet Implemented)
- **Cross-Platform Benchmark Matrix:** Side-by-side radar chart comparisons across distinct applications.
- **Category Percentile Ranking Hub:** Industry-wide percentile curves per domain (SaaS, FinTech, HealthTech).
- **Raw Data CSV/JSON Exporters:** Exportable datasets of visual telemetry and evaluation histories.
- **Recommendation Action Kanban Board:** Dedicated drag-and-drop task board for engineering teams.
- **Evaluator Productivity & Workload Analytics:** Administrative turnaround time and review distribution charts.
- **Real-Time Socket.IO Push Notifications:** Connecting the installed `socket.io` / `socket.io-client` packages to replace 30-second polling.
