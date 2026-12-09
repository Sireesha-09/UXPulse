import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  FilePieChart, 
  ExternalLink, 
  Search,
  Award,
  BookOpen,
  Activity,
  CheckCircle
} from 'lucide-react';

export const ReportsMatrix = () => {
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  const fetchEvaluations = async () => {
    try {
      setLoading(true);
      // Fetch evaluations
      const data = await api.get('/api/evaluations');
      if (data.success) {
        setEvaluations(data.evaluations || []);
      }
    } catch (err) {
      alert(`Failed to load reports: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvaluations();
  }, []);

  const filteredReports = evaluations.filter(e => 
    e.appId?.appName?.toLowerCase().includes(search.toLowerCase()) ||
    e.evaluatorId?.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-800 dark:text-white tracking-tight">
            UX Reports Matrix
          </h1>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
            Historical database of graded cognitive scorecard compliance
          </p>
        </div>

        <div className="relative">
          <input 
            type="text" 
            placeholder="Search app or auditor..."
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
          <p className="mt-3 text-xs font-semibold text-slate-400">Loading audit matrix tables...</p>
        </div>
      ) : filteredReports.length === 0 ? (
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-16 text-center">
          <FilePieChart className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">No completed reports found</p>
          <p className="text-[10px] text-slate-400 mt-1">Once UX experts finish auditing assigned apps, report data will display here</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 dark:border-darkBorder text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                  <th className="px-6 py-4">Predictive Platform</th>
                  <th className="px-6 py-4">Assigned Expert</th>
                  <th className="px-6 py-4">UX Scorecard Grade</th>
                  <th className="px-6 py-4">Audit Date</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-darkBorder text-xs text-slate-600 dark:text-slate-300 font-semibold">
                {filteredReports.map((report) => (
                  <tr key={report._id} className="hover:bg-slate-50/50 dark:hover:bg-darkBg/10 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-slate-800 dark:text-white leading-none">{report.appId?.appName || 'Deleted App'}</p>
                        <span className="text-[10px] text-slate-400 block mt-1.5 font-mono uppercase tracking-wider">{report.appId?.category}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <img 
                          src={`https://api.dicebear.com/7.x/initials/svg?seed=${report.evaluatorId?.name || 'UX'}`}
                          alt={report.evaluatorId?.name}
                          className="w-7 h-7 rounded-md object-cover bg-slate-100 dark:bg-darkBg"
                        />
                        <span className="font-bold text-slate-700 dark:text-slate-200">{report.evaluatorId?.name || 'Expert'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <span className={`
                          font-mono font-black text-xs px-2 py-0.5 rounded-md
                          ${report.finalScore >= 8 ? 'bg-cyberEmerald/10 text-cyberEmerald' : ''}
                          ${report.finalScore >= 6 && report.finalScore < 8 ? 'bg-cyberIndigo/10 text-cyberIndigo' : ''}
                          ${report.finalScore < 6 ? 'bg-rose-500/10 text-rose-500' : ''}
                        `}>
                          {report.finalScore?.toFixed(2)} / 10
                        </span>
                        
                        <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                          Grade: {report.finalScore >= 8.5 ? 'A+' : report.finalScore >= 7.5 ? 'A' : report.finalScore >= 6.5 ? 'B' : 'C'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-[10px] text-slate-400">
                      {new Date(report.updatedAt).toLocaleDateString([], { dateStyle: 'medium' })}
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        to={`/admin/apps/${report.appId?._id}`}
                        className="p-1.5 inline-flex items-center space-x-1.5 rounded-xl border border-slate-100 hover:border-cyberIndigo/30 bg-slate-50 dark:bg-darkBg dark:border-darkBorder text-cyberIndigo hover:scale-[1.01] transition-all"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span className="text-[9px] font-bold uppercase tracking-wider">Scorecard</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
