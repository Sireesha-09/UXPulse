import os
import sys
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

def create_uxpulse_presentation():
    prs = Presentation()
    # 16:9 widescreen
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)

    # Color Palette (Dark Theme matching UXPulse)
    COLOR_BG = RGBColor(11, 17, 32)         # #0B1120 (Deep Dark Slate)
    COLOR_CARD = RGBColor(30, 41, 59)       # #1E293B (Card Dark)
    COLOR_CARD_BORDER = RGBColor(51, 65, 85)# #334155 (Subtle Border)
    COLOR_WHITE = RGBColor(248, 250, 252)   # #F8FAFC (Primary Text)
    COLOR_MUTED = RGBColor(148, 163, 184)   # #94A3B8 (Secondary Text)
    COLOR_PURPLE = RGBColor(168, 85, 247)   # #A855F7 (Primary Accent)
    COLOR_CYAN = RGBColor(56, 189, 248)     # #38BDF8 (Secondary Accent)
    COLOR_EMERALD = RGBColor(16, 185, 129)  # #10B981 (Success/Highlight)
    COLOR_AMBER = RGBColor(245, 158, 11)    # #F59E0B (Warning/Notice)

    blank_layout = prs.slide_layouts[6]

    def set_slide_background(slide):
        bg_shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, prs.slide_width, prs.slide_height)
        bg_shape.fill.solid()
        bg_shape.fill.fore_color.rgb = COLOR_BG
        bg_shape.line.color.rgb = COLOR_BG
        # Send to back by moving it to the first index in shapes tree
        slide.shapes._spTree.remove(bg_shape._element)
        slide.shapes._spTree.insert(2, bg_shape._element)
        return bg_shape

    def add_header(slide, title_text, category_badge="UXPULSE PLATFORM"):
        # Category Badge
        badge = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(0.4), Inches(2.8), Inches(0.35))
        badge.fill.solid()
        badge.fill.fore_color.rgb = COLOR_CARD
        badge.line.color.rgb = COLOR_PURPLE
        badge.line.width = Pt(1)
        tf = badge.text_frame
        tf.vertical_anchor = MSO_ANCHOR.MIDDLE
        p = tf.paragraphs[0]
        p.alignment = PP_ALIGN.CENTER
        run = p.add_run()
        run.text = category_badge.upper()
        run.font.size = Pt(9)
        run.font.bold = True
        run.font.color.rgb = COLOR_PURPLE

        # Main Title
        title_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.8), Inches(11.7), Inches(0.8))
        tf_t = title_box.text_frame
        tf_t.word_wrap = True
        p_t = tf_t.paragraphs[0]
        run_t = p_t.add_run()
        run_t.text = title_text
        run_t.font.size = Pt(24)
        run_t.font.bold = True
        run_t.font.color.rgb = COLOR_WHITE

        # Divider line
        div = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.65), Inches(11.733), Inches(0.02))
        div.fill.solid()
        div.fill.fore_color.rgb = COLOR_CARD_BORDER
        div.line.fill.background()

    def add_card(slide, left, top, width, height, title, items, badge_text="", accent_color=COLOR_PURPLE):
        # Card Background
        card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
        card.fill.solid()
        card.fill.fore_color.rgb = COLOR_CARD
        card.line.color.rgb = COLOR_CARD_BORDER
        card.line.width = Pt(1)

        tf = card.text_frame
        tf.word_wrap = True
        tf.margin_left = Inches(0.25)
        tf.margin_right = Inches(0.25)
        tf.margin_top = Inches(0.2)
        tf.margin_bottom = Inches(0.2)

        # Header paragraph
        p = tf.paragraphs[0]
        if badge_text:
            r_badge = p.add_run()
            r_badge.text = f"[{badge_text.upper()}] "
            r_badge.font.size = Pt(10)
            r_badge.font.bold = True
            r_badge.font.color.rgb = accent_color

        r_title = p.add_run()
        r_title.text = title
        r_title.font.size = Pt(14)
        r_title.font.bold = True
        r_title.font.color.rgb = COLOR_WHITE
        p.space_after = Pt(12)

        # Bullet items
        for item in items:
            p_item = tf.add_paragraph()
            p_item.space_after = Pt(6)
            
            if isinstance(item, tuple):
                # (heading, description)
                r_h = p_item.add_run()
                r_h.text = f"• {item[0]}: "
                r_h.font.size = Pt(11)
                r_h.font.bold = True
                r_h.font.color.rgb = COLOR_CYAN
                
                r_d = p_item.add_run()
                r_d.text = item[1]
                r_d.font.size = Pt(11)
                r_d.font.color.rgb = COLOR_MUTED
            else:
                r_txt = p_item.add_run()
                r_txt.text = f"• {item}"
                r_txt.font.size = Pt(11)
                r_txt.font.color.rgb = COLOR_MUTED

    # =========================================================================
    # SLIDE 1: Title Slide
    # =========================================================================
    slide1 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide1)

    # Decorative background card
    center_card = slide1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.2), Inches(1.2), Inches(10.933), Inches(5.1))
    center_card.fill.solid()
    center_card.fill.fore_color.rgb = COLOR_CARD
    center_card.line.color.rgb = COLOR_PURPLE
    center_card.line.width = Pt(1.5)

    tf1 = center_card.text_frame
    tf1.word_wrap = True
    tf1.vertical_anchor = MSO_ANCHOR.MIDDLE

    p1 = tf1.paragraphs[0]
    p1.alignment = PP_ALIGN.CENTER
    r_badge = p1.add_run()
    r_badge.text = "NEXT-GENERATION UX ENGINEERING & TELEMETRY\n"
    r_badge.font.size = Pt(12)
    r_badge.font.bold = True
    r_badge.font.color.rgb = COLOR_CYAN

    p2 = tf1.add_paragraph()
    p2.alignment = PP_ALIGN.CENTER
    p2.space_before = Pt(10)
    r_title = p2.add_run()
    r_title.text = "UXPulse"
    r_title.font.size = Pt(48)
    r_title.font.bold = True
    r_title.font.color.rgb = COLOR_WHITE

    p3 = tf1.add_paragraph()
    p3.alignment = PP_ALIGN.CENTER
    p3.space_before = Pt(14)
    r_sub = p3.add_run()
    r_sub.text = "AI-Assisted Full-Stack Platform for Automated Visual Telemetry,\nExpert Heuristic Auditing, and Iterative UX Lifecycle Management"
    r_sub.font.size = Pt(16)
    r_sub.font.color.rgb = COLOR_MUTED

    p4 = tf1.add_paragraph()
    p4.alignment = PP_ALIGN.CENTER
    p4.space_before = Pt(28)
    r_meta = p4.add_run()
    r_meta.text = "MERN Stack • Python Computer Vision • Multi-Tenant RBAC • AI Copilot"
    r_meta.font.size = Pt(12)
    r_meta.font.bold = True
    r_meta.font.color.rgb = COLOR_EMERALD

    # =========================================================================
    # SLIDE 2: Problem Statement & Motivation
    # =========================================================================
    slide2 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide2)
    add_header(slide2, "The Problem: Inefficiencies in Traditional UX Auditing", "INDUSTRY CHALLENGES")

    add_card(slide2, Inches(0.8), Inches(1.9), Inches(5.6), Inches(4.9), 
             "Traditional UX Review Bottlenecks", [
                 ("Subjective & Inconsistent", "Evaluations vary heavily by reviewer bias without standardized numerical grounding."),
                 ("Time-Consuming Process", "Manual cognitive walkthroughs often take days to weeks, delaying agile release cycles."),
                 ("Lack of Visual Telemetry", "Designers lack objective metrics on screen clutter, layout equilibrium, and WCAG contrast."),
                 ("Static Deliverables", "Audit results are buried in static slide decks or PDFs that are quickly forgotten.")
             ], badge_text="PAIN POINTS", accent_color=COLOR_AMBER)

    add_card(slide2, Inches(6.9), Inches(1.9), Inches(5.6), Inches(4.9), 
             "The Disconnected UX Lifecycle", [
                 ("No History Tracking", "Prior reviews are overwritten with no mechanism to trace historical progression."),
                 ("Disconnected Action Items", "Recommendations lack status workflows; product owners cannot track fixes in real-time."),
                 ("Absence of AI Augmentation", "Evaluators spend hours manually drafting boilerplate observations and repetitive scorecards."),
                 ("Missing ROI Validation", "Teams struggle to prove whether design iterations actually improved user experience.")
             ], badge_text="LIFECYCLE GAP", accent_color=COLOR_PURPLE)

    # =========================================================================
    # SLIDE 3: The Solution - UXPulse Overview
    # =========================================================================
    slide3 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide3)
    add_header(slide3, "The Solution: UXPulse Hybrid Telemetry Platform", "PLATFORM OVERVIEW")

    card_w = Inches(3.65)
    card_gap = Inches(0.38)
    top_pos = Inches(1.9)
    card_h = Inches(4.9)

    add_card(slide3, Inches(0.8), top_pos, card_w, card_h, 
             "1. Automated AI Telemetry", [
                 ("Computer Vision Engine", "Instant spatial analysis of uploaded dashboard screenshot layouts."),
                 ("Quantitative Metrics", "Calculates Edge Clutter Density, RMS Contrast, and Structural Balance."),
                 ("Zero Wait Time", "Immediate preliminary diagnostics generated prior to human review."),
                 ("Deterministic Benchmarking", "Consistent mathematical scoring immune to evaluator fatigue.")
             ], badge_text="COMPUTER VISION", accent_color=COLOR_CYAN)

    add_card(slide3, Inches(0.8) + card_w + card_gap, top_pos, card_w, card_h, 
             "2. Human Expert Auditing", [
                 ("8-Axis Heuristic Wizard", "Usability, Learnability, Accessibility, Navigation, Consistency, and Speed."),
                 ("Evaluator AI Copilot", "One-click auto-generation of draft scores, strengths, and recommendations."),
                 ("Enterprise Governance", "Evaluators require administrator vetting and explicit assignment."),
                 ("Qualitative Precision", "Expert context meets automated mathematical precision.")
             ], badge_text="HEURISTIC RIGOR", accent_color=COLOR_PURPLE)

    add_card(slide3, Inches(0.8) + (card_w + card_gap)*2, top_pos, card_w, card_h, 
             "3. Closed-Loop Lifecycle", [
                 ("Evaluate & Track", "Chronological audit records preserve every evaluation round."),
                 ("Interactive Action Items", "Live tracking badges (Pending, In Progress, Resolved)."),
                 ("Before vs After Proof", "Calculates net score delta (+Z) and percentage improvement."),
                 ("Executive Export", "Dynamic, client-side PDF audit report compilation.")
             ], badge_text="CONTINUOUS ROI", accent_color=COLOR_EMERALD)

    # =========================================================================
    # SLIDE 4: Architecture & Full-Stack Tech Stack
    # =========================================================================
    slide4 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide4)
    add_header(slide4, "System Architecture & Engineering Technology Stack", "TECHNICAL SPECIFICATIONS")

    add_card(slide4, Inches(0.8), Inches(1.9), Inches(5.6), Inches(4.9), 
             "Modern Web Architecture (MERN)", [
                 ("Frontend Layer", "React 18 SPA built with Vite for blazing-fast HMR and optimized production bundles."),
                 ("Design System", "Tailwind CSS with custom dark cyberpunk theme tokens (Slate-900, Purple, Cyan)."),
                 ("Backend REST API", "Node.js & Express.js with robust routing, error handling, and file streaming."),
                 ("Database & ODM", "MongoDB with Mongoose schemas utilizing virtual getters and post-init hooks."),
                 ("Authentication", "Dual-token JWT (Access & Refresh Tokens) with bcrypt password hashing.")
             ], badge_text="FULL-STACK CORE", accent_color=COLOR_CYAN)

    add_card(slide4, Inches(6.9), Inches(1.9), Inches(5.6), Inches(4.9), 
             "AI & Visual Processing Engine", [
                 ("Computer Vision (Python)", "Standalone Python script executing PIL and NumPy pixel differential edge detection."),
                 ("RMS Contrast Calculation", "Standard deviation of pixel intensities mapped against WCAG AA standards."),
                 ("Resilient Fallback Engine", "Node.js statistical heuristic engine activates seamlessly if Python is absent."),
                 ("Document Generation", "jsPDF browser-side vector and table compiler for executive downloads."),
                 ("Real-Time Telemetry", "ActivityLog audit trails and dynamic notification center.")
             ], badge_text="DATA & AI ENGINE", accent_color=COLOR_PURPLE)

    # =========================================================================
    # SLIDE 5: Multi-Tenant Role-Based Access Control (RBAC)
    # =========================================================================
    slide5 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide5)
    add_header(slide5, "Enterprise Role-Based Access Control (RBAC)", "SECURITY & WORKFLOWS")

    add_card(slide5, Inches(0.8), top_pos, card_w, card_h, 
             "App Owner Workflow", [
                 ("Platform Submission", "Submits web apps with metadata, URLs, priorities, and screenshot uploads."),
                 ("Visual Diagnostics", "Views instant edge clutter density and heuristic cleanliness grades."),
                 ("Action Item Center", "Toggles recommendation statuses between Pending, In Progress, and Resolved."),
                 ("Re-Evaluation Trigger", "Requests fresh audit cycles after implementing improvements."),
                 ("Progress Tracking", "Monitors Before vs After scoreboards and Adoption Readiness.")
             ], badge_text="APP OWNER", accent_color=COLOR_CYAN)

    add_card(slide5, Inches(0.8) + card_w + card_gap, top_pos, card_w, card_h, 
             "UX Evaluator Workflow", [
                 ("Vetted Onboarding", "Evaluators register and remain pending until administrator review."),
                 ("Assigned Portfolio", "Reviews only platforms specifically delegated by administrators."),
                 ("Interactive Wizard", "Grades 8 predictive criteria using dynamic range sliders."),
                 ("AI Copilot Assistance", "One-click auto-generation of draft scores and feedback."),
                 ("Draft vs Finalize", "Saves intermediate progress or publishes finalized scorecards.")
             ], badge_text="UX EVALUATOR", accent_color=COLOR_PURPLE)

    add_card(slide5, Inches(0.8) + (card_w + card_gap)*2, top_pos, card_w, card_h, 
             "Administrator Command Center", [
                 ("Global Analytics", "Real-time metrics on total submissions, evaluator counts, and average UX scores."),
                 ("Workload Assignment", "Delegates incoming platform submissions to qualified evaluators."),
                 ("User Governance", "Approves/rejects evaluator applications; manages user credentials."),
                 ("System Audit Logs", "Monitors user actions, submissions, and logins via ActivityLog."),
                 ("Full Transparency", "Access to all platform portfolios and completed reports.")
             ], badge_text="ADMINISTRATOR", accent_color=COLOR_EMERALD)

    # =========================================================================
    # SLIDE 6: Automated AI Visual Telemetry Engine
    # =========================================================================
    slide6 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide6)
    add_header(slide6, "Deep Dive: Automated AI Visual Telemetry", "COMPUTER VISION")

    add_card(slide6, Inches(0.8), Inches(1.9), Inches(5.6), Inches(4.9), 
             "Algorithmic Image Analysis", [
                 ("Sobel-Like Edge Clutter", "Calculates pixel intensity differentials across X and Y axes to measure visual clutter (0-100%)."),
                 ("RMS Contrast Score", "Computes the standard deviation of grayscale pixels to predict readability against dark/light themes."),
                 ("Structural Asymmetry Index", "Compares left and right pane edge densities to verify visual equilibrium."),
                 ("Font Legibility Estimation", "Evaluates high-frequency spatial gradients to detect crowded or unreadable typography."),
                 ("Navigation Complexity", "Heuristic measurement of top/side navigation density.")
             ], badge_text="IMAGE TELEMETRY", accent_color=COLOR_CYAN)

    add_card(slide6, Inches(6.9), Inches(1.9), Inches(5.6), Inches(4.9), 
             "Actionable Visual Diagnostics", [
                 ("Instant Heuristic Grade", "Inverts clutter density to display a Cleanliness Percentage Grade."),
                 ("Targeted Heuristic Advice", "Generates context-aware layout recommendations (e.g., progressive disclosure)."),
                 ("WCAG Contrast Warnings", "Flags contrast scores below 60% with advice on achieving minimum 4.5:1 ratios."),
                 ("On-Demand Re-Analysis", "Button allows owners to instantly re-analyze updated screenshot revisions."),
                 ("Multi-Slide Gallery", "Interactive carousel supporting multiple screenshot inspections.")
             ], badge_text="DIAGNOSTIC OUTPUT", accent_color=COLOR_PURPLE)

    # =========================================================================
    # SLIDE 7: The AI Suite - Copilot, Chatbot & Predictive Insights
    # =========================================================================
    slide7 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide7)
    add_header(slide7, "The UXPulse AI Suite: Copilot, Assistant & Predictive Intelligence", "AI FEATURES")

    card_2w = Inches(5.6)
    card_2h = Inches(2.35)

    add_card(slide7, Inches(0.8), Inches(1.9), card_2w, card_2h, 
             "1. Evaluator AI Copilot", [
                 ("Automated Draft Generation", "Auto-fills 8-axis sliders, strengths, weaknesses, and recommendations."),
                 ("Domain Context Awareness", "Considers app category and visual telemetry to estimate balanced scores.")
             ], badge_text="AI COPILOT", accent_color=COLOR_PURPLE)

    add_card(slide7, Inches(6.9), Inches(1.9), card_2w, card_2h, 
             "2. Context-Aware AI UX Assistant", [
                 ("Interactive Modal Chatbot", "Answers queries regarding WCAG 2.1 AA rules, visual hierarchy, and UI fixes."),
                 ("Tailwind CSS Snippets", "Provides optimized accessible code snippets on-demand.")
             ], badge_text="AI CHATBOT", accent_color=COLOR_CYAN)

    add_card(slide7, Inches(0.8), Inches(4.45), card_2w, card_2h, 
             "3. Predictive UX Intelligence", [
                 ("Predicted CSAT & NPS", "Forecasts Customer Satisfaction (%) and Net Promoter Scores (+NPS)."),
                 ("Cognitive Load Index", "Categorizes interface mental effort as LOW, OPTIMAL, or HIGH.")
             ], badge_text="PREDICTIVE METRICS", accent_color=COLOR_EMERALD)

    add_card(slide7, Inches(6.9), Inches(4.45), card_2w, card_2h, 
             "4. On-Demand Visual Re-Analysis", [
                 ("Instant Telemetry Refresh", "Re-executes Python/Node edge detection when new screenshots are posted."),
                 ("Activity Logged", "All AI interactions are audited with timestamped activity trails.")
             ], badge_text="TELEMETRY SYNC", accent_color=COLOR_AMBER)

    # =========================================================================
    # SLIDE 8: Iterative UX Lifecycle & Before/After Benchmarking
    # =========================================================================
    slide8 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide8)
    add_header(slide8, "Iterative Lifecycle: Evaluate → Recommend → Improve → Re-Evaluate", "ROI BENCHMARKING")

    add_card(slide8, Inches(0.8), Inches(1.9), Inches(5.6), Inches(4.9), 
             "Chronological Audit History", [
                 ("Non-Destructive Storage", "Multiple evaluation records are preserved sequentially per application."),
                 ("Audit Timeline Selector", "Tabbed UI lets owners seamlessly switch between Audit #1, Audit #2, etc."),
                 ("Adoption Readiness Metric", "Automated classification into HIGH, MEDIUM, or NEEDS IMPROVEMENT."),
                 ("Recommendation Tracking", "Owners interactively mark fixes as Pending, In-Progress, or Resolved."),
                 ("Re-Evaluation Workflow", "One-click request resets app to pending for subsequent auditor rounds.")
             ], badge_text="LIFECYCLE MANAGEMENT", accent_color=COLOR_CYAN)

    add_card(slide8, Inches(6.9), Inches(1.9), Inches(5.6), Inches(4.9), 
             "Before vs. After Scoreboards", [
                 ("Objective Growth Metrics", "Direct side-by-side comparison between initial baseline and latest audit."),
                 ("Net Score Gain (+Z)", "Computes exact numerical delta across Usability, Accessibility, and Nav."),
                 ("Percentage Improvement", "Demonstrates measurable ROI (e.g., +61.5% overall UX enhancement)."),
                 ("Executive PDF Reporting", "Generates comprehensive multi-page PDF reports with full history tables."),
                 ("Stakeholder Presentation Ready", "Clear visual evidence for leadership, clients, and engineering teams.")
             ], badge_text="MEASURABLE ROI", accent_color=COLOR_EMERALD)

    # =========================================================================
    # SLIDE 9: System Verification & Technical Robustness
    # =========================================================================
    slide9 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide9)
    add_header(slide9, "Quality Assurance, Production Builds & Verification", "ENGINEERING EXCELLENCE")

    add_card(slide9, Inches(0.8), Inches(1.9), Inches(5.6), Inches(4.9), 
             "Automated Verification & Build Status", [
                 ("Vite Production Build", "1,888 modules transformed with 0 build errors (Exit Code 0)."),
                 ("Zero-Downtime Migration", "Programmatic database index normalizer drops legacy constraints safely."),
                 ("Graceful Degradation", "AI fallback analyzer ensures server stability if Python packages are missing."),
                 ("JWT Token Refresh Lifecycle", "Silent 401 interception and auto-renewal prevents session interruptions."),
                 ("Cross-Role Verification", "Owner submission -> Admin assignment -> Evaluator grade tested end-to-end.")
             ], badge_text="RELIABILITY", accent_color=COLOR_EMERALD)

    add_card(slide9, Inches(6.9), Inches(1.9), Inches(5.6), Inches(4.9), 
             "Key Technical Achievements", [
                 ("Full Stack Cohesion", "Seamless integration of React, Node, MongoDB, and Python micro-tasks."),
                 ("Enterprise Dark Mode", "Consistent modern Cyberpunk styling without breaking layout components."),
                 ("High-Precision Math", "Custom KaTeX/radar formulas mapping 8-axis polygon coordinates."),
                 ("Self-Contained Seed Data", "One-command database provisioning (`npm run seed`) with demo roles."),
                 ("Comprehensive Docs", "Detailed, verified README.md and multi-role USER_GUIDE.md.")
             ], badge_text="CORE HIGHLIGHTS", accent_color=COLOR_PURPLE)

    # =========================================================================
    # SLIDE 10: Future Roadmap & Conclusion
    # =========================================================================
    slide10 = prs.slides.add_slide(blank_layout)
    set_slide_background(slide10)
    add_header(slide10, "Future Roadmap & Project Summary", "ROADMAP & CONCLUSION")

    add_card(slide10, Inches(0.8), Inches(1.9), Inches(5.6), Inches(4.9), 
             "Planned Enterprise Enhancements", [
                 ("Cross-Platform Benchmark Matrix", "Side-by-side comparative radar chart visualizer across competing apps."),
                 ("Category Benchmarking Hub", "Industry-wide percentile rankings per domain (SaaS, FinTech, HealthTech)."),
                 ("Raw Data CSV/JSON Exporters", "Downloadable research datasets for data science and statistical analysis."),
                 ("Recommendation Action Kanban", "Drag-and-drop task board for product engineering integration."),
                 ("Evaluator Productivity Analytics", "Turnaround times and workload metrics for administrative oversight.")
             ], badge_text="FUTURE ROADMAP", accent_color=COLOR_CYAN)

    add_card(slide10, Inches(6.9), Inches(1.9), Inches(5.6), Inches(4.9), 
             "Project Summary", [
                 ("Revolutionizing UX Audits", "Combines automated computer vision with certified human expertise."),
                 ("Measurable ROI", "Transforms subjective design opinions into quantifiable, trackable growth metrics."),
                 ("Production-Ready Architecture", "Robust MERN + Python stack with role-based security and AI Copilot."),
                 ("Resume & Portfolio Value", "Showcases advanced full-stack engineering, AI integration, and UX design."),
                 ("Open & Extensible", "Modular codebase designed for enterprise scaling and rapid feature expansion.")
             ], badge_text="KEY TAKEAWAYS", accent_color=COLOR_PURPLE)

    # Save presentation
    output_path = os.path.join(os.path.dirname(__file__), "UXPulse_Project_Presentation.pptx")
    prs.save(output_path)
    print(f"Presentation saved successfully to: {output_path}")
    return output_path

if __name__ == "__main__":
    create_uxpulse_presentation()
