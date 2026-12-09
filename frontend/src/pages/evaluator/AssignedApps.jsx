import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  ShieldCheck, 
  Search, 
  Calendar, 
  ExternalLink,
  Cpu,
  Layers
} from 'lucide-react';

export const AssignedApps = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchAssignedApps = async () => {
    try {
      setLoading(true);
      const data = await api.get('/api/apps');
      if (data.success) {
        // Filter list for only assigned/reviewing apps
        const list = (data.apps || []).filter(a => a.status === 'assigned' || a.status === 'reviewing');
        setApps(list);
      }
    } catch (err) {
      alert(`Failed to load assigned apps list: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssignedApps();
  }, []);

  const filteredApps = apps.filter(a =>
    a.appName.toLowerCase().includes(search.toLowerCase()) ||
    a.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-800 dark:text-white tracking-tight">
            Assigned Platform Audits
          </h1>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
            Perform Heuristic UX Scorecard Grading on enqueued products
          </p>
        </div>

        <div className="relative">
          <input 
            type="text" 
            placeholder="Search assigned platform..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 pl-10 pr-4 py-2 border border-slate-200 dark:border-darkBorder rounded-xl bg-white dark:bg-darkCard text-xs font-semibold focus:outline-none focus:border-cyberIndigo focus:ring-1 focus:ring-cyberIndigo transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center flex flex-col items-center">
          <div className="w-10 h-10 border-4 border-cyberIndigo border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-3 text-xs font-semibold text-slate-400">Loading audit queue...</p>
        </div>
      ) : filteredApps.length === 0 ? (
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-16 text-center">
          <ShieldCheck className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">You have no active pending audits</p>
          <p className="text-[10px] text-slate-400 mt-1">When Administrators assign new platforms to you, they will appear here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredApps.map((app) => (
            <div 
              key={app._id} 
              className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl overflow-hidden hover:border-cyberIndigo/30 transition-all flex flex-col h-full group"
            >
              <div className="p-6 flex-1">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-darkBg text-[9px] font-extrabold uppercase text-slate-500 tracking-wider">
                    {app.category}
                  </span>
                  
                  <span className="px-2 py-0.5 rounded-md bg-cyberCyan/10 text-cyberCyan text-[9px] font-extrabold uppercase tracking-wider animate-pulse">
                    ASSIGNED
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white mt-4 tracking-tight leading-snug">
                  {app.appName}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold line-clamp-3 leading-relaxed mt-2">
                  {app.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-slate-50 dark:border-darkBorder/40 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                    <span>{new Date(app.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
                  </div>
                  
                  <div className="flex items-center space-x-1.5">
                    <Cpu className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                    <span>Priority: <span className="font-mono text-cyberRose">{app.priority}</span></span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-darkBg/30 border-t border-slate-100 dark:border-darkBorder/60 flex items-center justify-end gap-4">
                <Link
                  to={`/evaluator/apps/${app._id}`}
                  className="p-1.5 inline-flex items-center space-x-1 px-4 bg-cyberIndigo hover:bg-cyberIndigo/90 text-white rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="text-[9px] font-bold uppercase tracking-wider">Inspect & Audit</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
