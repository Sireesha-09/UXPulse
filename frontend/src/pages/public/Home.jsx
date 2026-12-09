import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { 
  ShieldCheck, 
  Activity, 
  Layers, 
  Zap, 
  ArrowRight, 
  Sliders, 
  FileText, 
  LineChart 
} from 'lucide-react';

export const Home = () => {
  const { isAuthenticated, user } = useAuth();

  const getDashboardPath = () => {
    if (!isAuthenticated) return '/login';
    const paths = {
      admin: '/admin/dashboard',
      owner: '/owner/dashboard',
      evaluator: '/evaluator/dashboard'
    };
    return paths[user.role] || '/login';
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkBg text-slate-800 dark:text-slate-100 transition-colors duration-200 overflow-x-hidden">
      {/* Visual background glows */}
      <div className="absolute top-0 right-1/4 w-[450px] h-[450px] rounded-full bg-cyberIndigo/5 dark:bg-cyberIndigo/10 blur-[100px] -z-10 animate-pulse-glow"></div>
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] rounded-full bg-cyberPurple/5 dark:bg-cyberPurple/5 blur-[80px] -z-10 animate-pulse-glow duration-1000"></div>

      {/* Global public top navbar */}
      <header className="h-20 max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between border-b border-slate-200/50 dark:border-darkBorder">
        <Link to="/" className="flex items-center space-x-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyberIndigo to-cyberPurple flex items-center justify-center text-white font-display font-extrabold text-lg shadow-glowIndigo">
            UX
          </div>
          <span className="font-display font-extrabold text-xl tracking-wider text-slate-800 dark:text-white">
            UXPulse
          </span>
        </Link>
        <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-slate-600 dark:text-slate-400">
          <Link to="/about" className="hover:text-cyberIndigo dark:hover:text-white transition-colors">Heuristic Framework</Link>
          <Link to="/contact" className="hover:text-cyberIndigo dark:hover:text-white transition-colors">Expert Support</Link>
        </nav>
        <div className="flex items-center space-x-4">
          {isAuthenticated ? (
            <Link
              to={getDashboardPath()}
              className="py-2.5 px-5 bg-gradient-to-r from-cyberIndigo to-cyberPurple text-white font-display font-bold text-xs tracking-wider rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center space-x-1.5"
            >
              <span>My Console</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white">
                Sign In
              </Link>
              <Link
                to="/register"
                className="py-2.5 px-5 bg-gradient-to-r from-cyberIndigo to-cyberPurple text-white font-display font-bold text-xs tracking-wider rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-16 pb-20 text-center">
        <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-cyberIndigo/10 text-cyberIndigo text-[10px] font-extrabold tracking-widest uppercase mb-6 font-display shadow-sm">
          <Zap className="w-3 h-3 text-cyberCyan animate-pulse" />
          <span>SaaS AUDITING FOR MACHINE LEARNING</span>
        </span>
        <h1 className="font-display font-black text-4xl sm:text-6xl text-slate-800 dark:text-white tracking-tight leading-none max-w-4xl mx-auto">
          Heuristic UX Evaluation of{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyberIndigo via-cyberPurple to-cyberCyan">
            Predictive Platforms
          </span>
        </h1>
        <p className="mt-6 text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
          Optimizing explainability, mitigating cognitive load, and transforming black-box machine learning models into intuitive, user-centric interactive workflows.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/register"
            className="w-full sm:w-auto py-3.5 px-8 bg-gradient-to-r from-cyberIndigo to-cyberPurple text-white font-display font-bold text-sm tracking-wide rounded-xl shadow-glowIndigo hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
          >
            <span>Submit Your Platform</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/about"
            className="w-full sm:w-auto py-3.5 px-8 border border-slate-200 dark:border-darkBorder hover:bg-slate-100 dark:hover:bg-darkCard/50 text-slate-700 dark:text-slate-200 font-display font-bold text-sm tracking-wide rounded-xl transition-all flex items-center justify-center"
          >
            Explore Heuristics Framework
          </Link>
        </div>
      </section>

      {/* Core Platform Role Architecture Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 border-t border-slate-200/50 dark:border-darkBorder">
        <h3 className="font-display font-extrabold text-2xl text-center text-slate-800 dark:text-white">
          A Three-Way Evaluation Ecosystem
        </h3>
        <p className="text-sm text-slate-400 font-semibold text-center uppercase tracking-widest mt-1.5 font-display mb-12">
          Tailored dashboards for every user role
        </p>

        <div className="grid grid-3col gap-8" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {/* Card 1: App Owner */}
          <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6 sm:p-8 hover:border-cyberCyan/30 hover:-translate-y-1 transition-all group">
            <div className="w-12 h-12 bg-cyberCyan/10 text-cyberCyan rounded-2xl flex items-center justify-center mb-6 shadow-glowCyan">
              <Layers className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-lg text-slate-800 dark:text-white">App Owner Portal</h4>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
              Upload screenshots of your predictive dashboards. Access instant AI visual analytics checking element clutter and accessibility contrast. Receive complete multi-dimensional expert reports.
            </p>
          </div>

          {/* Card 2: UX Evaluator */}
          <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6 sm:p-8 hover:border-cyberIndigo/30 hover:-translate-y-1 transition-all group">
            <div className="w-12 h-12 bg-cyberIndigo/10 text-cyberIndigo rounded-2xl flex items-center justify-center mb-6 shadow-glowIndigo">
              <Sliders className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-lg text-slate-800 dark:text-white">UX Evaluator Dashboard</h4>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
              Leverage our interactive Heuristics Audit Wizard. Grade platforms dynamically across 8 specialized ML criteria (usability, trust, attributions speed, cognitive load) while viewing live SVG radar profiles.
            </p>
          </div>

          {/* Card 3: Administrator */}
          <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6 sm:p-8 hover:border-cyberPurple/30 hover:-translate-y-1 transition-all group">
            <div className="w-12 h-12 bg-cyberPurple/10 text-cyberPurple rounded-2xl flex items-center justify-center mb-6 shadow-glowPurple">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-display font-bold text-lg text-slate-800 dark:text-white">Administrator Console</h4>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
              Moderate global system accounts. Review and approve pending UX Evaluators. Assign expert auditors to submitted analytics platforms, track recent activity feeds, and manage global SaaS analytics.
            </p>
          </div>
        </div>
      </section>

      {/* Heuristic Capabilities Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 py-16 border-t border-slate-200/50 dark:border-darkBorder flex flex-col lg:flex-row items-center gap-12">
        <div className="lg:w-1/2">
          <h3 className="font-display font-extrabold text-3xl text-slate-800 dark:text-white tracking-tight">
            Comprehensive Predictive Heuristic Methodology
          </h3>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
            Standard SaaS usability rules fail when applied to complex artificial intelligence products. Machine learning introduces intense computation wait times, massive statistical settings parameters, and opaque predictive attributions that create deep user friction.
          </p>
          
          <ul className="mt-6 space-y-4">
            <li className="flex items-start space-x-3">
              <div className="p-1 rounded-lg bg-cyberIndigo/10 text-cyberIndigo shrink-0 mt-0.5">
                <LineChart className="w-4 h-4" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-700 dark:text-slate-200">Explainability & Attributions</h5>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold mt-0.5">Exposing feature weights attributions dynamically to answer model "why" scenarios.</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <div className="p-1 rounded-lg bg-cyberPurple/10 text-cyberPurple shrink-0 mt-0.5">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-700 dark:text-slate-200">Wait-State Telemetry</h5>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold mt-0.5">Replacing opaque loading wheels with waving skeleton states detailing background jobs progress.</p>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <div className="p-1 rounded-lg bg-cyberCyan/10 text-cyberCyan shrink-0 mt-0.5">
                <Sliders className="w-4 h-4" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-700 dark:text-slate-200">Adjustable Agency Controls</h5>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-semibold mt-0.5">Fostering user trust by allowing expert overrides over automated parameters.</p>
              </div>
            </li>
          </ul>
        </div>
        
        {/* Right side: SVG Visual Card mimicking a Radar Chart or platform review card */}
        <div className="lg:w-1/2 w-full bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6 sm:p-8 relative shadow-glowIndigo">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-darkBorder pb-4 mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-7 h-7 rounded-lg bg-cyberIndigo flex items-center justify-center text-white font-extrabold text-xs">V</div>
              <div>
                <h5 className="text-xs font-bold text-slate-800 dark:text-white">Vertex Studio</h5>
                <span className="text-[9px] text-slate-400 font-semibold tracking-wider block">ML FINE-TUNING</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-sm font-extrabold text-cyberEmerald block font-mono">8.13 / 10</span>
              <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider block">UX Grade: A</span>
            </div>
          </div>
          
          {/* Mimic a Radar Profile */}
          <div className="h-48 flex items-center justify-center bg-slate-50 dark:bg-darkBg/50 rounded-2xl relative overflow-hidden border border-slate-100 dark:border-darkBorder/40">
            <svg viewBox="0 0 100 100" className="w-40 h-40">
              {/* Radar Rings */}
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(99,102,241,0.06)" strokeWidth="1" />
              <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(99,102,241,0.08)" strokeWidth="1" />
              <circle cx="50" cy="50" r="20" fill="none" stroke="rgba(99,102,241,0.12)" strokeWidth="1" />
              {/* Radar Axes */}
              <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
              <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
              {/* Radar polygon shape */}
              <polygon points="50,18 78,35 74,66 50,82 26,66 22,35" fill="rgba(6, 182, 212, 0.15)" stroke="rgba(6, 182, 212, 0.7)" strokeWidth="1.5" />
              <polygon points="50,25 68,40 65,60 50,75 35,60 32,40" fill="none" stroke="rgba(168, 85, 247, 0.4)" strokeWidth="1" strokeDasharray="2,2" />
            </svg>
            <div className="absolute top-2 left-3 text-[8px] font-bold text-slate-400 uppercase tracking-widest">SVG Radar Profile</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-darkCard border-t border-slate-200 dark:border-darkBorder py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 font-semibold tracking-wider">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded-lg bg-cyberIndigo flex items-center justify-center text-white font-display font-extrabold text-sm leading-none">
              UX
            </div>
            <span className="font-display font-extrabold text-sm text-slate-700 dark:text-slate-300 tracking-wider">
              UXPulse
            </span>
          </div>
          <p className="mt-4 md:mt-0 font-medium">
            UXPulse © 2026. AI-Powered UX Evaluation Platform • Designed & Developed by Gorantla Sireesha.
          </p>
        </div>
      </footer>
    </div>
  );
};
