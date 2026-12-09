import React, { useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Lock, ShieldAlert, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';

export const ResetPassword = () => {
  const { resetPassword, error, clearError } = useAuth();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [success, setSuccess] = useState(false);
  const [loadingLocal, setLoadingLocal] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const errors = {};
    if (!newPassword) {
      errors.newPassword = 'Password is required';
    } else if (newPassword.length < 6) {
      errors.newPassword = 'Password must be at least 6 characters';
    }
    if (newPassword !== confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      setFormErrors({ general: 'Reset token is missing from URL query' });
      return;
    }

    if (!validate()) return;
    
    setLoadingLocal(true);
    try {
      await resetPassword(token, newPassword);
      setSuccess(true);
      setTimeout(() => {
        navigate('/login');
      }, 3500);
    } catch (err) {
      console.error('Reset password submission failed:', err.message);
    } finally {
      setLoadingLocal(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-darkBg flex items-center justify-center p-4 transition-colors duration-200">
        <div className="w-full max-w-md bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl shadow-xl p-8 sm:p-10 text-center">
          <div className="w-16 h-16 bg-cyberEmerald/10 text-cyberEmerald rounded-full flex items-center justify-center mx-auto mb-6 shadow-glowCyan animate-pulse-glow">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="font-display font-extrabold text-2xl text-slate-800 dark:text-white leading-none">
            Success!
          </h2>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-2 font-display">
            Password has been reset
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed font-semibold">
            We have securely updated your credentials. You will be automatically redirected to the login portal in a few seconds...
          </p>
          <div className="mt-8">
            <Link
              to="/login"
              className="inline-flex items-center space-x-2 py-3 px-6 bg-gradient-to-r from-cyberIndigo to-cyberPurple text-white font-display font-bold text-sm tracking-wide rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all"
            >
              <span>Go to Sign In</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkBg flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-200">
      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-cyberIndigo/10 dark:bg-cyberIndigo/5 blur-3xl -z-10 animate-pulse-glow"></div>
      
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center space-x-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyberIndigo to-cyberPurple flex items-center justify-center text-white font-display font-extrabold text-xl shadow-glowIndigo">
              UX
            </div>
            <span className="font-display font-extrabold text-2xl tracking-wider text-slate-800 dark:text-white">
              UXPulse
            </span>
          </Link>
        </div>

        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl shadow-xl p-8 sm:p-10">
          <h2 className="font-display font-extrabold text-2xl text-slate-800 dark:text-white leading-none">
            Update Credentials
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
            Enter a secure new password below
          </p>

          {/* Token warning */}
          {!token && (
            <div className="mt-6 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 flex items-start space-x-3.5">
              <ShieldAlert className="w-5 h-5 text-amber-500 dark:text-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold leading-relaxed">
                WARNING: The reset token is missing from the URL. Please trigger a new recovery link from the Forgot Password page.
              </p>
            </div>
          )}

          {/* Backend Error */}
          {error && (
            <div className="mt-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 flex items-start space-x-3.5">
              <ShieldAlert className="w-5 h-5 text-rose-500 dark:text-rose-400 shrink-0 mt-0.5" />
              <p className="text-xs text-rose-600 dark:text-rose-400 font-semibold leading-relaxed">
                {error}
              </p>
            </div>
          )}

          {formErrors.general && (
            <div className="mt-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 flex items-start space-x-3.5">
              <ShieldAlert className="w-5 h-5 text-rose-500 dark:text-rose-400 shrink-0 mt-0.5" />
              <p className="text-xs text-rose-600 dark:text-rose-400 font-semibold leading-relaxed">
                {formErrors.general}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="newPassword" className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                New Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  type="password"
                  id="newPassword"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    clearError();
                  }}
                  className={`
                    w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-darkBg/50 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2
                    ${formErrors.newPassword 
                      ? 'border-rose-400 focus:ring-rose-500/20 focus:border-rose-500' 
                      : 'border-slate-200 dark:border-darkBorder focus:ring-cyberIndigo/20 focus:border-cyberIndigo text-slate-700 dark:text-white'}
                  `}
                  placeholder="Min 6 characters"
                  disabled={!token}
                />
              </div>
              {formErrors.newPassword && (
                <p className="mt-1.5 text-xs text-rose-500 font-semibold">{formErrors.newPassword}</p>
              )}
            </div>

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
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    clearError();
                  }}
                  className={`
                    w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-darkBg/50 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2
                    ${formErrors.confirmPassword 
                      ? 'border-rose-400 focus:ring-rose-500/20 focus:border-rose-500' 
                      : 'border-slate-200 dark:border-darkBorder focus:ring-cyberIndigo/20 focus:border-cyberIndigo text-slate-700 dark:text-white'}
                  `}
                  placeholder="••••••••"
                  disabled={!token}
                />
              </div>
              {formErrors.confirmPassword && (
                <p className="mt-1.5 text-xs text-rose-500 font-semibold">{formErrors.confirmPassword}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loadingLocal || !token}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-cyberIndigo to-cyberPurple hover:opacity-95 text-white font-display font-bold text-sm tracking-wide rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              {loadingLocal ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Commit Password</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <Link
              to="/login"
              className="flex items-center justify-center space-x-2 text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white hover:underline transition-all mt-4"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
};
