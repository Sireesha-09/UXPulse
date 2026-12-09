import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Lock, Mail, ShieldAlert, ArrowRight, Eye, EyeOff } from 'lucide-react';

export const Login = () => {
  const { login, error, clearError, isAuthenticated, user } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [loadingLocal, setLoadingLocal] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      const defaultPaths = {
        admin: '/admin/dashboard',
        owner: '/owner/dashboard',
        evaluator: '/evaluator/dashboard'
      };
      const redirectPath = location.state?.from?.pathname || defaultPaths[user.role] || '/';
      navigate(redirectPath, { replace: true });
    }
  }, [isAuthenticated, user, navigate, location]);

  useEffect(() => {
    clearError();
  }, [email, password]);

  const validate = () => {
    const errors = {};
    if (!email) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Please provide a valid email address';
    }
    if (!password) {
      errors.password = 'Password is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoadingLocal(true);
    try {
      await login(email, password);
    } catch (err) {
      console.error('Login submission failed:', err.message);
    } finally {
      setLoadingLocal(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkBg flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-200">
      {/* Visual background glows */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-cyberIndigo/10 dark:bg-cyberIndigo/5 blur-3xl -z-10 animate-pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-cyberPurple/10 dark:bg-cyberPurple/5 blur-3xl -z-10 animate-pulse-glow duration-1000"></div>

      <div className="w-full max-w-md">
        {/* Logo Icon brand area */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyberIndigo to-cyberPurple flex items-center justify-center text-white font-display font-extrabold text-xl shadow-glowIndigo group-hover:scale-105 transition-transform">
              UX
            </div>
            <span className="font-display font-extrabold text-2xl tracking-wider text-slate-800 dark:text-white">
              UXPulse
            </span>
          </Link>
          <p className="mt-2.5 text-xs font-semibold text-slate-400 tracking-wider uppercase font-display">
            Evaluate Predictive Analytics Platforms
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl shadow-xl overflow-hidden p-8 sm:p-10 relative">
          <h2 className="font-display font-extrabold text-2xl text-slate-800 dark:text-white">
            Access Portal
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
            Sign in to manage your UX evaluations
          </p>

          {/* Backend Error Display */}
          {error && (
            <div className="mt-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 flex items-start space-x-3.5">
              <ShieldAlert className="w-5 h-5 text-rose-500 dark:text-rose-400 shrink-0 mt-0.5" />
              <p className="text-xs text-rose-600 dark:text-rose-400 font-semibold leading-relaxed">
                {error}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`
                    w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-darkBg/50 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2
                    ${formErrors.email 
                      ? 'border-rose-400 focus:ring-rose-500/20 focus:border-rose-500' 
                      : 'border-slate-200 dark:border-darkBorder focus:ring-cyberIndigo/20 focus:border-cyberIndigo text-slate-700 dark:text-white'}
                  `}
                  placeholder="name@company.com"
                />
              </div>
              {formErrors.email && (
                <p className="mt-1.5 text-xs text-rose-500 font-semibold">{formErrors.email}</p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="password" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs text-cyberIndigo font-semibold hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`
                    w-full pl-10 pr-10 py-3 bg-slate-50 dark:bg-darkBg/50 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2
                    ${formErrors.password 
                      ? 'border-rose-400 focus:ring-rose-500/20 focus:border-rose-500' 
                      : 'border-slate-200 dark:border-darkBorder focus:ring-cyberIndigo/20 focus:border-cyberIndigo text-slate-700 dark:text-white'}
                  `}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {formErrors.password && (
                <p className="mt-1.5 text-xs text-rose-500 font-semibold">{formErrors.password}</p>
              )}
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loadingLocal}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-cyberIndigo to-cyberPurple hover:opacity-95 text-white font-display font-bold text-sm tracking-wide rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              {loadingLocal ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Bottom Navigation */}
        <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400 font-medium">
          New to UXPulse?{' '}
          <Link to="/register" className="text-cyberIndigo hover:underline font-bold">
            Create an Account
          </Link>
        </p>
      </div>
    </div>
  );
};
