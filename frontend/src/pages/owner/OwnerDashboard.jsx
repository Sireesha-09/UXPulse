import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  PlusCircle, 
  Layers, 
  ShieldCheck, 
  AlertCircle, 
  ArrowRight,
  TrendingUp,
  Activity,
  Award
} from 'lucide-react';

export const OwnerDashboard = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    reviewing: 0,
    pending: 0,
    avgScore: 0
  });

  const fetchOwnerData = async () => {
    try {
      setLoading(true);
      const data = await api.get('/api/apps');
      if (data.success) {
        const list = data.apps || [];
        setApps(list);

        // Compute metrics
        const total = list.length;
        const completed = list.filter(a => a.status === 'completed').length;
        const reviewing = list.filter(a => a.status === 'assigned' || a.status === 'reviewing').length;
        const pending = list.filter(a => a.status === 'pending').length;

        // Fetch completed evaluations to compute average score
        const evData = await api.get('/api/evaluations');
        let avgScore = 0;
        if (evData.success && evData.evaluations?.length) {
          const scoresSum = evData.evaluations.reduce((sum, ev) => sum + (ev.finalScore || 0), 0);
          avgScore = scoresSum / evData.evaluations.length;
        }

        setStats({ total, completed, reviewing, pending, avgScore });
      }
    } catch (err) {
      console.error('Failed to load owner dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOwnerData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-cyberIndigo border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-xs font-semibold text-slate-400">Syncing telemetry data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Title with Submit CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-800 dark:text-white tracking-tight">
            Client Console
          </h1>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
            Predictive Analytics Platform Portfolios
          </p>
        </div>
        
        <Link
          to="/owner/submit-app"
          className="self-start sm:self-auto py-3 px-6 bg-gradient-to-r from-cyberIndigo to-cyberPurple text-white font-display font-bold text-xs tracking-wider rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center space-x-1.5"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Submit New Platform</span>
        </Link>
      </div>

      {/* Owner KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* KPI 1 */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-2xl p-6 shadow-sm hover:border-cyberIndigo/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Audit Catalog</p>
              <h3 className="text-3xl font-black text-slate-800 dark:text-white mt-2 leading-none font-mono">
                {stats.total}
              </h3>
            </div>
            <div className="p-3 bg-cyberIndigo/10 text-cyberIndigo rounded-xl">
              <Layers className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] font-semibold text-cyberIndigo">
            <TrendingUp className="w-3.5 h-3.5 mr-1" />
            <span>Platform portfolios</span>
          </div>
        </div>

        {/* KPI 2 */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-2xl p-6 shadow-sm hover:border-cyberEmerald/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Completed Reviews</p>
              <h3 className="text-3xl font-black text-slate-800 dark:text-white mt-2 leading-none font-mono">
                {stats.completed}
              </h3>
            </div>
            <div className="p-3 bg-cyberEmerald/10 text-cyberEmerald rounded-xl">
              <ShieldCheck className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] font-semibold text-cyberEmerald">
            <span>Graded UX Scorecards</span>
          </div>
        </div>

        {/* KPI 3 */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-2xl p-6 shadow-sm hover:border-cyberCyan/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Audits</p>
              <h3 className="text-3xl font-black text-slate-800 dark:text-white mt-2 leading-none font-mono">
                {stats.reviewing}
              </h3>
            </div>
            <div className="p-3 bg-cyberCyan/10 text-cyberCyan rounded-xl">
              <Activity className="w-6 h-6 animate-pulse" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] font-semibold text-cyberCyan">
            <span>Reviewer actively evaluating</span>
          </div>
        </div>

        {/* KPI 4 */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-2xl p-6 shadow-sm hover:border-cyberPurple/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">UX Compliance Grade</p>
              <h3 className="text-3xl font-black text-slate-800 dark:text-white mt-2 leading-none font-mono">
                {stats.avgScore ? stats.avgScore.toFixed(1) : '0.0'}
              </h3>
            </div>
            <div className="p-3 bg-cyberPurple/10 text-cyberPurple rounded-xl">
              <Award className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] font-semibold text-cyberPurple">
            <span>Average Platforms Score</span>
          </div>
        </div>
      </div>

      {/* Submission portfolios grid split */}
      <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-darkBorder mb-6">
          <div>
            <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white">Recent Platform Submissions</h3>
            <p className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">Track audit status, AI scores, and reviewer logs</p>
          </div>
          <Link to="/owner/my-apps" className="text-xs font-bold text-cyberIndigo hover:underline flex items-center">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>

        {apps.length === 0 ? (
          <div className="py-16 text-center">
            <Layers className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">No platforms uploaded yet</p>
            <p className="text-[10px] text-slate-400 mt-1">Get started by clicking "Submit New Platform" above!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {apps.slice(0, 3).map((app) => (
              <div 
                key={app._id} 
                className="border border-slate-100 dark:border-darkBorder bg-slate-50/50 dark:bg-darkBg/10 rounded-2xl p-5 hover:border-cyberIndigo/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-darkBg text-[9px] font-extrabold uppercase text-slate-500 tracking-wider">
                      {app.category}
                    </span>
                    <span className={`
                      px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-wider
                      ${app.status === 'pending' ? 'bg-amber-500/10 text-amber-500' : ''}
                      ${app.status === 'assigned' || app.status === 'reviewing' ? 'bg-cyberCyan/10 text-cyberCyan' : ''}
                      ${app.status === 'completed' ? 'bg-cyberEmerald/10 text-cyberEmerald' : ''}
                    `}>
                      {app.status === 'pending' ? 'Awaiting Auditor' : app.status}
                    </span>
                  </div>
                  <h4 className="font-display font-extrabold text-sm text-slate-800 dark:text-white mt-3 truncate">{app.appName}</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 font-medium leading-relaxed">{app.description}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-darkBorder/40 flex items-center justify-between">
                  <span className="text-[9px] text-slate-400 font-bold uppercase">AI Clutter: {app.aiClutterDensity !== undefined ? `${app.aiClutterDensity.toFixed(0)}%` : 'N/A'}</span>
                  <Link 
                    to={`/owner/apps/${app._id}`}
                    className="text-[10px] font-bold text-cyberIndigo hover:underline flex items-center space-x-0.5"
                  >
                    <span>Inspect</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
