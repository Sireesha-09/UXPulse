# UXPulse — User Guide & Role Operations Manual

Welcome to **UXPulse**, an AI-assisted UX evaluation and telemetry platform. This user guide provides a complete operational manual explaining how administrators, app owners, and UX evaluators use the platform.

---

## 📑 Table of Contents

1. [System Architecture Overview](#system-architecture-overview)
2. [User Roles & Permissions Matrix](#user-roles--permissions-matrix)
3. [Getting Started & Authentication](#getting-started--authentication)
4. [App Owner Workflows](#app-owner-workflows)
5. [UX Evaluator Workflows](#ux-evaluator-workflows)
6. [Administrator Workflows](#administrator-workflows)
7. [AI Intelligence Suite Guide](#ai-intelligence-suite-guide)
8. [Iterative UX Audit Lifecycle](#iterative-ux-audit-lifecycle)
9. [Troubleshooting & FAQ](#troubleshooting--faq)

---

## 🏗️ System Architecture Overview

UXPulse operates as a closed-loop UX telemetry platform that bridges automated visual AI analytics with human expert heuristic evaluations.

```text
[ App Owner ] ---> Submits Platform & Screenshots
                       │
                       ▼
          [ Automated AI Visual Telemetry ]
          (Edge Clutter, Contrast, Balance)
                       │
                       ▼
            [ Admin Assigns Auditor ]
                       │
                       ▼
       [ UX Evaluator Audits Platform ]
       (AI Copilot + 8-Axis Scorecard)
                       │
                       ▼
     [ Interactive Audit History & Reports ]
   (Before vs After, Badges, PDF Generation)
```

---

## 👥 User Roles & Permissions Matrix

| Capability | App Owner | UX Evaluator | Administrator |
| :--- | :---: | :---: | :---: |
| Submit New Platform & Screenshots | ✅ | ❌ | ❌ |
| View Own Submissions | ✅ | ❌ | ✅ (All Apps) |
| View Assigned Applications | ❌ | ✅ | ✅ |
| Access AI Visual Telemetry | ✅ | ✅ | ✅ |
| Ask Interactive AI UX Assistant | ✅ | ✅ | ✅ |
| Auto-Generate Scorecard with AI Copilot | ❌ | ✅ | ✅ |
| Submit / Draft Heuristic Evaluations | ❌ | ✅ | ✅ |
| Update Recommendation Status Badges | ✅ | ❌ | ✅ |
| Request Re-Evaluation Round | ✅ | ❌ | ❌ |
| Approve / Reject Evaluator Accounts | ❌ | ❌ | ✅ |
| Assign Evaluator to Application | ❌ | ❌ | ✅ |
| Download PDF Audit Reports | ✅ | ✅ | ✅ |

---

## 🔑 Getting Started & Authentication

### 1. Account Access & Seed Credentials

If using seeded demo data, login using the following credentials:

- **Administrator**: `admin@uxpulse.com` / `Admin@123`
- **App Owner 1**: `owner1@uxpulse.com` / `Owner@123`
- **App Owner 2**: `owner2@uxpulse.com` / `Owner@123`
- **Evaluator 1 (Active)**: `evaluator1@uxpulse.com` / `Eval@123`
- **Evaluator 2 (Pending Approval)**: `evaluator2@uxpulse.com` / `Eval@123`

### 2. User Registration

1. Navigate to `/register`.
2. Enter your **Name**, **Email**, and **Password**.
3. Select your designated role:
   - **App Owner**: Account is activated immediately upon submission.
   - **UX Evaluator**: Account is created in `pending` state and requires administrator approval before login.

---

## 🚀 App Owner Workflows

### 1. Submitting a Platform for Evaluation
1. Log in as an **App Owner**.
2. Click **Submit App** from the navigation sidebar.
3. Fill in the submission details:
   - **Platform Name**, **Website URL**, **Category** (e.g. SaaS, FinTech, E-Commerce), **Platform Type**, **Version**, **Priority Review**, and **Description**.
4. Upload interface screenshot images (up to 5 images, max 5MB each).
5. Click **Submit Platform for Audit**.
6. The system automatically triggers a preliminary **AI Visual Audit** on the primary screenshot.

### 2. Monitoring Audit Progress & Layout Telemetry
1. Open **My Apps** or navigate to the platform details page (`/owner/apps/:id`).
2. Review the **AI Automated Layout Telemetry** card:
   - **Edge Clutter Density**: Percentage of visual noise and pixel differentials.
   - **Heuristic Cleanliness Grade**: Normalized visual clarity score.
   - **Interactive Diagnostics**: AI-generated suggestions for layout balance and contrast.

### 3. Reviewing Reports & Managing Recommendations
1. Once an evaluator completes the audit, the platform status updates to `completed`.
2. View the **UX Evaluation Scorecard Report**:
   - **8-Axis Score Metrics**: Usability, Learnability, Accessibility, Navigation, Consistency, Telemetry Speed, Explainable AI, Satisfaction.
   - **Adoption Readiness Grade**: `HIGH`, `MEDIUM`, or `NEEDS IMPROVEMENT`.
3. Manage **Actionable UI Fixes**:
   - Locate the recommendations list.
   - Toggle individual status badges between `Pending`, `In Progress`, and `Resolved`.

### 4. Requesting a Re-Evaluation Round
1. After making product improvements based on recommendations, click **Request Re-evaluation**.
2. Confirm the request. The application status reverts to `pending` and appears in the Admin queue for a new audit round.
3. Upon completion of Audit #2, inspect the **Before vs After Scoreboard** to view net score improvements ($+Z$ and percentage growth).

---

## 🎓 UX Evaluator Workflows

### 1. Approving Evaluator Accounts (Prerequisite)
Newly registered evaluators must wait for an Administrator to approve their account via `/admin/users`.

### 2. Accessing Assigned Applications
1. Log in as an **Active UX Evaluator**.
2. Navigate to **Assigned Apps** (`/evaluator/assigned-apps`).
3. Select an assigned submission to open the details view (`/evaluator/apps/:id`).

### 3. Using the Evaluator AI Copilot
1. Scroll to the **Interactive Heuristic Review Wizard** form.
2. Click **⚡ Auto-Generate with AI Copilot**.
3. The AI Copilot analyzes the app category and visual screenshot metrics, populating:
   - Score sliders (1-10) for all 8 heuristic criteria.
   - Qualitative **Strengths**, **Weaknesses**, and **Actionable Recommendations**.
4. Refine any values or text as needed.

### 4. Draft vs. Final Audit Submission
- **Save Draft Profile**: Saves transient scores without closing the review.
- **Finalize Audit & Publish**: Marks the evaluation as `completed`, publishes the scorecard, and notifies the App Owner.

---

## 🛡️ Administrator Workflows

### 1. Global Admin Dashboard
Log in as an Admin (`/admin/dashboard`) to inspect:
- Total App Submissions, Evaluators Count, Pending Approvals, Average UX Score.
- Real-time **System Activity Stream** (`ActivityLog`).

### 2. Managing Users & Approving Evaluators
1. Navigate to **Manage Users** (`/admin/users`).
2. Filter users by role (`evaluator`).
3. Click **Approve Evaluator** to activate pending evaluator accounts.

### 3. Assigning Evaluators to Applications
1. Navigate to **All Submissions** (`/admin/apps`).
2. Open a pending platform.
3. Under **Expert Auditor Assignment**, select an active evaluator from the dropdown.
4. Click **Assign Auditor**.

---

## 🤖 AI Intelligence Suite Guide

### 1. Interactive AI UX Assistant Chatbot
- Click **Ask AI Assistant** in the top action header of any platform detail page.
- Type custom queries or click quick action chips:
  - *Check WCAG Contrast*
  - *Reduce Visual Clutter*
  - *Explain Evaluation Scores*
  - *Get Card CSS Snippet*

### 2. Predictive UX Intelligence Grid
Located inside the Layout Telemetry card:
- **Predicted CSAT**: Estimated Customer Satisfaction Score.
- **Predicted NPS**: Net Promoter Score prediction.
- **Cognitive Load Index**: `LOW`, `OPTIMAL`, or `HIGH`.
- Click **Refresh AI Summary** to re-compute insights based on the latest metrics.

### 3. On-Demand Screenshot Re-Analysis
Click **Re-Analyze** on the visual telemetry card to re-execute image edge analysis and update contrast and clutter scores.

---

## 🔄 Iterative UX Audit Lifecycle

```text
Round 1 Audit (Initial Submission)
 ├── Status: Completed
 ├── Score: 5.2 / 10 | Adoption Readiness: NEEDS IMPROVEMENT
 └── Action Items: 3 Pending Recommendations

Owner Implements Product Changes
 └── Clicks "Request Re-evaluation"

Round 2 Audit (Re-Evaluation)
 ├── Status: Completed
 ├── Score: 8.4 / 10 | Adoption Readiness: HIGH
 └── Before vs After Metrics: +3.20 (+61.5% Improvement)
```

---

## ❓ Troubleshooting & FAQ

### Q: Why can't a newly registered evaluator log in?
**A:** Evaluator accounts require explicit administrator approval. An admin must log in, visit `/admin/users`, and click **Approve Evaluator**.

### Q: What happens if Python is not installed on the server machine?
**A:** The backend automatically executes the **Node-based Fallback Analyzer** (`runNodeFallbackAnalyzer`), ensuring seamless operation without breaking API requests.

### Q: How do I generate a PDF Audit Report?
**A:** Open any completed platform details page and click **Download PDF Report**. The system compiles the report using `jsPDF`.

---

## 📞 Support & Verification

For local development support, verify database logs via `backend/server.js` or inspect API health at `http://localhost:5000/api/health`.
