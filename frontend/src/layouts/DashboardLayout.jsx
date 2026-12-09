import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useTheme } from '../hooks/useTheme';
import { useNotifications } from '../hooks/useNotifications';
import { 
  LayoutDashboard, 
  Users, 
  Layers, 
  FilePieChart, 
  PlusCircle, 
  ShieldCheck, 
  Bell, 
  Moon, 
  Sun, 
  LogOut, 
  Menu, 
  X, 
  Activity, 
  CheckCircle, 
  User as UserIcon,
  ChevronDown
} from 'lucide-react';

export const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Navigation Links based on User Roles
  const navigationLinks = {
    admin: [
      { name: 'Admin Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
      { name: 'Manage Users', path: '/admin/users', icon: Users },
      { name: 'All Submissions', path: '/admin/apps', icon: Layers },
      { name: 'UX Reports Matrix', path: '/admin/reports', icon: FilePieChart },
    ],
    owner: [
      { name: 'Client Dashboard', path: '/owner/dashboard', icon: LayoutDashboard },
      { name: 'Submit Platform', path: '/owner/submit-app', icon: PlusCircle },
      { name: 'My Applications', path: '/owner/my-apps', icon: Layers },
      { name: 'UX Reports', path: '/owner/reports', icon: FilePieChart },
    ],
    evaluator: [
      { name: 'Evaluator Dashboard', path: '/evaluator/dashboard', icon: LayoutDashboard },
      { name: 'Assigned Audits', path: '/evaluator/assigned-apps', icon: ShieldCheck },
    ]
  };

  const currentLinks = navigationLinks[user?.role] || [];

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  // Close dropdowns on route changes
  useEffect(() => {
    setSidebarOpen(false);
    setNotifDropdownOpen(false);
    setProfileDropdownOpen(false);
  }, [location.pathname]);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'app_submitted':
        return <PlusCircle className="w-4 h-4 text-cyberCyan" />;
      case 'evaluator_assigned':
        return <Activity className="w-4 h-4 text-cyberIndigo" />;
      case 'review_completed':
        return <CheckCircle className="w-4 h-4 text-cyberEmerald" />;
      default:
        return <Bell className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkBg transition-colors duration-200 flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-64 border-r border-slate-200 dark:border-darkBorder bg-white dark:bg-darkCard transition-transform duration-300 lg:translate-x-0 lg:static flex flex-col
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Brand Header Logo */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200 dark:border-darkBorder">
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyberIndigo to-cyberPurple flex items-center justify-center text-white font-display font-extrabold text-lg shadow-glowIndigo">
              UX
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-slate-800 dark:text-white text-md tracking-wider leading-none">
                UXPulse
              </span>
              <span className="text-[10px] text-slate-400 font-semibold tracking-widest leading-none mt-1">
                PLATFORM SUITE
              </span>
            </div>
          </Link>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Role Quick Indicator Card */}
        <div className="p-4 mx-4 my-4 rounded-xl border border-slate-100 dark:border-darkBorder bg-slate-50/50 dark:bg-darkBg/30 flex items-center space-x-3.5">
          <div className="relative">
            <img 
              src={user?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.name}`} 
              alt={user?.name}
              className="w-10 h-10 rounded-xl object-cover border border-cyberIndigo/20"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-cyberEmerald border-2 border-white dark:border-darkCard"></span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
              {user?.name}
            </p>
            <span className={`
              inline-block text-[9px] font-extrabold uppercase tracking-widest px-1.5 py-0.5 rounded-md mt-1
              ${user?.role === 'admin' ? 'bg-cyberPurple/10 text-cyberPurple' : ''}
              ${user?.role === 'owner' ? 'bg-cyberCyan/10 text-cyberCyan' : ''}
              ${user?.role === 'evaluator' ? 'bg-cyberEmerald/10 text-cyberEmerald' : ''}
            `}>
              {user?.role}
            </span>
          </div>
        </div>

        {/* Navigation Sidebar links */}
        <nav className="flex-1 px-4 py-2 space-y-1.5 overflow-y-auto">
          {currentLinks.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => `
                  flex items-center space-x-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all group
                  ${isActive 
                    ? 'bg-gradient-to-r from-cyberIndigo/10 to-cyberPurple/5 text-cyberIndigo border-l-4 border-cyberIndigo shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-darkBg/50 hover:text-slate-900 dark:hover:text-white border-l-4 border-transparent'}
                `}
              >
                <Icon className="w-5 h-5 group-hover:scale-105 transition-transform" />
                <span>{link.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer Logout Option */}
        <div className="p-4 border-t border-slate-200 dark:border-darkBorder">
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-3.5 w-full px-4 py-3 rounded-xl text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 hover:text-rose-600 dark:hover:text-rose-400 transition-all group"
          >
            <LogOut className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Panel Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Navbar */}
        <header className="h-16 border-b border-slate-200 dark:border-darkBorder bg-white/80 dark:bg-darkCard/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-darkBg"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:block">
              <h2 className="text-xs font-semibold text-slate-400 tracking-wider font-display uppercase">
                Welcome back
              </h2>
              <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                {user?.name}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3.5">
            {/* Theme Switcher Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-slate-100 dark:border-darkBorder bg-slate-50 dark:bg-darkBg/50 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm hover:scale-105"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifications Dropdown Container */}
            <div className="relative">
              <button
                onClick={() => {
                  setNotifDropdownOpen(!notifDropdownOpen);
                  setProfileDropdownOpen(false);
                }}
                className="p-2.5 rounded-xl border border-slate-100 dark:border-darkBorder bg-slate-50 dark:bg-darkBg/50 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm relative hover:scale-105"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-cyberRose border-2 border-white dark:border-darkCard animate-pulse"></span>
                )}
              </button>

              {/* Notifications Menu */}
              {notifDropdownOpen && (
                <div className="absolute right-0 mt-3 w-80 rounded-2xl border border-slate-200 dark:border-darkBorder bg-white dark:bg-darkCard shadow-xl overflow-hidden z-50">
                  <div className="p-4 border-b border-slate-200 dark:border-darkBorder flex items-center justify-between">
                    <span className="font-display font-bold text-sm text-slate-800 dark:text-white">
                      Alerts Queue ({unreadCount})
                    </span>
                    {unreadCount > 0 && (
                      <button 
                        onClick={markAllAsRead}
                        className="text-[10px] text-cyberIndigo hover:underline font-semibold"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-darkBorder">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-xs text-slate-400">
                        No notifications found
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div 
                          key={notif._id}
                          onClick={() => !notif.read && markAsRead(notif._id)}
                          className={`p-3.5 flex items-start space-x-3 hover:bg-slate-50 dark:hover:bg-darkBg/30 cursor-pointer transition-colors ${!notif.read ? 'bg-cyberIndigo/5 dark:bg-cyberIndigo/10' : ''}`}
                        >
                          <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-darkBg mt-0.5">
                            {getNotificationIcon(notif.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-xs text-slate-600 dark:text-slate-300 leading-tight ${!notif.read ? 'font-semibold' : ''}`}>
                              {notif.message}
                            </p>
                            <span className="text-[9px] text-slate-400 font-medium block mt-1">
                              {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setProfileDropdownOpen(!profileDropdownOpen);
                  setNotifDropdownOpen(false);
                }}
                className="flex items-center space-x-2 border border-slate-100 dark:border-darkBorder bg-slate-50 dark:bg-darkBg/50 pl-2 pr-3 py-1.5 rounded-xl hover:scale-[1.02] transition-transform shadow-sm"
              >
                <img 
                  src={user?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.name}`} 
                  alt={user?.name}
                  className="w-7 h-7 rounded-lg object-cover"
                />
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 mt-3 w-48 rounded-xl border border-slate-200 dark:border-darkBorder bg-white dark:bg-darkCard shadow-xl overflow-hidden z-50">
                  <div className="p-3 border-b border-slate-100 dark:border-darkBorder">
                    <p className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Signed in as</p>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200 truncate mt-0.5">{user?.email}</p>
                  </div>
                  <div className="p-1">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-2.5 px-3 py-2 text-xs font-medium text-slate-500 dark:text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Content Outlet View Body */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
