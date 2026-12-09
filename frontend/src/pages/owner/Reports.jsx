import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  FilePieChart, 
  ExternalLink, 
  Search,
  Award,
  Calendar
} from 'lucide-react';

export const Reports = () => {
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchReports = async () => {
    try {
      setLoading(true);
      const data = await api.get('/api/evaluations');
      if (data.success) {
        setEvaluations(data.evaluations || []);
      }
    } catch (err) {
      alert(`Failed to load reports portfolio: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const filteredReports = evaluations.filter(e => 
    e.appId?.appName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-800 dark:text-white tracking-tight">
            UX Scorecard Reports
          </h1>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
            Access finished professional auditor heuristics portfolios
          </p>
        </div>

        <div className="relative">
          <input 
            type="text" 
            placeholder="Search report app name..."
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
          <p className="mt-3 text-xs font-semibold text-slate-400">Syncing heuristics portfolios...</p>
        </div>
      ) : filteredReports.length === 0 ? (
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-16 text-center">
          <FilePieChart className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">No completed reports enqueued</p>
          <p className="text-[10px] text-slate-400 mt-1">Once assigned UX experts finalize their audits, reports will display here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((report) => (
            <div 
              key={report._id} 
              className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl overflow-hidden hover:border-cyberIndigo/30 transition-all flex flex-col h-full group"
            >
              <div className="p-6 flex-1">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded-md bg-cyberIndigo/10 text-cyberIndigo text-[9px] font-extrabold uppercase tracking-wider">
                    COMPLETED REPORT
                  </span>
                  
                  <span className="text-[9px] text-slate-400 font-bold flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    {new Date(report.updatedAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white mt-4 tracking-tight leading-snug">
                  {report.appId?.appName || 'Platform Audit'}
                </h3>
                
                <div className="mt-6 flex items-center justify-between p-4 bg-slate-50 dark:bg-darkBg/30 rounded-2xl border border-slate-100 dark:border-darkBorder/40">
                  <div>
                    <span className="text-[9px] text-slate-400 font-extrabold uppercase block leading-none">OVERALL SCORE</span>
                    <span className="text-xl font-mono font-black text-cyberEmerald block mt-1.5 leading-none">{report.finalScore?.toFixed(2)} / 10</span>
                  </div>
                  
                  <div className="text-right">
                    <span className="text-[9px] text-slate-400 font-extrabold uppercase block leading-none">UX COMPLIANCE</span>
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200 block mt-1.5 leading-none">
                      {report.finalScore >= 8.5 ? 'GRADE A+' : report.finalScore >= 7.5 ? 'GRADE A' : report.finalScore >= 6.5 ? 'GRADE B' : 'GRADE C'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-darkBg/30 border-t border-slate-100 dark:border-darkBorder/60 flex items-center justify-between gap-4">
                <div className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                  <span>Auditor: {report.evaluatorId?.name || 'Expert'}</span>
                </div>

                <Link
                  to={`/owner/apps/${report.appId?._id}`}
                  className="p-1.5 inline-flex items-center space-x-1 px-3 bg-cyberIndigo hover:bg-cyberIndigo/90 text-white rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span className="text-[9px] font-bold uppercase tracking-wider">View Scorecard</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
