import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { User as UserIcon, Mail, Lock, ShieldCheck, ShieldAlert, ArrowRight, Eye, EyeOff } from 'lucide-react';

export const Register = () => {
  const { register, error, clearError, isAuthenticated, user } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('owner'); // 'owner' | 'evaluator'
  const [showPassword, setShowPassword] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [loadingLocal, setLoadingLocal] = useState(false);
  const [pendingSuccess, setPendingSuccess] = useState(null);
  const navigate = useNavigate();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      const defaultPaths = {
        admin: '/admin/dashboard',
        owner: '/owner/dashboard',
        evaluator: '/evaluator/dashboard'
      };
      navigate(defaultPaths[user.role] || '/', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  useEffect(() => {
    clearError();
  }, [name, email, password, confirmPassword, role]);

  const validate = () => {
    const errors = {};
    if (!name.trim()) errors.name = 'Full name is required';
    if (!email) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Please provide a valid email address';
    }
    if (!password) {
      errors.password = 'Password is required';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    if (password !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoadingLocal(true);
    try {
      const res = await register(name, email, password, role);
      if (res && res.pending) {
        setPendingSuccess(res.message);
      }
    } catch (err) {
      console.error('Registration failed:', err.message);
    } finally {
      setLoadingLocal(false);
    }
  };

  if (pendingSuccess) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-darkBg flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-200">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-cyberEmerald/10 dark:bg-cyberEmerald/5 blur-3xl -z-10 animate-pulse-glow"></div>
        
        <div className="w-full max-w-md bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl shadow-xl p-8 sm:p-10 text-center">
          <div className="w-16 h-16 bg-cyberEmerald/10 text-cyberEmerald rounded-full flex items-center justify-center mx-auto mb-6 shadow-glowCyan">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="font-display font-extrabold text-2xl text-slate-800 dark:text-white">
            Application Received!
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed font-medium">
            {pendingSuccess}
          </p>
          <div className="mt-8">
            <Link
              to="/login"
              className="inline-flex items-center space-x-2 py-3 px-6 bg-gradient-to-r from-cyberIndigo to-cyberPurple text-white font-display font-bold text-sm tracking-wide rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all"
            >
              <span>Return to Login</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkBg flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-200">
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-cyberIndigo/10 dark:bg-cyberIndigo/5 blur-3xl -z-10 animate-pulse-glow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-cyberPurple/10 dark:bg-cyberPurple/5 blur-3xl -z-10 animate-pulse-glow duration-1000"></div>

      <div className="w-full max-w-md">
        {/* Logo area */}
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center space-x-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyberIndigo to-cyberPurple flex items-center justify-center text-white font-display font-extrabold text-xl shadow-glowIndigo">
              UX
            </div>
            <span className="font-display font-extrabold text-2xl tracking-wider text-slate-800 dark:text-white">
              UXPulse
            </span>
          </Link>
        </div>

        {/* Register container */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl shadow-xl p-8 sm:p-10">
          <h2 className="font-display font-extrabold text-2xl text-slate-800 dark:text-white leading-none">
            Create Account
          </h2>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-2 font-display">
            Join the predictive evaluation platform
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

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Full Name / Organization
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <UserIcon className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`
                    w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-darkBg/50 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2
                    ${formErrors.name 
                      ? 'border-rose-400 focus:ring-rose-500/20 focus:border-rose-500' 
                      : 'border-slate-200 dark:border-darkBorder focus:ring-cyberIndigo/20 focus:border-cyberIndigo text-slate-700 dark:text-white'}
                  `}
                  placeholder="John Doe or Alpha Tech"
                />
              </div>
              {formErrors.name && (
                <p className="mt-1.5 text-xs text-rose-500 font-semibold">{formErrors.name}</p>
              )}
            </div>

            {/* Email */}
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
                    w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-darkBg/50 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2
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

            {/* Account Role Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                I want to join as
              </label>
              <div className="grid grid-2col gap-3" style={{ gridTemplateColumns: '1fr 1fr' }}>
                <button
                  type="button"
                  onClick={() => setRole('owner')}
                  className={`
                    py-3.5 px-3 rounded-xl border text-xs font-bold transition-all relative flex flex-col items-center justify-center space-y-1.5
                    ${role === 'owner' 
                      ? 'border-cyberIndigo bg-cyberIndigo/5 text-cyberIndigo shadow-sm shadow-glowIndigo' 
                      : 'border-slate-200 dark:border-darkBorder bg-slate-50/50 dark:bg-darkBg/50 text-slate-500 hover:text-slate-700 dark:hover:text-white'}
                  `}
                >
                  <span className="font-display">App Owner</span>
                  <span className="text-[9px] text-slate-400 font-medium tracking-wide">Evaluate my app</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => setRole('evaluator')}
                  className={`
                    py-3.5 px-3 rounded-xl border text-xs font-bold transition-all relative flex flex-col items-center justify-center space-y-1.5
                    ${role === 'evaluator' 
                      ? 'border-cyberPurple bg-cyberPurple/5 text-cyberPurple shadow-sm shadow-glowPurple' 
                      : 'border-slate-200 dark:border-darkBorder bg-slate-50/50 dark:bg-darkBg/50 text-slate-500 hover:text-slate-700 dark:hover:text-white'}
                  `}
                >
                  <span className="font-display">UX Evaluator</span>
                  <span className="text-[9px] text-slate-400 font-medium tracking-wide">Audit systems</span>
                </button>
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Password
              </label>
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
                    w-full pl-10 pr-10 py-2.5 bg-slate-50 dark:bg-darkBg/50 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2
                    ${formErrors.password 
                      ? 'border-rose-400 focus:ring-rose-500/20 focus:border-rose-500' 
                      : 'border-slate-200 dark:border-darkBorder focus:ring-cyberIndigo/20 focus:border-cyberIndigo text-slate-700 dark:text-white'}
                  `}
                  placeholder="Min 6 characters"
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

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  id="confirmPassword"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className={`
                    w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-darkBg/50 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2
                    ${formErrors.confirmPassword 
                      ? 'border-rose-400 focus:ring-rose-500/20 focus:border-rose-500' 
                      : 'border-slate-200 dark:border-darkBorder focus:ring-cyberIndigo/20 focus:border-cyberIndigo text-slate-700 dark:text-white'}
                  `}
                  placeholder="••••••••"
                />
              </div>
              {formErrors.confirmPassword && (
                <p className="mt-1.5 text-xs text-rose-500 font-semibold">{formErrors.confirmPassword}</p>
              )}
            </div>

            {/* Register button */}
            <button
              type="submit"
              disabled={loadingLocal}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-cyberIndigo to-cyberPurple hover:opacity-95 text-white font-display font-bold text-sm tracking-wide rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center space-x-2 mt-2"
            >
              {loadingLocal ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Switch to login */}
        <p className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400 font-medium">
          Already have an account?{' '}
          <Link to="/login" className="text-cyberIndigo hover:underline font-bold">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};
