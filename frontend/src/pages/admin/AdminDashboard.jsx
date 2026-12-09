import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  Users, 
  Layers, 
  ShieldCheck, 
  AlertCircle, 
  Check, 
  X, 
  ArrowRight,
  TrendingUp,
  Activity,
  Calendar
} from 'lucide-react';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [pendingEvaluators, setPendingEvaluators] = useState([]);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(null);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Fetch stats
      const statsData = await api.get('/api/admin/stats');
      if (statsData.success) {
        setStats(statsData.stats);
        setActivities(statsData.stats.recentLogs || []);
      }

      // Fetch pending evaluators
      const usersData = await api.get('/api/admin/users?role=evaluator&status=pending');
      if (usersData.success) {
        setPendingEvaluators(usersData.users || []);
      }
    } catch (err) {
      console.error('Failed to load admin stats:', err);
      setError(err.message || 'Error loading administrative KPIs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleUpdateStatus = async (userId, newStatus) => {
    try {
      setActionLoading(userId);
      const data = await api.put(`/api/admin/users/${userId}/status`, { status: newStatus });
      if (data.success) {
        // Remove from pending list
        setPendingEvaluators(prev => prev.filter(u => u._id !== userId));
        // Refresh stats
        const statsData = await api.get('/api/admin/stats');
        if (statsData.success) {
          setStats(statsData.stats);
        }
      }
    } catch (err) {
      alert(`Status update failed: ${err.message}`);
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-cyberIndigo border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-xs font-semibold text-slate-400">Loading console assets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Title */}
      <div>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-800 dark:text-white tracking-tight">
          System Overview
        </h1>
        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
          Global Control Console & Compliance Matrix
        </p>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/30 rounded-2xl flex items-center space-x-3 text-rose-600 dark:text-rose-400 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* KPI 1: Active Users */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-2xl p-6 relative overflow-hidden shadow-sm hover:border-cyberIndigo/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Registered Accounts</p>
              <h3 className="text-3xl font-black text-slate-800 dark:text-white mt-2 leading-none font-mono">
                {stats?.totalUsers || 0}
              </h3>
            </div>
            <div className="p-3 bg-cyberIndigo/10 text-cyberIndigo rounded-xl group-hover:scale-105 transition-transform">
              <Users className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] font-semibold text-cyberIndigo">
            <TrendingUp className="w-3.5 h-3.5 mr-1" />
            <span>Platform User Matrix</span>
          </div>
        </div>

        {/* KPI 2: Total Applications */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-2xl p-6 relative overflow-hidden shadow-sm hover:border-cyberCyan/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Submitted Platforms</p>
              <h3 className="text-3xl font-black text-slate-800 dark:text-white mt-2 leading-none font-mono">
                {stats?.totalApps || 0}
              </h3>
            </div>
            <div className="p-3 bg-cyberCyan/10 text-cyberCyan rounded-xl group-hover:scale-105 transition-transform">
              <Layers className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] font-semibold text-cyberCyan">
            <Activity className="w-3.5 h-3.5 mr-1" />
            <span>AI Processing Enqueued</span>
          </div>
        </div>

        {/* KPI 3: Pending Assignment */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-2xl p-6 relative overflow-hidden shadow-sm hover:border-amber-500/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Awaiting Auditor</p>
              <h3 className="text-3xl font-black text-slate-800 dark:text-white mt-2 leading-none font-mono">
                {stats?.pendingApps || 0}
              </h3>
            </div>
            <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl group-hover:scale-105 transition-transform">
              <AlertCircle className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] font-semibold text-amber-500">
            <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mr-1.5 animate-pulse"></span>
            <span>Needs Evaluator Assignment</span>
          </div>
        </div>

        {/* KPI 4: Completed Reviews */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-2xl p-6 relative overflow-hidden shadow-sm hover:border-cyberEmerald/30 transition-all group">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Completed Reports</p>
              <h3 className="text-3xl font-black text-slate-800 dark:text-white mt-2 leading-none font-mono">
                {stats?.completedApps || 0}
              </h3>
            </div>
            <div className="p-3 bg-cyberEmerald/10 text-cyberEmerald rounded-xl group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
          </div>
          <div className="mt-4 flex items-center text-[10px] font-semibold text-cyberEmerald">
            <Check className="w-3.5 h-3.5 mr-1" />
            <span>Graded UX scoreboards</span>
          </div>
        </div>
      </div>

      {/* Main Admin Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col: Pending Evaluators Verification */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-darkBorder mb-6">
              <div>
                <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white">Pending Evaluator Verification</h3>
                <p className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">Approve UX auditors requesting platform credentials</p>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-cyberIndigo/10 text-cyberIndigo font-mono font-extrabold text-xs">
                {pendingEvaluators.length} Requests
              </span>
            </div>

            {pendingEvaluators.length === 0 ? (
              <div className="py-12 text-center">
                <ShieldCheck className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">All Auditor requests are completed</p>
                <p className="text-[10px] text-slate-400 mt-1">New registration reviews will display here</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-darkBorder max-h-[350px] overflow-y-auto pr-2">
                {pendingEvaluators.map((evaluator) => (
                  <div key={evaluator._id} className="py-4 flex items-center justify-between first:pt-0 last:pb-0">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={`https://api.dicebear.com/7.x/initials/svg?seed=${evaluator.name}`}
                        alt={evaluator.name}
                        className="w-9 h-9 rounded-lg object-cover bg-slate-100 dark:bg-darkBg"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100">{evaluator.name}</h4>
                        <p className="text-[10px] text-slate-400 font-semibold mt-0.5">{evaluator.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleUpdateStatus(evaluator._id, 'active')}
                        disabled={actionLoading !== null}
                        className="p-1.5 rounded-lg bg-cyberEmerald/10 text-cyberEmerald hover:bg-cyberEmerald hover:text-white transition-colors"
                        title="Verify Expert"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(evaluator._id, 'rejected')}
                        disabled={actionLoading !== null}
                        className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors"
                        title="Reject Credentials"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Actions Panel */}
          <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6">
            <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white mb-4 pb-4 border-b border-slate-100 dark:border-darkBorder">Administrative Quick Navs</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link 
                to="/admin/users" 
                className="p-4 rounded-2xl border border-slate-100 dark:border-darkBorder hover:border-cyberIndigo/30 bg-slate-50/50 dark:bg-darkBg/20 hover:scale-[1.01] transition-all flex flex-col justify-between"
              >
                <span className="text-[10px] text-slate-400 font-bold uppercase">Users Directory</span>
                <span className="font-display font-extrabold text-xs text-slate-700 dark:text-slate-200 mt-2 flex items-center">
                  <span>Manage Accounts</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 text-cyberIndigo" />
                </span>
              </Link>
              <Link 
                to="/admin/apps" 
                className="p-4 rounded-2xl border border-slate-100 dark:border-darkBorder hover:border-cyberCyan/30 bg-slate-50/50 dark:bg-darkBg/20 hover:scale-[1.01] transition-all flex flex-col justify-between"
              >
                <span className="text-[10px] text-slate-400 font-bold uppercase">Platforms Queue</span>
                <span className="font-display font-extrabold text-xs text-slate-700 dark:text-slate-200 mt-2 flex items-center">
                  <span>Assign Evaluators</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 text-cyberCyan" />
                </span>
              </Link>
              <Link 
                to="/admin/reports" 
                className="p-4 rounded-2xl border border-slate-100 dark:border-darkBorder hover:border-cyberEmerald/30 bg-slate-50/50 dark:bg-darkBg/20 hover:scale-[1.01] transition-all flex flex-col justify-between"
              >
                <span className="text-[10px] text-slate-400 font-bold uppercase">UX Metrics Grid</span>
                <span className="font-display font-extrabold text-xs text-slate-700 dark:text-slate-200 mt-2 flex items-center">
                  <span>View Scorecards</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5 text-cyberEmerald" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right Col: Activity Log Trail Feed */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6 flex flex-col h-full">
          <div className="pb-4 border-b border-slate-100 dark:border-darkBorder mb-6">
            <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white">Active Audit Trails</h3>
            <p className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">Real-time system telemetry and action logging</p>
          </div>

          <div className="flex-1 overflow-y-auto max-h-[480px] space-y-4 pr-1">
            {activities.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400 font-medium">
                No recent activity records enqueued
              </div>
            ) : (
              activities.map((act) => (
                <div key={act._id} className="text-xs flex items-start space-x-3">
                  <div className="p-1.5 bg-slate-100 dark:bg-darkBg rounded-lg text-slate-500 shrink-0 mt-0.5">
                    <Activity className="w-3.5 h-3.5 text-cyberIndigo" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-700 dark:text-slate-200 leading-snug break-words">
                      {act.userId?.name || 'System User'} <span className="font-medium text-slate-500 dark:text-slate-400">{act.action}</span>
                    </p>
                    {act.ipAddress && (
                      <span className="inline-block text-[9px] text-slate-400 font-mono mt-0.5">IP: {act.ipAddress}</span>
                    )}
                    <span className="block text-[8px] text-slate-400 font-semibold mt-1 flex items-center">
                      <Calendar className="w-3 h-3 mr-1 shrink-0" />
                      {new Date(act.createdAt).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
