import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  Layers, 
  Search, 
  Calendar, 
  ExternalLink,
  Cpu,
  Sparkles,
  User,
  PlusCircle
} from 'lucide-react';

export const MyApps = () => {
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchApps = async () => {
    try {
      setLoading(true);
      const data = await api.get('/api/apps');
      if (data.success) {
        setApps(data.apps || []);
      }
    } catch (err) {
      alert(`Failed to load applications portfolio: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApps();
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
            My Submitted Platforms
          </h1>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
            Browse and manage your registered audit submissions
          </p>
        </div>

        <div className="flex items-center space-x-3.5 self-end sm:self-auto">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search portfolios..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full sm:w-60 pl-10 pr-4 py-2 border border-slate-200 dark:border-darkBorder rounded-xl bg-white dark:bg-darkCard text-xs font-semibold focus:outline-none focus:border-cyberIndigo focus:ring-1 focus:ring-cyberIndigo transition-all"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
          </div>

          <Link
            to="/owner/submit-app"
            className="py-2 px-4 bg-cyberIndigo hover:bg-cyberIndigo/90 text-white font-display font-bold text-xs rounded-xl shadow-glowIndigo flex items-center space-x-1"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Add App</span>
          </Link>
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center flex flex-col items-center">
          <div className="w-10 h-10 border-4 border-cyberIndigo border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-3 text-xs font-semibold text-slate-400">Loading portfolios catalog...</p>
        </div>
      ) : filteredApps.length === 0 ? (
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-16 text-center">
          <Layers className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">No applications matching requirements</p>
          <Link to="/owner/submit-app" className="mt-3 inline-flex items-center space-x-1.5 text-xs text-cyberIndigo font-bold hover:underline">
            <span>Register first platform now</span>
          </Link>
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
                  
                  <span className={`
                    px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-widest
                    ${app.status === 'pending' ? 'bg-amber-500/10 text-amber-500' : ''}
                    ${app.status === 'assigned' ? 'bg-cyberIndigo/10 text-cyberIndigo' : ''}
                    ${app.status === 'reviewing' ? 'bg-cyberCyan/10 text-cyberCyan' : ''}
                    ${app.status === 'completed' ? 'bg-cyberEmerald/10 text-cyberEmerald' : ''}
                  `}>
                    {app.status === 'pending' ? 'Awaiting Auditor' : app.status}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white mt-4 tracking-tight">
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
                    <span>AI Grade: {app.aiClutterDensity !== undefined ? `${(100 - app.aiClutterDensity).toFixed(0)}%` : 'N/A'}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-darkBg/30 border-t border-slate-100 dark:border-darkBorder/60 flex items-center justify-between gap-4">
                <Link
                  to={`/owner/apps/${app._id}`}
                  className="flex items-center space-x-1 text-[10px] font-bold text-cyberIndigo hover:underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Inspect Audit File</span>
                </Link>

                {app.status === 'pending' ? (
                  <span className="text-[9px] text-amber-500 font-extrabold uppercase">Queueing Auditor</span>
                ) : (
                  <div className="flex items-center space-x-1.5 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    <User className="w-3.5 h-3.5 text-cyberIndigo shrink-0" />
                    <span className="truncate max-w-[100px]">{app.evaluatorId?.name || 'Expert'}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
