import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  ShieldCheck, 
  Layers, 
  CheckCircle, 
  Activity, 
  ArrowRight,
  TrendingUp,
  FileCheck
} from 'lucide-react';

export const EvaluatorDashboard = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    assigned: 0,
    completed: 0,
    avgGraded: 0
  });

  const fetchEvaluatorData = async () => {
    try {
      setLoading(true);
      const data = await api.get('/api/apps');
      if (data.success) {
        const list = data.apps || [];
        setApps(list);

        const assigned = list.filter(a => a.status === 'assigned' || a.status === 'reviewing').length;
        const completed = list.filter(a => a.status === 'completed').length;

        // Fetch completed evaluations
        const evData = await api.get('/api/evaluations');
        let avgGraded = 0;
        if (evData.success && evData.evaluations?.length) {
          const sum = evData.evaluations.reduce((acc, ev) => acc + (ev.finalScore || 0), 0);
          avgGraded = sum / evData.evaluations.length;
        }

        setStats({ assigned, completed, avgGraded });
      }
    } catch (err) {
      console.error('Failed to load evaluator dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvaluatorData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-cyberIndigo border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-xs font-semibold text-slate-400">Loading audit console...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-800 dark:text-white tracking-tight">
          Evaluator Workspace
        </h1>
        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
          Accredited ML UX Audits & Scorecard Controls
        </p>
      </div>

      {/* Evaluator KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-2xl p-6 shadow-sm hover:border-cyberIndigo/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Assigned Audits</p>
              <h3 className="text-3xl font-black text-slate-800 dark:text-white mt-2 leading-none font-mono">
                {stats.assigned}
              </h3>
            </div>
            <div className="p-3 bg-cyberIndigo/10 text-cyberIndigo rounded-xl">
              <Activity className="w-6 h-6 animate-pulse" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] font-semibold text-cyberIndigo">
            <span>Awaiting Heuristics Audit</span>
          </div>
        </div>

        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-2xl p-6 shadow-sm hover:border-cyberEmerald/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Completed Scorecards</p>
              <h3 className="text-3xl font-black text-slate-800 dark:text-white mt-2 leading-none font-mono">
                {stats.completed}
              </h3>
            </div>
            <div className="p-3 bg-cyberEmerald/10 text-cyberEmerald rounded-xl">
              <CheckCircle className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] font-semibold text-cyberEmerald">
            <span>Finalized UX Reviews</span>
          </div>
        </div>

        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-2xl p-6 shadow-sm hover:border-cyberPurple/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Average Graded Score</p>
              <h3 className="text-3xl font-black text-slate-800 dark:text-white mt-2 leading-none font-mono">
                {stats.avgGraded ? stats.avgGraded.toFixed(2) : '0.00'}
              </h3>
            </div>
            <div className="p-3 bg-cyberPurple/10 text-cyberPurple rounded-xl">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] font-semibold text-cyberPurple">
            <span>Cognitive compliance grade</span>
          </div>
        </div>
      </div>

      {/* Assigned Platforms portfolio */}
      <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-darkBorder mb-6">
          <div>
            <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white">Active Assigned Audits</h3>
            <p className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">Platforms assigned to your account requiring scorecard grades</p>
          </div>
          <Link to="/evaluator/assigned-apps" className="text-xs font-bold text-cyberIndigo hover:underline flex items-center">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>

        {apps.filter(a => a.status === 'assigned' || a.status === 'reviewing').length === 0 ? (
          <div className="py-12 text-center text-xs text-slate-400 font-semibold">
            <ShieldCheck className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3 animate-bounce" />
            <p>You have no active pending audits assigned</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {apps.filter(a => a.status === 'assigned' || a.status === 'reviewing').slice(0, 3).map((app) => (
              <div 
                key={app._id} 
                className="border border-slate-100 dark:border-darkBorder bg-slate-50/50 dark:bg-darkBg/10 rounded-2xl p-5 hover:border-cyberIndigo/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-darkBg text-[9px] font-extrabold uppercase text-slate-500 tracking-wider">
                      {app.category}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-cyberCyan/10 text-cyberCyan text-[9px] font-extrabold uppercase tracking-wider animate-pulse">
                      ASSIGNED
                    </span>
                  </div>
                  <h4 className="font-display font-extrabold text-sm text-slate-800 dark:text-white mt-3 truncate">{app.appName}</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1.5 line-clamp-2 font-medium leading-relaxed">{app.description}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-darkBorder/40 flex items-center justify-between">
                  <span className="text-[9px] text-slate-400 font-bold uppercase">Priority: {app.priority}</span>
                  <Link 
                    to={`/evaluator/apps/${app._id}`}
                    className="py-1 px-3 bg-cyberIndigo hover:bg-cyberIndigo/90 text-white font-display font-bold text-[9px] uppercase tracking-wider rounded-lg shadow-glowIndigo flex items-center space-x-0.5"
                  >
                    <span>Begin Audit</span>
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
