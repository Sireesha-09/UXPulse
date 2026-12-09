import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { 
  Zap, 
  Brain, 
  Accessibility, 
  Compass, 
  Eye, 
  Smartphone, 
  Gauge, 
  Smile,
  ArrowLeft
} from 'lucide-react';

export const About = () => {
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

  const heuristics = [
    {
      name: 'Usability & Trust attribution',
      desc: 'How easily users interact with automated machine learning parameters and whether prediction confidence levels are exposed visually (e.g., confidence intervals, attributions charts).',
      icon: Brain,
      color: 'text-cyberIndigo bg-cyberIndigo/10'
    },
    {
      name: 'Learnability & Documentation',
      desc: 'Onboarding flows and progressive help panels that demystify complex neural network inputs and explain hyperparameter rules to non-technical domain experts.',
      icon: Zap,
      color: 'text-cyberPurple bg-cyberPurple/10'
    },
    {
      name: 'Accessibility (WCAG Compliance)',
      desc: 'Ensuring data visualizations, complex tables, and prediction highlights are legible under standard contrast ratios (minimum 4.5:1 WCAG AA) and keyboard-navigable.',
      icon: Accessibility,
      color: 'text-cyberCyan bg-cyberCyan/10'
    },
    {
      name: 'Navigation & Flat Structures',
      desc: 'Path architectures within complex ML dashboards. Mitigating nested configurations by implementing clean sidebars and expert flat menus.',
      icon: Compass,
      color: 'text-cyberEmerald bg-cyberEmerald/10'
    },
    {
      name: 'Visual Consistency & Grid Alignment',
      desc: 'Aligning metric numbers, forecast graphs, hyperparameter cards, and telemetry logs into professional cohesive grids with harmonious curated color palettes.',
      icon: Eye,
      color: 'text-cyberAmber bg-cyberAmber/10'
    },
    {
      name: 'Mobile Responsiveness',
      desc: 'Adapting wide multi-pane tabular grids, massive scatter plots, and configuration sliders to operate legibly and comfortably on mobile device viewports.',
      icon: Smartphone,
      color: 'text-cyberRose bg-cyberRose/10'
    },
    {
      name: 'Task Completion Speed & Telemetry',
      desc: 'Frictional latency management. Exposing waving skeleton screens and background logs ("Tuning covariance matrices...") during long model training operations to alleviate wait anxiety.',
      icon: Gauge,
      color: 'text-cyberCyan bg-cyberCyan/10'
    },
    {
      name: 'User Satisfaction & Actionability',
      desc: 'Whether prediction attributions are context-aware and provide immediate user actions, avoiding stagnant outputs and creating proactive workflows.',
      icon: Smile,
      color: 'text-cyberEmerald bg-cyberEmerald/10'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkBg text-slate-800 dark:text-slate-100 transition-colors duration-200">
      {/* Navbar header */}
      <header className="h-20 max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between border-b border-slate-200/50 dark:border-darkBorder">
        <Link to="/" className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyberIndigo to-cyberPurple flex items-center justify-center text-white font-display font-extrabold text-lg shadow-glowIndigo">
            UX
          </div>
          <span className="font-display font-extrabold text-xl tracking-wider text-slate-800 dark:text-white">
            UXPulse
          </span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-sm font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center space-x-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      {/* Hero section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-12 pb-16">
        <h1 className="font-display font-black text-3xl sm:text-5xl text-slate-800 dark:text-white tracking-tight leading-none text-center">
          The Predictive Heuristics Framework
        </h1>
        <p className="mt-4 text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-medium text-center leading-relaxed">
          UXPulse audits predictive platforms against 8 customized dimensions specifically engineered to evaluate complex machine learning interfaces.
        </p>

        {/* Grid cards */}
        <div className="grid grid-2col gap-8 mt-12" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
          {heuristics.map((h, i) => {
            const Icon = h.icon;
            return (
              <div 
                key={i}
                className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6 sm:p-8 flex items-start space-x-5 hover:-translate-y-0.5 transition-all shadow-sm"
              >
                <div className={`p-3.5 rounded-2xl shrink-0 ${h.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base text-slate-800 dark:text-white">
                    {i + 1}. {h.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed font-semibold">
                    {h.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
