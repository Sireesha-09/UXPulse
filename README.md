# UXPulse — AI-Assisted UX Evaluation & Iterative Auditing Platform

![UXPulse Platform](https://img.shields.io/badge/UXPulse-v1.5.0-purple.svg)
![License](https://img.shields.io/badge/License-MIT-blue.svg)
![Stack](https://img.shields.io/badge/Stack-Node.js%20%7C%20Express%20%7C%20MongoDB%20%7C%20React%20%7C%20TailwindCSS-emerald.svg)

**UXPulse** is a full-stack, multi-tenant UX evaluation and telemetry platform designed for predictive analytics tools and web applications. It streamlines the entire user experience auditing lifecycle—from automated AI screenshot telemetry and interactive AI assistance to expert human heuristic scoring, iterative audit history tracking, and downloadable executive PDF reports.

---

## 🌟 Key Highlights & Architecture Features

### 🔐 1. Enterprise Multi-Role Access Control (RBAC)
- **App Owner**: Submits digital platforms with screenshot uploads, views visual layout telemetry, tracks recommendation action item statuses (`Pending`, `In Progress`, `Resolved`), monitors iterative before/after UX scores, and requests re-evaluations.
- **UX Evaluator**: Accesses assigned applications, uses an 8-axis interactive heuristic scoring wizard with an **AI Copilot** draft auto-generator, and submits expert qualitative feedback. Accounts require explicit admin approval before accessing the platform.
- **Administrator**: Full platform command center with global system statistics, user management (evaluator approval/rejection), auditor assignment workflows, and system activity logs.

### 🤖 2. Dual AI Intelligence Suite
- **Automated AI Visual Audit Telemetry**: Runs an automated Python/Node image analysis engine (`ai_analyzer.py` / `aiAnalyzer.js`) on submitted screenshot layouts to compute edge clutter density, layout balance, contrast ratios, and spatial frequency font legibility grades.
- **Context-Aware AI UX Assistant Chatbot**: Interactive modal assistant connected to `/api/ai/chat`. Evaluates specific platform parameters, WCAG 2.1 AA accessibility guidelines, clutter reduction strategies, and Tailwind CSS code snippets.
- **Evaluator AI Copilot**: One-click scorecard draft generator (`/api/ai/generate-evaluation-draft`) that populates usability sliders, strengths, weaknesses, and actionable recommendations based on visual telemetry and category heuristics.
- **Predictive UX Analytics & Executive Insights**: Generates AI executive summaries alongside predicted CSAT percentages, predicted Net Promoter Scores (NPS), and Cognitive Load Index ratings (`LOW`, `OPTIMAL`, `HIGH`).

### 🔄 3. Iterative UX Audit Workflow (Evaluate → Recommend → Improve → Re-Evaluate)
- **Chronological History Tracking**: Preserves full audit history per application without overwriting past evaluation documents.
- **Before vs. After Comparison**: Computes score progression, net points improved ($+Z$), and percentage growth across iterative review rounds.
- **Adoption Readiness Grade**: Automatically computes virtual readiness grade (`HIGH`, `MEDIUM`, `NEEDS IMPROVEMENT`) based on composite scorecard metrics.
- **Interactive Action Item Badges**: Allows App Owners to toggle recommendation statuses in real-time.
- **Re-Evaluation Workflow**: One-click re-evaluation request for owners to reset app state for subsequent auditor reviews.

### 📄 4. Executive Reporting & Audit Telemetry
- **Dynamic PDF Report Generation**: Client-side jsPDF compiler generating structured multi-page audit reports with before/after scoreboards, history tables, recommendation statuses, and evaluator feedback.
- **Audit Logs & Notification System**: System-wide activity logs (`ActivityLog`) and notification center for assignment events, review completion, and status updates.

---

## 🛠️ Tech Stack & Prerequisites

### Frontend
- **Framework**: React 18 (Vite build engine)
- **Styling**: Tailwind CSS (Dark Cyberpunk Theme tokens)
- **Icons**: Lucide React
- **PDF Export**: jsPDF

### Backend
- **Runtime**: Node.js 18+ (Express REST API)
- **Database**: MongoDB with Mongoose ORM (Virtual getters, post-init hooks, schema normalization)
- **Authentication**: Dual-token JWT (Access Token + Refresh Token flow) with bcrypt password hashing
- **File Storage**: Multer file uploads with static serving
- **AI Engine**: Python 3 (PIL + OpenCV fallback heuristic engine)

---

## 📁 Repository Structure

```text
uxpulse/
├── backend/
│   ├── config/             # DB Connection & Environment Config
│   ├── controllers/        # App, Admin, Auth, Evaluation, AI Controllers
│   ├── middleware/         # JWT Auth, Role Authorization, Multer Uploads
│   ├── models/             # Mongoose Schemas (User, App, Evaluation, Notification, ActivityLog)
│   ├── routes/             # Express API Endpoints
│   ├── seeds/              # Database Seeder (Seed Users & Drop Legacy Indexes)
│   ├── utils/              # AI Analyzer Spawner & Mock Email Utility
│   ├── uploads/            # Uploaded Screenshot Images
│   ├── ai_analyzer.py      # Python OpenCV/PIL Visual Audit Script
│   ├── package.json
│   └── server.js           # Server Entry Point
├── frontend/
│   ├── src/
│   │   ├── components/     # Common Components & AI Assistant Modal
│   │   ├── context/        # Auth Context Provider
│   │   ├── hooks/          # Custom Auth & API Hooks
│   │   ├── layouts/        # Dashboard Shell Layout
│   │   ├── pages/          # Admin, Owner, Evaluator & Shared Detail Views
│   │   ├── services/       # Fetch API Client with 401 Interceptors
│   │   ├── App.jsx         # React Router v6 Configuration
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── README.md
└── USER_GUIDE.md
```

---

## ⚡ Quick Start & Setup Guide

### 1. Clone & Install Dependencies

```powershell
# Install Backend Dependencies
cd backend
npm install

# Install Frontend Dependencies
cd ..\frontend
npm install
```

### 2. Environment Configuration

Ensure `backend/.env` is configured properly:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/uxpulse
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
```

### 3. Seed Demo Database

Run the seeder script to populate initial users, drop legacy database unique constraints, and prepare demo data:

```powershell
cd backend
npm run seed
```

#### Demo Credentials:
- **Admin**: `admin@uxpulse.com` / `Admin@123`
- **App Owner 1**: `owner1@uxpulse.com` / `Owner@123`
- **App Owner 2**: `owner2@uxpulse.com` / `Owner@123`
- **Evaluator 1 (Active)**: `evaluator1@uxpulse.com` / `Eval@123`
- **Evaluator 2 (Pending)**: `evaluator2@uxpulse.com` / `Eval@123`

### 4. Start Application

```powershell
# Start Backend API (Terminal 1)
cd backend
npm run dev

# Start Frontend Dev Server (Terminal 2)
cd frontend
npm run dev
```

Default Access Points:
- **Frontend App**: `http://localhost:3000/`
- **Backend API**: `http://localhost:5000/`

---

## 🔗 Key API Route Reference

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register new Owner or Evaluator account |
| `POST` | `/api/auth/login` | Public | Authenticate user & return JWT tokens |
| `POST` | `/api/auth/refresh` | Public | Issue new access token using refresh token |
| `POST` | `/api/apps` | Owner | Submit new platform with screenshot uploads |
| `GET` | `/api/apps` | Authenticated | List submissions (role-filtered) |
| `GET` | `/api/apps/:id` | Authenticated | Fetch specific application details |
| `POST` | `/api/apps/:id/re-evaluate` | Owner | Request re-evaluation round |
| `POST` | `/api/evaluations` | Evaluator/Admin | Submit or update UX evaluation scorecard |
| `GET` | `/api/evaluations` | Authenticated | Fetch evaluations (supports `?appId=XYZ`) |
| `PUT` | `/api/evaluations/:id/recommendations/:recIndex/status` | Owner/Admin | Update recommendation status |
| `POST` | `/api/ai/chat` | Authenticated | Interact with Context-Aware AI UX Assistant |
| `POST` | `/api/ai/generate-evaluation-draft` | Evaluator/Admin | Auto-generate scorecard draft with AI Copilot |
| `POST` | `/api/ai/executive-summary` | Authenticated | Generate AI executive summary & predictive CSAT/NPS |
| `POST` | `/api/ai/re-analyze/:appId` | Authenticated | On-demand visual screenshot re-analysis |
| `GET` | `/api/admin/stats` | Admin | Fetch system analytics & global KPIs |
| `PUT` | `/api/admin/assign-evaluator` | Admin | Assign evaluator to platform submission |
| `PUT` | `/api/admin/users/:id/status` | Admin | Approve or reject pending evaluator user |

---

## 🔮 Planned & Future Roadmap Enhancements

The following features are designed for future platform releases:

- [ ] **Cross-Platform Comparison Matrix**: Side-by-side comparative radar chart visualizer across different apps.
- [ ] **Category Benchmarking Hub**: Industry-wide percentile scoring and percentile rankings per domain (e.g. SaaS vs. FinTech).
- [ ] **Raw Data CSV/JSON Exporters**: Downloadable raw audit datasets for statistical analysis.
- [ ] **Dedicated Action Center Kanban Board**: Drag-and-drop recommendation task board for product engineering teams.
- [ ] **Evaluator Productivity & Performance Metrics**: Detailed turnaround times and audit distribution charts for admins.
- [ ] **WCAG 2.1 AA Deep Compliance Checker**: Advanced automated DOM & color contrast validator.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more details.
