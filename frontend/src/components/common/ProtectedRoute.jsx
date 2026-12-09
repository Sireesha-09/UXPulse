import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-darkBg flex items-center justify-center">
        <div className="relative flex flex-col items-center">
          {/* Animated Glow Rings */}
          <div className="w-16 h-16 border-4 border-cyberIndigo border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 border-4 border-cyberCyan border-b-transparent rounded-full animate-spin duration-1000"></div>
          <p className="mt-4 font-display font-medium text-slate-500 dark:text-slate-400 text-sm tracking-wide">
            Verifying secure session...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Save location to redirect back after login
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Role not authorized, redirect to their respective dashboard
    const defaultPaths = {
      admin: '/admin/dashboard',
      owner: '/owner/dashboard',
      evaluator: '/evaluator/dashboard'
    };
    return <Navigate to={defaultPaths[user.role] || '/login'} replace />;
  }

  return children;
};
