import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Mail, ShieldAlert, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';

export const ForgotPassword = () => {
  const { forgotPassword, error, clearError } = useAuth();
  const [email, setEmail] = useState('');
  const [emailSent, setEmailSent] = useState(false);
  const [loadingLocal, setLoadingLocal] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setEmailError('Please enter your email address');
      return;
    }
    
    setEmailError('');
    setLoadingLocal(true);
    try {
      await forgotPassword(email);
      setEmailSent(true);
    } catch (err) {
      console.error('Forgot password submission failed:', err.message);
    } finally {
      setLoadingLocal(false);
    }
  };

  if (emailSent) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-darkBg flex items-center justify-center p-4 transition-colors duration-200">
        <div className="w-full max-w-md bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl shadow-xl p-8 sm:p-10 text-center">
          <div className="w-16 h-16 bg-cyberCyan/10 text-cyberCyan rounded-full flex items-center justify-center mx-auto mb-6 shadow-glowCyan animate-pulse-glow">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="font-display font-extrabold text-2xl text-slate-800 dark:text-white leading-none">
            Instructions Sent!
          </h2>
          <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-2 font-display">
            Check local terminal console
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 leading-relaxed font-semibold">
            We have dispatched a mock password reset link. For secure local testing, the recovery email details have been outputted directly into your **Node Backend server console**.
          </p>
          <div className="mt-8">
            <Link
              to="/login"
              className="inline-flex items-center space-x-2 py-3 px-6 bg-gradient-to-r from-cyberIndigo to-cyberPurple text-white font-display font-bold text-sm tracking-wide rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Sign In</span>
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
            Reset Password
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
            Enter email to recover your credentials
          </p>

          {/* Backend Error */}
          {error && (
            <div className="mt-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 flex items-start space-x-3.5">
              <ShieldAlert className="w-5 h-5 text-rose-500 dark:text-rose-400 shrink-0 mt-0.5" />
              <p className="text-xs text-rose-600 dark:text-rose-400 font-semibold leading-relaxed">
                {error}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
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
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError();
                  }}
                  className={`
                    w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-darkBg/50 border rounded-xl text-sm transition-all focus:outline-none focus:ring-2
                    ${emailError 
                      ? 'border-rose-400 focus:ring-rose-500/20 focus:border-rose-500' 
                      : 'border-slate-200 dark:border-darkBorder focus:ring-cyberIndigo/20 focus:border-cyberIndigo text-slate-700 dark:text-white'}
                  `}
                  placeholder="name@company.com"
                />
              </div>
              {emailError && (
                <p className="mt-1.5 text-xs text-rose-500 font-semibold">{emailError}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loadingLocal}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-cyberIndigo to-cyberPurple hover:opacity-95 text-white font-display font-bold text-sm tracking-wide rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              {loadingLocal ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Send Reset Link</span>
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
