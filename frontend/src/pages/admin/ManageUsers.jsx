import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { 
  Users, 
  Trash2, 
  Search, 
  Filter, 
  Shield, 
  CheckCircle2, 
  XCircle, 
  Mail,
  UserCheck
} from 'lucide-react';

export const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [actionLoading, setActionLoading] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      let query = '';
      const params = [];
      if (search) params.push(`search=${encodeURIComponent(search)}`);
      if (roleFilter) params.push(`role=${roleFilter}`);
      if (statusFilter) params.push(`status=${statusFilter}`);
      if (params.length) query = `?${params.join('&')}`;

      const data = await api.get(`/api/admin/users${query}`);
      if (data.success) {
        setUsers(data.users || []);
      }
    } catch (err) {
      alert(`Failed to fetch users: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [roleFilter, statusFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchUsers();
  };

  const handleToggleStatus = async (userId, currentStatus) => {
    const nextStatus = currentStatus === 'active' ? 'rejected' : 'active';
    try {
      setActionLoading(userId);
      const data = await api.put(`/api/admin/users/${userId}/status`, { status: nextStatus });
      if (data.success) {
        setUsers(prev => prev.map(u => u._id === userId ? { ...u, status: nextStatus } : u));
      }
    } catch (err) {
      alert(`Failed to update status: ${err.message}`);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you absolutely sure you want to delete this user? All historical records and platform uploads belonging to them will be lost.')) return;
    try {
      setActionLoading(userId);
      const data = await api.delete(`/api/admin/users/${userId}`);
      if (data.success) {
        setUsers(prev => prev.filter(u => u._id !== userId));
      }
    } catch (err) {
      alert(`Deletion failed: ${err.message}`);
    } finally {
      setActionLoading(null);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-800 dark:text-white tracking-tight">
          Accounts Directory
        </h1>
        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
          Moderate System User Access & Active Roles
        </p>
      </div>

      {/* Directory Filters bar */}
      <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <form onSubmit={handleSearchSubmit} className="relative flex-1 max-w-md">
          <input 
            type="text" 
            placeholder="Search accounts by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-xs font-semibold focus:outline-none focus:border-cyberIndigo focus:ring-1 focus:ring-cyberIndigo transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
        </form>

        <div className="flex items-center space-x-3.5 self-end md:self-auto">
          <div className="flex items-center space-x-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-1.5 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-[10px] font-bold uppercase tracking-wide focus:outline-none focus:border-cyberIndigo"
            >
              <option value="">ALL ROLES</option>
              <option value="admin">ADMINS</option>
              <option value="owner">APP OWNERS</option>
              <option value="evaluator">EVALUATORS</option>
            </select>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-[10px] font-bold uppercase tracking-wide focus:outline-none focus:border-cyberIndigo"
          >
            <option value="">ALL STATUSES</option>
            <option value="pending">PENDING</option>
            <option value="active">ACTIVE</option>
            <option value="rejected">REJECTED</option>
          </select>
        </div>
      </div>

      {/* Directory Table Grid */}
      <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="py-20 text-center flex flex-col items-center">
            <div className="w-10 h-10 border-4 border-cyberIndigo border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-3 text-xs font-semibold text-slate-400">Filtering database directories...</p>
          </div>
        ) : users.length === 0 ? (
          <div className="py-20 text-center">
            <Users className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
            <p className="text-xs font-bold text-slate-500 dark:text-slate-400">No accounts matched your filters</p>
            <p className="text-[10px] text-slate-400 mt-1">Try tweaking your search parameters or query terms</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 dark:border-darkBorder text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                  <th className="px-6 py-4">Account Profile</th>
                  <th className="px-6 py-4">Role System</th>
                  <th className="px-6 py-4">Security Verification</th>
                  <th className="px-6 py-4">Operations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-darkBorder text-xs text-slate-600 dark:text-slate-300 font-semibold">
                {users.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50/50 dark:hover:bg-darkBg/10 transition-colors">
                    {/* User Card info */}
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3.5">
                        <img 
                          src={`https://api.dicebear.com/7.x/initials/svg?seed=${item.name}`}
                          alt={item.name}
                          className="w-10 h-10 rounded-xl object-cover"
                        />
                        <div>
                          <p className="font-bold text-slate-800 dark:text-white leading-none">{item.name}</p>
                          <span className="text-[10px] text-slate-400 flex items-center mt-1.5 font-mono">
                            <Mail className="w-3 h-3 mr-1" />
                            {item.email}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Role badge */}
                    <td className="px-6 py-4">
                      <span className={`
                        inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-wider
                        ${item.role === 'admin' ? 'bg-cyberPurple/10 text-cyberPurple' : ''}
                        ${item.role === 'owner' ? 'bg-cyberCyan/10 text-cyberCyan' : ''}
                        ${item.role === 'evaluator' ? 'bg-cyberEmerald/10 text-cyberEmerald' : ''}
                      `}>
                        <Shield className="w-3 h-3" />
                        <span>{item.role}</span>
                      </span>
                    </td>

                    {/* Security credentials status */}
                    <td className="px-6 py-4">
                      <span className={`
                        inline-flex items-center space-x-1.5 px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-wider
                        ${item.status === 'active' ? 'bg-cyberEmerald/10 text-cyberEmerald' : ''}
                        ${item.status === 'pending' ? 'bg-amber-500/10 text-amber-500' : ''}
                        ${item.status === 'rejected' ? 'bg-rose-500/10 text-rose-500' : ''}
                      `}>
                        {item.status === 'active' && <CheckCircle2 className="w-3 h-3" />}
                        {item.status === 'pending' && <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse mr-1"></span>}
                        {item.status === 'rejected' && <XCircle className="w-3 h-3" />}
                        <span>{item.status}</span>
                      </span>
                    </td>

                    {/* Action buttons */}
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2.5">
                        {item.role === 'evaluator' && (
                          <button
                            onClick={() => handleToggleStatus(item._id, item.status)}
                            disabled={actionLoading === item._id}
                            className={`p-1.5 rounded-xl transition-all border flex items-center space-x-1.5 hover:scale-[1.02] active:scale-[0.98]
                              ${item.status === 'active'
                                ? 'bg-rose-500/10 text-rose-500 border-rose-200/50 hover:bg-rose-500 hover:text-white' 
                                : 'bg-cyberEmerald/10 text-cyberEmerald border-cyberEmerald/20 hover:bg-cyberEmerald hover:text-white'
                              }
                            `}
                          >
                            <UserCheck className="w-4 h-4 shrink-0" />
                            <span className="text-[9px] font-bold uppercase tracking-wider hidden sm:inline">
                              {item.status === 'active'
                                ? 'Revoke Approval'
                                : 'Approve Auditor'}
                            </span>
                          </button>
                        )}
                        
                        <button
                          onClick={() => handleDeleteUser(item._id)}
                          disabled={actionLoading === item._id || item.role === 'admin'}
                          className="p-1.5 rounded-xl border border-slate-100 hover:border-rose-500/30 text-slate-400 hover:text-rose-500 bg-slate-50 dark:bg-darkBg dark:border-darkBorder hover:bg-rose-500/10 transition-all hover:scale-[1.02]"
                          title="Delete Account"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
