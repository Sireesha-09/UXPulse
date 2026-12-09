import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, ShieldCheck, ArrowLeft } from 'lucide-react';

export const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-darkBg text-slate-800 dark:text-slate-100 transition-colors duration-200">
      <header className="h-20 max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between border-b border-slate-200/50 dark:border-darkBorder">
        <Link to="/" className="flex items-center space-x-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyberIndigo to-cyberPurple flex items-center justify-center text-white font-display font-extrabold text-lg shadow-glowIndigo">
            UX
          </div>
          <span className="font-display font-extrabold text-xl tracking-wider text-slate-800 dark:text-white">
            UXPulse
          </span>
        </Link>
        <div className="flex items-center space-x-4">
          <Link to="/" className="text-sm font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center space-x-1.5">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 sm:px-8 py-12 flex flex-col md:flex-row gap-12">
        {/* Info panel */}
        <div className="md:w-1/2 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyberIndigo font-display block mb-3">GET IN TOUCH</span>
            <h1 className="font-display font-black text-3xl sm:text-5xl text-slate-800 dark:text-white tracking-tight">
              Connect With Our UX Laboratories
            </h1>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-semibold">
              Need assistance with platform submissions, UX evaluations, AI-powered reports, or technical support? Our team is here to help. Send us your questions, suggestions, or feedback, and we'll respond as soon as possible.
            </p>
          </div>

          <div className="mt-8 space-y-6">
            <div className="flex items-start space-x-4">
              <div className="p-3.5 rounded-xl bg-cyberIndigo/10 text-cyberIndigo">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Email Enquiries</h5>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mt-1">support@uxpulse.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="p-3.5 rounded-xl bg-cyberCyan/10 text-cyberCyan">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Direct Helpline</h5>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mt-1">+91 XXXXX XXXXX</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="p-3.5 rounded-xl bg-cyberPurple/10 text-cyberPurple">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">UXPulse Lab</h5>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mt-1">Hyderabad, Telangana, India</p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="md:w-1/2 bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-8 shadow-sm">
          {submitted ? (
            <div className="text-center py-8">
              <div className="w-14 h-14 bg-cyberEmerald/10 text-cyberEmerald rounded-full flex items-center justify-center mx-auto mb-5 shadow-glowCyan">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-slate-800 dark:text-white leading-none">
                Message Received!
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 leading-relaxed font-semibold">
                Thank you for contacting UXPulse. A developer support specialist has queued your enquiry and will reply shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h3 className="font-display font-bold text-lg text-slate-800 dark:text-white leading-none">
                Submit Support Enquiry
              </h3>
              <p className="text-xs text-slate-400 font-semibold tracking-wider font-display uppercase">
                We're here to help
              </p>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Sireesha Gorantla"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-darkBg/50 border border-slate-200 dark:border-darkBorder rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyberIndigo/20 focus:border-cyberIndigo text-slate-700 dark:text-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="sireesha@iare.ac.in"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-darkBg/50 border border-slate-200 dark:border-darkBorder rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyberIndigo/20 focus:border-cyberIndigo text-slate-700 dark:text-white transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Enquiry Message
                </label>
                <textarea
                  required
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How can we assist you?"
                  className="w-full px-4 py-2.5 bg-slate-50 dark:bg-darkBg/50 border border-slate-200 dark:border-darkBorder rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyberIndigo/20 focus:border-cyberIndigo text-slate-700 dark:text-white transition-all"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-gradient-to-r from-cyberIndigo to-cyberPurple text-white font-display font-bold text-sm tracking-wide rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center space-x-2"
              >
                <span>Dispatch Message</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
