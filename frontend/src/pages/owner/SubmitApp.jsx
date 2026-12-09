import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import { 
  PlusCircle, 
  UploadCloud, 
  X, 
  AlertCircle, 
  Sparkles,
  ChevronRight,
  Layers,
  ArrowLeft
} from 'lucide-react';

export const SubmitApp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    appName: '',
    platformType: 'web app',
    category: 'Predictive Dashboard',
    appUrl: '',
    version: '1.0.0',
    description: '',
    priority: 'medium'
  });

  const [screenshots, setScreenshots] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    
    if (screenshots.length + files.length > 5) {
      setError('You can upload a maximum of 5 screenshots for heuristics analysis');
      return;
    }

    const validFiles = [];
    const validPreviews = [];

    files.forEach(file => {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Only image files (JPEG, PNG, WEBP) are approved for upload');
        return;
      }
      // Validate size < 5MB
      if (file.size > 5 * 1024 * 1024) {
        setError('File size limit exceeded! Screenshots must be under 5MB.');
        return;
      }

      validFiles.push(file);
      validPreviews.push(URL.createObjectURL(file));
    });

    setScreenshots(prev => [...prev, ...validFiles]);
    setPreviews(prev => [...prev, ...validPreviews]);
    setError('');
  };

  const handleRemoveScreenshot = (index) => {
    setScreenshots(prev => prev.filter((_, i) => i !== index));
    setPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.appName.trim()) {
      setError('Platform Name is required');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setSuccess('');

      const submitData = new FormData();
      Object.keys(formData).forEach(key => {
        submitData.append(key, formData[key]);
      });

      screenshots.forEach(file => {
        submitData.append('screenshots', file);
      });

      const data = await api.post('/api/apps', submitData);

      if (data.success) {
        setSuccess('🚀 Platform submitted successfully! AI Screen Analyzer is running.');
        setTimeout(() => {
          navigate('/owner/my-apps');
        }, 1500);
      }
    } catch (err) {
      setError(err.message || 'App submission failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <button 
        onClick={() => navigate('/owner/dashboard')}
        className="flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return Console</span>
      </button>

      <div>
        <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-800 dark:text-white tracking-tight">
          Audit Application Entry
        </h1>
        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-1">
          Register new platform parameters & upload visual dashboards for expert audit
        </p>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/30 rounded-2xl flex items-center space-x-3 text-rose-600 dark:text-rose-400 text-xs font-semibold">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="p-4 bg-cyberEmerald/10 border border-cyberEmerald/20 rounded-2xl flex items-center space-x-3 text-cyberEmerald text-xs font-semibold">
          <Sparkles className="w-5 h-5 shrink-0 animate-pulse" />
          <span>{success}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: General Fields */}
        <div className="lg:col-span-2 space-y-6 bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6">
          <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white pb-4 border-b border-slate-100 dark:border-darkBorder">Platform Parameters</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Platform Name *</label>
              <input 
                type="text" 
                name="appName"
                value={formData.appName}
                onChange={handleInputChange}
                required
                placeholder="e.g. Vertex Studio ML"
                className="w-full px-3 py-2 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-xs font-semibold focus:outline-none focus:border-cyberIndigo focus:ring-1 focus:ring-cyberIndigo transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">URL Platform Address</label>
              <input 
                type="url" 
                name="appUrl"
                value={formData.appUrl}
                onChange={handleInputChange}
                placeholder="https://analytics.platform.com"
                className="w-full px-3 py-2 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-xs font-semibold focus:outline-none focus:border-cyberIndigo focus:ring-1 focus:ring-cyberIndigo transition-all"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Category Platform</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-xs font-semibold focus:outline-none focus:border-cyberIndigo"
              >
                <option value="Predictive Dashboard">Predictive Dashboard</option>
                <option value="Machine Learning Studio">Machine Learning Studio</option>
                <option value="Deep Learning Editor">Deep Learning Editor</option>
                <option value="Statistical Insights Analytics">Statistical Insights Analytics</option>
                <option value="Other Intelligent Suite">Other Intelligent Suite</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Application Version</label>
              <input 
                type="text" 
                name="version"
                value={formData.version}
                onChange={handleInputChange}
                placeholder="e.g. 1.0.0"
                className="w-full px-3 py-2 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-xs font-semibold focus:outline-none focus:border-cyberIndigo"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Platform Form Factor</label>
              <select
                name="platformType"
                value={formData.platformType}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-xs font-semibold focus:outline-none focus:border-cyberIndigo"
              >
                <option value="web app">Web Application</option>
                <option value="mobile app">Mobile Application</option>
                <option value="desktop app">Desktop Application</option>
                <option value="dashboard">Management Dashboard</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Evaluation Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-xs font-semibold focus:outline-none focus:border-cyberIndigo"
              >
                <option value="low">Low (Standard Review)</option>
                <option value="medium">Medium (Expedited Review)</option>
                <option value="high">High (Immediate Hot Audit)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Description & ML Opaque Challenges</label>
            <textarea 
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
              placeholder="Describe what users use the system for, and explain any cognitive bottlenecks or black-box explainability issues you'd like audited."
              className="w-full px-3 py-2 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-xs font-semibold focus:outline-none focus:border-cyberIndigo transition-all resize-none"
            />
          </div>
        </div>

        {/* Right Side: Upload and Submission */}
        <div className="space-y-6">
          
          {/* File Upload card */}
          <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6">
            <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white pb-4 border-b border-slate-100 dark:border-darkBorder mb-4">Dashboards Screenshots</h3>
            
            <div className="border-2 border-dashed border-slate-200 dark:border-darkBorder rounded-2xl p-6 text-center hover:border-cyberIndigo/50 transition-colors relative cursor-pointer group">
              <input 
                type="file" 
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <UploadCloud className="w-8 h-8 text-slate-400 group-hover:scale-105 transition-transform mx-auto mb-2" />
              <p className="text-[10px] font-bold text-slate-700 dark:text-slate-300">Drag or click to choose files</p>
              <p className="text-[9px] text-slate-400 mt-1">Up to 5 images (Max 5MB each)</p>
            </div>

            {/* Thumbnail previews */}
            {previews.length > 0 && (
              <div className="mt-6 space-y-3.5">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Queue Selection ({previews.length})</p>
                <div className="grid grid-cols-5 gap-2.5">
                  {previews.map((src, idx) => (
                    <div key={idx} className="relative group rounded-lg overflow-hidden border border-slate-150 aspect-square">
                      <img src={src} alt="Preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => handleRemoveScreenshot(idx)}
                        className="absolute inset-0 bg-rose-600/70 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity duration-150"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Submit Actions */}
          <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-6 bg-gradient-to-r from-cyberIndigo to-cyberPurple text-white font-display font-bold text-xs tracking-wider rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Uploading assets...</span>
                </>
              ) : (
                <>
                  <span>Commit App Submission</span>
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
            <p className="text-[9px] text-slate-400 text-center font-semibold mt-3.5 leading-relaxed">
              Completing enqueues automatic clutter heuristic metrics calculations, and triggers evaluator notification arrays.
            </p>
          </div>

        </div>

      </form>
    </div>
  );
};
