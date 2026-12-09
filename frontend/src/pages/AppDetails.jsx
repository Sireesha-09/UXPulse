import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { 
  ArrowLeft, 
  Layers, 
  ExternalLink, 
  Cpu, 
  AlertCircle, 
  Check, 
  Sparkles,
  FileCheck,
  Download,
  AlertTriangle,
  Lightbulb,
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  UserCheck,
  Award,
  RefreshCw
} from 'lucide-react';
import { jsPDF } from 'jspdf';
import { AiAssistantModal } from '../components/ai/AiAssistantModal';

export const AppDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [app, setApp] = useState(null);
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Slide index for screenshots
  const [activeSlide, setActiveSlide] = useState(0);

  // Admin Assignment state
  const [evaluators, setEvaluators] = useState([]);
  const [selectedEvaluator, setSelectedEvaluator] = useState('');
  const [assignLoading, setAssignLoading] = useState(false);

  // Heuristic Review Form Wizard state
  const [scores, setScores] = useState({
    usability: 5,
    learnability: 5,
    accessibility: 5,
    navigation: 5,
    consistency: 5,
    responsiveness: 5,
    taskSpeed: 5,
    satisfaction: 5
  });
  const [strengthsText, setStrengthsText] = useState('');
  const [weaknessesText, setWeaknessesText] = useState('');
  const [recommendationsText, setRecommendationsText] = useState('');
  const [saveLoading, setSaveLoading] = useState(false);

  // Iterative history tracking
  const [history, setHistory] = useState([]);
  const [activeHistoryIndex, setActiveHistoryIndex] = useState(-1);

  // AI integration state
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [aiDraftLoading, setAiDraftLoading] = useState(false);
  const [reanalyzeLoading, setReanalyzeLoading] = useState(false);
  const [execSummaryLoading, setExecSummaryLoading] = useState(false);

  const handleGenerateAiDraft = async () => {
    try {
      setAiDraftLoading(true);
      const data = await api.post('/api/ai/generate-evaluation-draft', { appId: id });
      if (data.success && data.draft) {
        const d = data.draft;
        setScores({
          usability: d.usabilityScore ?? 6,
          learnability: d.learnabilityScore ?? d.usabilityScore ?? 6,
          accessibility: d.accessibilityScore ?? 6,
          navigation: d.navigationScore ?? 6,
          consistency: d.consistencyScore ?? d.visualDesignScore ?? 6,
          responsiveness: d.responsivenessScore ?? d.usabilityScore ?? 6,
          taskSpeed: d.taskSpeedScore ?? d.navigationScore ?? 6,
          satisfaction: d.userSatisfactionScore ?? 6
        });
        if (d.strengths && Array.isArray(d.strengths)) {
          setStrengthsText(d.strengths.join('\n'));
        }
        if (d.weaknesses && Array.isArray(d.weaknesses)) {
          setWeaknessesText(d.weaknesses.join('\n'));
        }
        if (d.recommendations && Array.isArray(d.recommendations)) {
          setRecommendationsText(d.recommendations.map(r => r.text || r).join('\n'));
        }
      }
    } catch (err) {
      alert(`Failed to generate AI draft: ${err.message}`);
    } finally {
      setAiDraftLoading(false);
    }
  };

  const handleReanalyzeVisuals = async () => {
    try {
      setReanalyzeLoading(true);
      const data = await api.post(`/api/ai/re-analyze/${id}`);
      if (data.success && data.aiAnalysis) {
        setApp(prev => ({ ...prev, aiAnalysis: data.aiAnalysis }));
        alert('Visual screenshot telemetry updated successfully!');
      }
    } catch (err) {
      alert(`Re-analysis failed: ${err.message}`);
    } finally {
      setReanalyzeLoading(false);
    }
  };

  const handleGenerateExecutiveSummary = async () => {
    try {
      setExecSummaryLoading(true);
      const data = await api.post('/api/ai/executive-summary', { appId: id });
      if (data.success && data.aiAnalysis) {
        setApp(prev => ({ ...prev, aiAnalysis: data.aiAnalysis }));
      }
    } catch (err) {
      alert(`Executive summary error: ${err.message}`);
    } finally {
      setExecSummaryLoading(false);
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const appData = await api.get(`/api/apps/${id}`);
      if (appData.success && appData.app) {
        setApp(appData.app);
        
        // Fetch all evaluations for this app
        const evsListData = await api.get(`/api/evaluations?appId=${appData.app._id}`);
        if (evsListData.success && evsListData.evaluations) {
          const completedEvs = evsListData.evaluations.filter(ev => ev.status === 'completed');
          // Sort chronologically (oldest first)
          completedEvs.sort((a, b) => new Date(a.reviewCompletedAt || a.createdAt) - new Date(b.reviewCompletedAt || b.createdAt));
          setHistory(completedEvs);
          
          if (appData.app.status === 'completed' && completedEvs.length > 0) {
            // Select the latest completed evaluation by default
            const latestIndex = completedEvs.length - 1;
            const latest = completedEvs[latestIndex];
            setEvaluation(latest);
            setScores(latest);
            setStrengthsText(latest.strengths?.join('\n') || '');
            setWeaknessesText(latest.weaknesses?.join('\n') || '');
            setRecommendationsText(latest.recommendations?.map(r => typeof r === 'object' ? r.text : r).join('\n') || '');
            setActiveHistoryIndex(latestIndex);
          }
          
          // If evaluator has already saved a draft
          if ((user?.role === 'evaluator' || user?.role === 'admin') && appData.app.status === 'reviewing') {
            const draft = evsListData.evaluations.find(ev => ev.status === 'draft');
            if (draft) {
              setEvaluation(draft);
              setScores(draft);
              setStrengthsText(draft.strengths?.join('\n') || '');
              setWeaknessesText(draft.weaknesses?.join('\n') || '');
              setRecommendationsText(draft.recommendations?.map(r => typeof r === 'object' ? r.text : r).join('\n') || '');
              setActiveHistoryIndex(-1);
            }
          }
        }
      }

      // If Admin is viewing a pending app, list approved evaluators
      if (user?.role === 'admin' && appData.app?.status === 'pending') {
        const evsData = await api.get('/api/admin/users?role=evaluator&status=active');
        if (evsData.success) {
          setEvaluators(evsData.users || []);
        }
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Error loading platform audit folder');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const selectHistoryEvaluation = (index) => {
    setActiveHistoryIndex(index);
    const selected = history[index];
    setEvaluation(selected);
    setScores(selected);
    setStrengthsText(selected.strengths?.join('\n') || '');
    setWeaknessesText(selected.weaknesses?.join('\n') || '');
    setRecommendationsText(selected.recommendations?.map(r => typeof r === 'object' ? r.text : r).join('\n') || '');
  };

  const handleUpdateRecommendationStatus = async (recIndex, newStatus) => {
    try {
      const response = await api.put(`/api/evaluations/${evaluation._id}/recommendations/${recIndex}/status`, {
        status: newStatus
      });
      if (response.success) {
        // Update local state dynamically
        setEvaluation(prev => {
          const updatedRecs = [...prev.recommendations];
          updatedRecs[recIndex] = { ...updatedRecs[recIndex], status: newStatus };
          return { ...prev, recommendations: updatedRecs };
        });
        
        // Also update the index in history array
        setHistory(prev => {
          return prev.map(ev => {
            if (ev._id === evaluation._id) {
              const updatedRecs = [...ev.recommendations];
              updatedRecs[recIndex] = { ...updatedRecs[recIndex], status: newStatus };
              return { ...ev, recommendations: updatedRecs };
            }
            return ev;
          });
        });
      }
    } catch (err) {
      alert(`Failed to update recommendation status: ${err.message}`);
    }
  };

  const handleRequestReevaluation = async () => {
    if (!window.confirm('Are you sure you want to request a re-evaluation for this platform? This will send a request to administrators to assign an expert auditor.')) {
      return;
    }
    try {
      const data = await api.post(`/api/apps/${app._id}/re-evaluate`);
      if (data.success) {
        alert('Re-evaluation request submitted successfully!');
        setApp(prev => ({ ...prev, status: 'pending', assignedEvaluator: null }));
        fetchData();
      }
    } catch (err) {
      alert(`Request failed: ${err.message}`);
    }
  };

  const handleScoreChange = (metric, val) => {
    setScores(prev => ({ ...prev, [metric]: parseInt(val) }));
  };

  const handleAssign = async (e) => {
    e.preventDefault();
    if (!selectedEvaluator) return;
    try {
      setAssignLoading(true);
      const data = await api.put('/api/admin/assign-evaluator', {
        appId: app._id,
        evaluatorId: selectedEvaluator
      });
      if (data.success) {
        setApp(prev => ({ ...prev, status: 'assigned', evaluatorId: { _id: selectedEvaluator, name: evaluators.find(ev => ev._id === selectedEvaluator)?.name } }));
      }
    } catch (err) {
      alert(`Assignment failed: ${err.message}`);
    } finally {
      setAssignLoading(false);
    }
  };

  const handleSubmitEvaluation = async (submitStatus) => {
    try {
      setSaveLoading(true);
      const payload = {
        appId: app._id,
        ...scores,
        strengths: strengthsText.split('\n').filter(s => s.trim() !== ''),
        weaknesses: weaknessesText.split('\n').filter(s => s.trim() !== ''),
        recommendations: recommendationsText.split('\n').filter(s => s.trim() !== ''),
        status: submitStatus
      };

      const data = await api.post('/api/evaluations', payload);
      if (data.success) {
        alert(submitStatus === 'completed' ? 'Evaluation finalized successfully!' : 'Evaluation draft saved successfully!');
        if (submitStatus === 'completed') {
          setApp(prev => ({ ...prev, status: 'completed' }));
        }
        fetchData();
      }
    } catch (err) {
      alert(`Submission failed: ${err.message}`);
    } finally {
      setSaveLoading(false);
    }
  };

  // SVG Radar Points calculation
  const calculateRadarPoints = (isResponsive = false) => {
    const center = 50;
    const maxRadius = 40;
    const metricsOrder = [
      'usability',
      'learnability',
      'accessibility',
      'navigation',
      'consistency',
      'responsiveness',
      'taskSpeed',
      'satisfaction'
    ];

    const angleStep = (2 * Math.PI) / 8;
    const points = metricsOrder.map((metric, index) => {
      const score = scores[metric] || 5;
      const radius = (score / 10) * maxRadius;
      const angle = index * angleStep - Math.PI / 2; // Shift by 90deg to start on top
      const x = center + radius * Math.cos(angle);
      const y = center + radius * Math.sin(angle);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });

    return points.join(' ');
  };

  const generatePDFReport = () => {
    if (!app || !evaluation) return;

    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const primaryColor = '#4f46e5'; // Indigo
    const secondaryColor = '#06b6d4'; // Cyan
    const darkBg = '#090d16'; // Dark slate
    const textGray = '#475569'; // Slate-600

    // Page 1: Premium Title Page
    doc.setFillColor(9, 13, 22);
    doc.rect(0, 0, 210, 297, 'F');

    // Branding SVG Logo mimic
    doc.setFillColor(primaryColor);
    doc.rect(20, 40, 15, 15, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('UX', 24, 50);

    doc.setFontSize(14);
    doc.text('UXPulse Platform Suite', 40, 49);

    // Title
    doc.setFontSize(28);
    doc.text('UX EVALUATION REPORT', 20, 110);
    
    doc.setFontSize(18);
    doc.text(app.appName.toUpperCase(), 20, 125);

    // Metadata grid
    doc.setFontSize(10);
    doc.setTextColor(150, 150, 150);
    doc.text(`Category:        ${app.category}`, 20, 160);
    doc.text(`Platform Form:   ${app.platformType}`, 20, 166);
    doc.text(`Version:         ${app.version}`, 20, 172);
    doc.text(`Audited Date:    ${new Date(evaluation.updatedAt || evaluation.createdAt).toLocaleDateString()}`, 20, 178);
    doc.text(`Lead Auditor:    ${evaluation.evaluatorId?.name || 'UX Expert'}`, 20, 184);

    // Final compliance badge
    doc.setFillColor(6, 182, 212);
    doc.rect(20, 210, 80, 25, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.text('OVERALL UX GRADE', 25, 218);
    doc.setFontSize(20);
    doc.text(`${evaluation.finalScore?.toFixed(2)} / 10`, 25, 230);

    // Page footer brand
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 100);
    doc.text('UXPulse Predictive Audits © 2026. All rights reserved.', 20, 280);

    // Page 2: Heuristic scoreboards details
    doc.addPage();
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.text('HEURISTIC METRICS BREAKDOWN', 20, 25);

    doc.setDrawColor(230, 230, 230);
    doc.line(20, 28, 190, 28);

    const metricsList = [
      { key: 'usability', name: 'Core Usability Standards' },
      { key: 'learnability', name: 'Operational Learnability' },
      { key: 'accessibility', name: 'Visual Accessibility Standards' },
      { key: 'navigation', name: 'Information Architecture Navigation' },
      { key: 'consistency', name: 'Layout Consistency Checks' },
      { key: 'responsiveness', name: 'Operational Responsiveness Speed' },
      { key: 'taskSpeed', name: 'Cognitive Attributions Speed' },
      { key: 'satisfaction', name: 'Overall User Satisfaction Index' }
    ];

    let currentY = 40;
    metricsList.forEach((m) => {
      const score = evaluation[m.key] || 5;
      
      doc.setFontSize(10);
      doc.setFont('Helvetica', 'bold');
      doc.text(m.name, 20, currentY);

      // Score text
      doc.setFont('Helvetica', 'normal');
      doc.text(`${score} / 10`, 170, currentY);

      // Progress bar track
      doc.setFillColor(240, 240, 240);
      doc.rect(20, currentY + 2, 160, 3, 'F');
      
      // Progress bar fill
      doc.setFillColor(primaryColor);
      doc.rect(20, currentY + 2, (score / 10) * 160, 3, 'F');

      currentY += 20;
    });

    // Page 3: Qualitative Summaries
    doc.addPage();
    doc.setFontSize(16);
    doc.setFont('Helvetica', 'bold');
    doc.text('QUALITATIVE UX AUDIT FEEDBACK', 20, 25);
    
    doc.setDrawColor(230, 230, 230);
    doc.line(20, 28, 190, 28);

    doc.setFontSize(11);
    
    // Strengths
    doc.setTextColor(16, 185, 129); // Emerald green
    doc.text('SYSTEM CORE STRENGTHS', 20, 40);
    doc.setTextColor(60, 60, 60);
    doc.setFont('Helvetica', 'normal');
    let strengthY = 48;
    evaluation.strengths?.forEach((item) => {
      doc.text(`• ${item}`, 20, strengthY);
      strengthY += 8;
    });

    // Weaknesses
    doc.setFont('Helvetica', 'bold');
    doc.setTextColor(239, 68, 68); // Red
    doc.text('COGNITIVE COGNITIVE BOTTLENECKS & WEAKNESSES', 20, strengthY + 10);
    doc.setTextColor(60, 60, 60);
    doc.setFont('Helvetica', 'normal');
    let weaknessY = strengthY + 18;
    evaluation.weaknesses?.forEach((item) => {
      doc.text(`• ${item}`, 20, weaknessY);
      weaknessY += 8;
    });

    // Recommendations
    doc.setFont('Helvetica', 'bold');
    doc.setTextColor(primaryColor);
    doc.text('ACTIONABLE UI RECONSTRUCTIVE RECOMMENDATIONS', 20, weaknessY + 10);
    doc.setTextColor(60, 60, 60);
    doc.setFont('Helvetica', 'normal');
    let recommendationY = weaknessY + 18;
    evaluation.recommendations?.forEach((item) => {
      const text = typeof item === 'object' ? item.text : item;
      const status = typeof item === 'object' ? item.status : 'pending';
      doc.text(`• ${text} (Status: ${status.toUpperCase()})`, 20, recommendationY);
      recommendationY += 8;
    });

    // Page 4: Iterative Audit History Comparison
    if (history.length > 1) {
      doc.addPage();
      doc.setFontSize(16);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(9, 13, 22);
      doc.text('UX PROGRESS & IMPROVEMENT TIMELINE', 20, 25);
      
      doc.setDrawColor(230, 230, 230);
      doc.line(20, 28, 190, 28);

      // Adoption Readiness
      doc.setFontSize(11);
      doc.setTextColor(primaryColor);
      doc.text('ADOPTION READINESS LEVEL', 20, 40);
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(60, 60, 60);
      doc.text(evaluation.adoptionReadiness || 'N/A', 20, 48);
      
      // Comparison metrics
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(primaryColor);
      doc.text('UX SCORE GAIN SUMMARY', 20, 65);
      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(60, 60, 60);
      
      const beforeScore = history[0]?.finalScore || 0;
      const afterScore = history[history.length - 1]?.finalScore || 0;
      const improvement = parseFloat((afterScore - beforeScore).toFixed(2));
      const improvementPercentage = beforeScore > 0 ? parseFloat((((afterScore - beforeScore) / beforeScore) * 100).toFixed(1)) : 0;

      doc.text(`Baseline UX Score (Audit #1):  ${beforeScore.toFixed(2)} / 10`, 20, 73);
      doc.text(`Current UX Score (Latest):    ${afterScore.toFixed(2)} / 10`, 20, 81);
      
      const impText = improvement >= 0 ? `+${improvement.toFixed(2)} (+${improvementPercentage}%)` : `${improvement.toFixed(2)} (${improvementPercentage}%)`;
      doc.text(`Net Progress Margin:         ${impText}`, 20, 89);

      // Dimension improvement list
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(primaryColor);
      doc.text('DIMENSION IMPROVEMENT MATRIX', 20, 110);
      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(60, 60, 60);

      const compMetrics = [
        { key: 'usability', name: 'Core Usability' },
        { key: 'learnability', name: 'Operational Learnability' },
        { key: 'accessibility', name: 'Visual Accessibility' },
        { key: 'navigation', name: 'Platform Navigation' },
        { key: 'consistency', name: 'Layout Consistency' },
        { key: 'responsiveness', name: 'Platform Telemetry Speed' },
        { key: 'taskSpeed', name: 'Explainable AI Attributions' },
        { key: 'satisfaction', name: 'Overall User Satisfaction' }
      ];

      let dimY = 118;
      compMetrics.forEach((m) => {
        const bVal = history[0][m.key] || 5;
        const aVal = history[history.length - 1][m.key] || 5;
        doc.text(`${m.name}:`, 20, dimY);
        doc.text(`Before: ${bVal} / 10`, 85, dimY);
        doc.text(`After: ${aVal} / 10`, 130, dimY);
        
        const diff = aVal - bVal;
        doc.setFont('Helvetica', 'bold');
        if (diff > 0) {
          doc.setTextColor(16, 185, 129); // Green
          doc.text(`+${diff}`, 175, dimY);
        } else if (diff < 0) {
          doc.setTextColor(239, 68, 68); // Red
          doc.text(`${diff}`, 175, dimY);
        } else {
          doc.setTextColor(120, 120, 120); // Gray
          doc.text(`0`, 175, dimY);
        }
        doc.setFont('Helvetica', 'normal');
        doc.setTextColor(60, 60, 60);
        dimY += 8;
      });

      // Audit History list
      doc.setFont('Helvetica', 'bold');
      doc.setTextColor(primaryColor);
      doc.text('AUDIT HISTORY INDEX', 20, 195);
      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(60, 60, 60);

      let histY = 203;
      history.forEach((ev, idx) => {
        const dateStr = new Date(ev.reviewCompletedAt || ev.createdAt).toLocaleDateString();
        doc.text(`Audit #${idx + 1} (${dateStr}):`, 20, histY);
        doc.text(`Score: ${ev.finalScore.toFixed(2)} / 10`, 90, histY);
        doc.text(`Status: ${ev.status.toUpperCase()}`, 150, histY);
        histY += 8;
      });
    }

    doc.save(`UXPulse-Heuristics-Report-${app.appName.replace(/\s+/g, '-')}.pdf`);
  };

  const getDashboardPath = () => {
    const paths = {
      admin: '/admin/dashboard',
      owner: '/owner/dashboard',
      evaluator: '/evaluator/dashboard'
    };
    return paths[user?.role] || '/';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-cyberIndigo border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-xs font-semibold text-slate-400">Syncing audit portfolio details...</p>
        </div>
      </div>
    );
  }

  if (error || !app) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <ShieldAlert className="w-16 h-16 text-rose-500 mx-auto" />
        <h3 className="font-display font-extrabold text-lg text-slate-800 dark:text-white">Audit File Unreachable</h3>
        <p className="text-xs text-slate-400 font-semibold leading-relaxed">{error || 'This platform submission does not exist or you lack clear permissions'}</p>
        <Link to={getDashboardPath()} className="inline-block py-2.5 px-6 bg-cyberIndigo hover:bg-cyberIndigo/90 text-white font-display font-bold text-xs rounded-xl shadow-glowIndigo">
          Return Workspace
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Top action details */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Link
          to={getDashboardPath()}
          className="inline-flex items-center space-x-1.5 text-xs font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Workspace Console</span>
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsAiModalOpen(true)}
            className="py-2.5 px-5 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-display font-bold text-xs tracking-wider rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center space-x-2"
          >
            <Sparkles className="w-4 h-4 text-purple-300 animate-pulse" />
            <span>Ask AI Assistant</span>
          </button>

          {user?.role === 'owner' && app.status === 'completed' && (
            <button
              onClick={handleRequestReevaluation}
              className="py-2.5 px-5 bg-gradient-to-r from-cyberCyan to-cyberIndigo text-white font-display font-bold text-xs tracking-wider rounded-xl shadow-glowCyan hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center space-x-2"
            >
              <RefreshCw className="w-4 h-4 animate-spin-hover" />
              <span>Request Re-evaluation</span>
            </button>
          )}

          {app.status === 'completed' && evaluation && (
            <button
              onClick={generatePDFReport}
              className="py-2.5 px-5 bg-gradient-to-r from-cyberIndigo to-cyberPurple text-white font-display font-bold text-xs tracking-wider rounded-xl shadow-glowIndigo hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF Report</span>
            </button>
          )}
        </div>
      </div>

      {/* Header Metadata section */}
      <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6 relative overflow-hidden">
        {/* Glow blur backgrounds */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyberIndigo/5 dark:bg-cyberIndigo/10 blur-[60px] -z-10 rounded-full"></div>
        
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <span className="px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-darkBg text-[9px] font-extrabold uppercase text-slate-500 tracking-wider">
                {app.category}
              </span>
              <span className={`
                px-2.5 py-0.5 rounded-md text-[9px] font-extrabold uppercase tracking-widest
                ${app.status === 'pending' ? 'bg-amber-500/10 text-amber-500' : ''}
                ${app.status === 'assigned' || app.status === 'reviewing' ? 'bg-cyberCyan/10 text-cyberCyan' : ''}
                ${app.status === 'completed' ? 'bg-cyberEmerald/10 text-cyberEmerald' : ''}
              `}>
                {app.status === 'pending' ? 'Awaiting Auditor' : app.status}
              </span>
            </div>
            
            <h1 className="font-display font-black text-2xl sm:text-3xl text-slate-800 dark:text-white tracking-tight leading-snug">
              {app.appName}
            </h1>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              <div>
                <span className="block text-[8px] font-medium leading-none">PLATFORM TYPE</span>
                <span className="text-slate-600 dark:text-slate-200 mt-1 block">{app.platformType}</span>
              </div>
              <div>
                <span className="block text-[8px] font-medium leading-none">VERSION</span>
                <span className="text-slate-600 dark:text-slate-200 mt-1 block">{app.version}</span>
              </div>
              <div>
                <span className="block text-[8px] font-medium leading-none">PRIORITY REVIEW</span>
                <span className="text-slate-600 dark:text-slate-200 mt-1 block">{app.priority}</span>
              </div>
              <div>
                <span className="block text-[8px] font-medium leading-none">WEBSITE ADDRESS</span>
                {app.appUrl ? (
                  <a href={app.appUrl} target="_blank" rel="noopener noreferrer" className="text-cyberIndigo hover:underline mt-1 block truncate">
                    {app.appUrl.replace(/^https?:\/\//, '')}
                  </a>
                ) : (
                  <span className="text-slate-350 mt-1 block">N/A</span>
                )}
              </div>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold leading-relaxed pt-3">
              {app.description}
            </p>
          </div>
        </div>
      </div>

      {/* Admin Assignment view */}
      {user?.role === 'admin' && app.status === 'pending' && (
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6">
          <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white mb-4 pb-4 border-b border-slate-100 dark:border-darkBorder flex items-center space-x-1.5">
            <UserCheck className="w-5 h-5 text-cyberIndigo" />
            <span>Expert Auditor Assignment</span>
          </h3>

          <form onSubmit={handleAssign} className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-lg">
            <select
              value={selectedEvaluator}
              onChange={(e) => setSelectedEvaluator(e.target.value)}
              required
              className="w-full px-3 py-2 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-xs font-semibold focus:outline-none"
            >
              <option value="">SELECT APPROVED UX EVALUATOR</option>
              {evaluators.map(ev => (
                <option key={ev._id} value={ev._id}>{ev.name} ({ev.email})</option>
              ))}
            </select>
            <button
              type="submit"
              disabled={assignLoading || !selectedEvaluator}
              className="w-full sm:w-auto py-2.5 px-6 bg-cyberIndigo hover:bg-cyberIndigo/90 text-white font-display font-bold text-xs tracking-wider rounded-xl shadow-glowIndigo disabled:opacity-50"
            >
              {assignLoading ? 'Assigning...' : 'Assign Auditor'}
            </button>
          </form>
        </div>
      )}

      {/* Screenshots and AI Clutter split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Screenshots Gallery Slider */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6 flex flex-col justify-between min-h-[350px]">
          <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white pb-4 border-b border-slate-100 dark:border-darkBorder mb-6">Submitted Interface Layouts</h3>
          
          {(!app.screenshots || app.screenshots.length === 0) ? (
            <div className="flex-1 flex flex-col items-center justify-center text-xs text-slate-400 font-semibold">
              <Layers className="w-12 h-12 text-slate-350 dark:text-slate-700 mb-2.5" />
              <span>No dashboard images submitted</span>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between space-y-4">
              <div className="relative rounded-2xl overflow-hidden border border-slate-100 dark:border-darkBorder/40 bg-slate-50 dark:bg-darkBg/50 aspect-video flex items-center justify-center">
                <img 
                  src={`http://localhost:5000/${
                    app.screenshots[activeSlide]
                      .replace(/\\/g, '/')
                      .replace(/^\/+/, '')
                      .startsWith('uploads/')
                      ? app.screenshots[activeSlide].replace(/\\/g, '/').replace(/^\/+/, '')
                      : `uploads/${app.screenshots[activeSlide].replace(/\\/g, '/').replace(/^\/+/, '')}`
                  }`}
                  alt={`Screenshot ${activeSlide + 1}`} 
                  className="max-h-full max-w-full object-contain"
                />        
                
                {app.screenshots.length > 1 && (
                  <>
                    <button 
                      onClick={() => setActiveSlide(prev => Math.max(0, prev - 1))}
                      disabled={activeSlide === 0}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 p-1.5 rounded-full bg-slate-900/60 text-white disabled:opacity-20"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={() => setActiveSlide(prev => Math.min(app.screenshots.length - 1, prev + 1))}
                      disabled={activeSlide === app.screenshots.length - 1}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1.5 rounded-full bg-slate-900/60 text-white disabled:opacity-20"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>
              <div className="flex justify-center space-x-1.5">
                {app.screenshots.map((_, i) => (
                  <button 
                    key={i} 
                    onClick={() => setActiveSlide(i)}
                    className={`w-2 h-2 rounded-full transition-all ${activeSlide === i ? 'w-5 bg-cyberIndigo' : 'bg-slate-300 dark:bg-slate-700'}`}
                  ></button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* AI Screenshot Clutter analysis results */}
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6 relative overflow-hidden">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-darkBorder mb-6">
            <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white flex items-center space-x-1.5">
              <Cpu className="w-5 h-5 text-cyberIndigo" />
              <span>AI Automated Layout Telemetry</span>
            </h3>
            {app.screenshots && app.screenshots.length > 0 && (
              <button
                onClick={handleReanalyzeVisuals}
                disabled={reanalyzeLoading}
                className="text-xs px-3 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-purple-600 dark:text-purple-300 border border-purple-500/30 rounded-xl flex items-center space-x-1.5 transition-all font-semibold"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${reanalyzeLoading ? 'animate-spin' : ''}`} />
                <span>{reanalyzeLoading ? 'Analyzing...' : 'Re-Analyze'}</span>
              </button>
            )}
          </div>

          {(app.aiClutterDensity === undefined) ? (
            <div className="py-12 text-center text-xs text-slate-400 font-semibold">
              <Cpu className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-3 animate-pulse" />
              <span>Layout analysis enqueued and running...</span>
              <p className="text-[10px] text-slate-450 font-normal mt-1">Telemetry metrics will appear once processing completes</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-slate-50 dark:bg-darkBg/30 border border-slate-100 dark:border-darkBorder/40 rounded-2xl">
                  <span className="text-[9px] text-slate-400 font-extrabold uppercase">Edge Clutter Density</span>
                  <div className="flex items-baseline space-x-1 mt-2">
                    <span className="text-2xl font-black font-mono text-slate-800 dark:text-white">{app.aiClutterDensity.toFixed(0)}%</span>
                  </div>
                  <div className="mt-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
                    <div className="bg-cyberIndigo h-1.5 rounded-full" style={{ width: `${app.aiClutterDensity}%` }}></div>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 dark:bg-darkBg/30 border border-slate-100 dark:border-darkBorder/40 rounded-2xl">
                  <span className="text-[9px] text-slate-400 font-extrabold uppercase">Heuristic Cleanliness Grade</span>
                  <div className="flex items-baseline space-x-1 mt-2">
                    <span className="text-2xl font-black font-mono text-cyberEmerald">{(100 - app.aiClutterDensity).toFixed(0)}%</span>
                  </div>
                  <div className="mt-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5">
                    <div className="bg-cyberEmerald h-1.5 rounded-full" style={{ width: `${100 - app.aiClutterDensity}%` }}></div>
                  </div>
                </div>
              </div>

              {/* Granular Visual Telemetry Breakdown */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { label: 'Contrast', val: app.aiAnalysis?.contrastScore },
                  { label: 'Balance', val: app.aiAnalysis?.layoutBalance },
                  { label: 'Typography', val: app.aiAnalysis?.fontReadability },
                  { label: 'Nav Density', val: app.aiAnalysis?.navigationComplexity, invert: true }
                ].map((item) => (
                  <div key={item.label} className="p-2.5 bg-slate-50 dark:bg-darkBg/30 border border-slate-100 dark:border-darkBorder/40 rounded-xl text-center">
                    <span className="text-[8px] text-slate-400 font-extrabold uppercase block">{item.label}</span>
                    <span className={`text-sm font-black font-mono mt-0.5 block ${
                      item.val === undefined || item.val === null ? 'text-slate-400' :
                      item.invert
                        ? (item.val > 52 ? 'text-amber-500' : 'text-cyberEmerald')
                        : (item.val < 60 ? 'text-amber-500' : 'text-slate-800 dark:text-white')
                    }`}>
                      {item.val !== undefined && item.val !== null ? `${Math.round(item.val)}%` : '--'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Predictive Executive Metrics */}
              {(() => {
                const v = app.aiAnalysis || {};
                const clutter = Number.isFinite(v.clutterDensity) ? v.clutterDensity : 35;
                const contrast = Number.isFinite(v.contrastScore) ? v.contrastScore : 75;
                const balance = Number.isFinite(v.layoutBalance) ? v.layoutBalance : 75;
                const readability = Number.isFinite(v.fontReadability) ? v.fontReadability : 75;
                const navComplexity = Number.isFinite(v.navigationComplexity) ? v.navigationComplexity : 35;

                const visualScore = Math.min(9.8, Math.max(2.0, ((100 - clutter) * 0.25 + contrast * 0.25 + balance * 0.2 + readability * 0.15 + (100 - navComplexity) * 0.15) / 10));
                const humanScore = evaluation?.finalScore;
                const effectiveScore = Number.isFinite(humanScore) ? humanScore * 0.7 + visualScore * 0.3 : visualScore;

                const csat = v.predictedCsat ?? Math.min(99, Math.max(25, Math.round(effectiveScore * 8.6 + (100 - clutter) * 0.08 + contrast * 0.06)));
                const nps = v.predictedNps ?? Math.min(85, Math.max(-60, Math.round((effectiveScore - 6.0) * 18 + (contrast < 60 ? -8 : 0) + (clutter > 55 ? -8 : 0))));
                const cogPressure = clutter * 0.65 + navComplexity * 0.35;
                const cogLoad = v.cognitiveLoadIndex ?? (cogPressure > 48 ? 'HIGH' : cogPressure >= 28 ? 'OPTIMAL' : 'LOW');

                return (
                  <div className="p-4 bg-purple-950/20 border border-purple-500/20 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-extrabold text-purple-300 uppercase tracking-wider flex items-center gap-1">
                        <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
                        Predictive UX Intelligence
                      </span>
                      <button
                        onClick={handleGenerateExecutiveSummary}
                        disabled={execSummaryLoading}
                        className="text-[10px] text-purple-400 hover:text-purple-300 underline font-semibold"
                      >
                        {execSummaryLoading ? 'Computing...' : 'Refresh AI Summary'}
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2 bg-slate-900/60 rounded-xl border border-slate-800">
                        <span className="text-[8px] text-slate-400 block uppercase font-bold">Predicted CSAT</span>
                        <span className="text-sm font-black font-mono text-purple-300">{csat}%</span>
                      </div>
                      <div className="p-2 bg-slate-900/60 rounded-xl border border-slate-800">
                        <span className="text-[8px] text-slate-400 block uppercase font-bold">Predicted NPS</span>
                        <span className={`text-sm font-black font-mono ${nps >= 0 ? 'text-cyberCyan' : 'text-amber-400'}`}>
                          {nps >= 0 ? `+${nps}` : nps}
                        </span>
                      </div>
                      <div className="p-2 bg-slate-900/60 rounded-xl border border-slate-800">
                        <span className="text-[8px] text-slate-400 block uppercase font-bold">Cognitive Load</span>
                        <span className={`text-xs font-extrabold font-mono ${
                          cogLoad === 'HIGH' ? 'text-rose-400' :
                          cogLoad === 'LOW' ? 'text-cyberCyan' :
                          'text-cyberEmerald'
                        }`}>{cogLoad}</span>
                      </div>
                    </div>

                    {v.executiveSummary && (
                      <p className="text-xs text-slate-350 italic leading-relaxed pt-1 border-t border-purple-500/20">
                        "{v.executiveSummary}"
                      </p>
                    )}
                  </div>
                );
              })()}

              {/* AI Recommendations */}
              <div className="space-y-3.5 pt-4 border-t border-slate-100 dark:border-darkBorder/40">
                <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center">
                  <Sparkles className="w-4 h-4 text-cyberIndigo mr-1" />
                  <span>Interactive Diagnostics</span>
                </p>

                <div className="space-y-2.5 max-h-[140px] overflow-y-auto pr-1">
                  {app.aiSuggestions?.map((sug, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs">
                      <div className="p-1 bg-cyberIndigo/10 text-cyberIndigo rounded mt-0.5 shrink-0">
                        <Lightbulb className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-semibold text-slate-600 dark:text-slate-350 leading-relaxed">{sug}</span>
                    </div>
                  ))}
                  {(!app.aiSuggestions || app.aiSuggestions.length === 0) && (
                    <p className="text-xs text-slate-400 font-medium">Dashboard clutter is within satisfactory guidelines!</p>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

      </div>

      {/* Heuristic Wizard Audit Form (FOR EVALUATOR ROLE ONLY) */}
      {(user?.role === 'evaluator' || user?.role === 'admin') && (app.status === 'assigned' || app.status === 'reviewing') && (
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6 space-y-6">
          <div className="pb-4 border-b border-slate-100 dark:border-darkBorder flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white flex items-center space-x-1.5">
                <FileCheck className="w-5 h-5 text-cyberIndigo animate-pulse" />
                <span>Interactive Heuristic Review Wizard</span>
              </h3>
              <p className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">Grade the platform across 8 key predictive design criteria</p>
            </div>
            <button
              type="button"
              onClick={handleGenerateAiDraft}
              disabled={aiDraftLoading}
              className="py-2 px-4 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 text-purple-300 font-display font-bold text-xs rounded-xl flex items-center space-x-1.5 transition-all self-start sm:self-auto"
            >
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>{aiDraftLoading ? 'Generating AI Scorecard...' : '⚡ Auto-Generate with AI Copilot'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Range inputs */}
            <div className="lg:col-span-2 space-y-5">
              {[
                { key: 'usability', name: 'Core Usability', desc: 'Efficiency of platform layout, task completion shortcuts.' },
                { key: 'learnability', name: 'Operational Learnability', desc: 'Intuitiveness for novice users during first onboarding.' },
                { key: 'accessibility', name: 'Visual Accessibility Standards', desc: 'Contrast guidelines compliance, element color coding.' },
                { key: 'navigation', name: 'Platform Navigation Paths', desc: 'Clear search paths, multi-dimensional filters.' },
                { key: 'consistency', name: 'Design Elements Consistency', desc: 'Symmetrical grids, buttons state synchronization.' },
                { key: 'responsiveness', name: 'Platform Telemetry Speed', desc: 'Loading wait times, predictive calculations delays.' },
                { key: 'taskSpeed', name: 'Explainable AI Attributions', desc: 'Confidence intervals exposures, model attributions logs.' },
                { key: 'satisfaction', name: 'Overall User Satisfaction Index', desc: 'Platform clean feeling, positive user agency controls.' }
              ].map((metric) => (
                <div key={metric.key} className="space-y-1.5">
                  <div className="flex justify-between items-baseline">
                    <div>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{metric.name}</h4>
                      <p className="text-[10px] text-slate-400 font-medium leading-none mt-0.5">{metric.desc}</p>
                    </div>
                    <span className="text-xs font-mono font-black text-cyberIndigo bg-cyberIndigo/10 px-2 py-0.5 rounded">{scores[metric.key] || 5} / 10</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={scores[metric.key] || 5}
                    onChange={(e) => handleScoreChange(metric.key, e.target.value)}
                    className="w-full h-1 bg-slate-100 rounded-lg appearance-none cursor-pointer dark:bg-slate-800 accent-cyberIndigo focus:outline-none"
                  />
                </div>
              ))}
            </div>

            {/* SVG Live Radar preview panel */}
            <div className="bg-slate-50 dark:bg-darkBg/40 border border-slate-150 dark:border-darkBorder rounded-2xl p-5 flex flex-col justify-between items-center text-center">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Live Compliance Radar</h4>
              
              <div className="w-full aspect-square flex items-center justify-center relative overflow-hidden py-4">
                <svg viewBox="0 0 100 100" className="w-48 h-48">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(99,102,241,0.06)" strokeWidth="1" />
                  <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(99,102,241,0.08)" strokeWidth="1" />
                  <circle cx="50" cy="50" r="20" fill="none" stroke="rgba(99,102,241,0.12)" strokeWidth="1" />
                  <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
                  <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
                  <polygon points={calculateRadarPoints()} fill="rgba(6, 182, 212, 0.18)" stroke="rgba(6, 182, 212, 0.8)" strokeWidth="1.5" />
                </svg>
              </div>
              
              <span className="text-[10px] text-slate-450 font-bold font-mono">
                COMPOSITE: {(Object.values(scores).slice(0, 8).reduce((s, v) => s + v, 0) / 8).toFixed(2)} / 10
              </span>
            </div>

          </div>

          {/* Qualitative entries */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100 dark:border-darkBorder/40">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide flex items-center">
                <Check className="w-3.5 h-3.5 text-cyberEmerald mr-1" />
                <span>Strengths (1 per line)</span>
              </label>
              <textarea
                value={strengthsText}
                onChange={(e) => setStrengthsText(e.target.value)}
                placeholder="Core Layout Simplicity&#10;Highly Visible Legend attributions"
                rows="4"
                className="w-full p-2.5 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-xs font-semibold focus:outline-none resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide flex items-center">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500 mr-1" />
                <span>Weaknesses (1 per line)</span>
              </label>
              <textarea
                value={weaknessesText}
                onChange={(e) => setWeaknessesText(e.target.value)}
                placeholder="High density graph overlaps&#10;Slow background jobs explainability"
                rows="4"
                className="w-full p-2.5 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-xs font-semibold focus:outline-none resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide flex items-center">
                <Lightbulb className="w-3.5 h-3.5 text-cyberIndigo mr-1" />
                <span>Recommendations (1 per line)</span>
              </label>
              <textarea
                value={recommendationsText}
                onChange={(e) => setRecommendationsText(e.target.value)}
                placeholder="Deploy hover tooltip definitions&#10;Incorporate skeleton waves loaders"
                rows="4"
                className="w-full p-2.5 border border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg text-xs font-semibold focus:outline-none resize-none"
              />
            </div>
          </div>

          {/* Form Save buttons */}
          <div className="pt-4 border-t border-slate-50 dark:border-darkBorder/45 flex justify-end space-x-3.5">
            <button
              onClick={() => handleSubmitEvaluation('draft')}
              disabled={saveLoading}
              className="py-2 px-5 border border-slate-200 dark:border-darkBorder hover:bg-slate-100 dark:hover:bg-darkCard text-slate-700 dark:text-slate-200 font-display font-bold text-xs rounded-xl"
            >
              Save Draft Profile
            </button>
            
            <button
              onClick={() => handleSubmitEvaluation('completed')}
              disabled={saveLoading}
              className="py-2 px-5 bg-gradient-to-r from-cyberIndigo to-cyberPurple text-white font-display font-bold text-xs tracking-wider rounded-xl shadow-glowIndigo"
            >
              {saveLoading ? 'Saving...' : 'Finalize Audit & Publish'}
            </button>
          </div>

        </div>
      )}

      {/* Completed Heuristics Scorecard dashboard */}
      {app.status === 'completed' && evaluation && (
        <div className="bg-white dark:bg-darkCard border border-slate-200 dark:border-darkBorder rounded-3xl p-6 space-y-8">
          <div className="pb-4 border-b border-slate-100 dark:border-darkBorder flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="font-display font-extrabold text-md text-slate-800 dark:text-white flex items-center space-x-1.5">
                <Award className="w-5 h-5 text-cyberEmerald" />
                <span>UX Evaluation Scorecard Report</span>
              </h3>
              <p className="text-[10px] text-slate-400 font-semibold uppercase mt-0.5">Final auditor grades and cognitive summaries</p>
            </div>
            {/* Adoption Readiness Badge */}
            <div className="flex items-center space-x-2">
              <span className="text-[8px] font-extrabold uppercase text-slate-400 tracking-wider">Adoption Readiness:</span>
              <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-md ${
                evaluation.adoptionReadiness === 'HIGH' ? 'bg-cyberEmerald/10 text-cyberEmerald border border-cyberEmerald/30' :
                evaluation.adoptionReadiness === 'MEDIUM' ? 'bg-cyberCyan/10 text-cyberCyan border border-cyberCyan/30' :
                'bg-rose-500/10 text-rose-500 border border-rose-500/30'
              }`}>
                {evaluation.adoptionReadiness || 'NEEDS IMPROVEMENT'}
              </span>
            </div>
          </div>

          {/* NEW: Audit History Selector Timeline */}
          {history.length > 1 && (
            <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-slate-100 dark:border-darkBorder/40">
              <span className="text-[9px] font-extrabold uppercase text-slate-400 mr-2 tracking-wider">Evaluation History:</span>
              {history.map((ev, idx) => (
                <button
                  key={ev._id}
                  onClick={() => selectHistoryEvaluation(idx)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border ${
                    activeHistoryIndex === idx
                      ? 'bg-cyberIndigo text-white border-cyberIndigo shadow-glowIndigo'
                      : 'bg-slate-50 dark:bg-darkBg/60 text-slate-400 border-slate-200 dark:border-darkBorder/60 hover:text-slate-600 dark:hover:text-slate-200'
                  }`}
                >
                  Audit #{idx + 1} ({new Date(ev.reviewCompletedAt || ev.createdAt).toLocaleDateString()})
                </button>
              ))}
            </div>
          )}

          {/* NEW: Before vs After scoreboards */}
          {history.length > 1 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-slate-50/50 dark:bg-darkBg/10 border border-slate-150 dark:border-darkBorder/60 rounded-2xl">
              <div className="space-y-1">
                <span className="text-[8px] font-extrabold uppercase text-slate-400 tracking-widest block leading-none">Baseline UX Score</span>
                <span className="text-sm font-display font-black text-slate-500 dark:text-slate-400 block mt-1">
                  {(history[0]?.finalScore || 0).toFixed(2)} / 10
                </span>
                <p className="text-[9px] text-slate-400 font-semibold leading-relaxed">First evaluation audit results</p>
              </div>

              <div className="space-y-1">
                <span className="text-[8px] font-extrabold uppercase text-slate-400 tracking-widest block leading-none">Current UX Score</span>
                <span className="text-sm font-display font-black text-cyberIndigo block mt-1">
                  {(history[history.length - 1]?.finalScore || 0).toFixed(2)} / 10
                </span>
                <p className="text-[9px] text-slate-400 font-semibold leading-relaxed">Latest evaluation audit results</p>
              </div>

              <div className="space-y-1">
                <span className="text-[8px] font-extrabold uppercase text-slate-400 tracking-widest block leading-none">UX Net Improvement</span>
                {(() => {
                  const beforeScore = history[0]?.finalScore || 0;
                  const afterScore = history[history.length - 1]?.finalScore || 0;
                  const improvement = parseFloat((afterScore - beforeScore).toFixed(2));
                  const improvementPercentage = beforeScore > 0 ? parseFloat((((afterScore - beforeScore) / beforeScore) * 100).toFixed(1)) : 0;
                  return (
                    <span className="text-sm font-display font-black text-cyberEmerald block mt-1">
                      {improvement >= 0 ? `+${improvement.toFixed(2)}` : improvement.toFixed(2)} ({improvementPercentage >= 0 ? `+${improvementPercentage}%` : `${improvementPercentage}%`})
                    </span>
                  );
                })()}
                <p className="text-[9px] text-slate-400 font-semibold leading-relaxed">Iterative progress margin</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quantitative table */}
            <div className="lg:col-span-2 space-y-4">
              {[
                { key: 'usability', name: 'Core Usability Standards' },
                { key: 'learnability', name: 'Operational Learnability' },
                { key: 'accessibility', name: 'Visual Accessibility Standards' },
                { key: 'navigation', name: 'Information Architecture Navigation' },
                { key: 'consistency', name: 'Layout Consistency Checks' },
                { key: 'responsiveness', name: 'Operational Responsiveness Speed' },
                { key: 'taskSpeed', name: 'Explainable AI Attributions' },
                { key: 'satisfaction', name: 'Overall User Satisfaction Index' }
              ].map((m) => {
                const bVal = history[0]?.[m.key] || 5;
                const aVal = history[history.length - 1]?.[m.key] || 5;
                return (
                  <div key={m.key} className="space-y-1.5">
                    <div className="flex justify-between items-baseline text-xs">
                      <span className="font-bold text-slate-700 dark:text-slate-200">{m.name}</span>
                      {history.length > 1 ? (
                        <span className="font-mono text-[10px] font-semibold text-slate-400 dark:text-slate-450">
                          Before <span className="text-slate-500 dark:text-slate-350 font-bold">{bVal}</span> 
                          {"  "}→{"  "} 
                          After <span className="text-cyberIndigo font-black">{aVal}</span>
                        </span>
                      ) : (
                        <span className="font-mono font-black text-cyberIndigo">{evaluation[m.key] || 5} / 10</span>
                      )}
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2">
                      <div className="bg-cyberIndigo h-2 rounded-full" style={{ width: `${(evaluation[m.key] || 5) * 10}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* SVG Final Radar */}
            <div className="bg-slate-50 dark:bg-darkBg/40 border border-slate-150 dark:border-darkBorder rounded-2xl p-5 flex flex-col justify-between items-center text-center">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Final Compliance Radar</h4>
              
              <div className="w-full aspect-square flex items-center justify-center relative overflow-hidden py-4">
                <svg viewBox="0 0 100 100" className="w-48 h-48">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(99,102,241,0.06)" strokeWidth="1" />
                  <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(99,102,241,0.08)" strokeWidth="1" />
                  <circle cx="50" cy="50" r="20" fill="none" stroke="rgba(99,102,241,0.12)" strokeWidth="1" />
                  <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
                  <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
                  <polygon points={calculateRadarPoints()} fill="rgba(6, 182, 212, 0.18)" stroke="rgba(6, 182, 212, 0.8)" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] text-slate-400 font-extrabold uppercase block">OVERALL UX GRADE</span>
                <span className="text-xl font-mono font-black text-cyberEmerald block leading-none">
                  {evaluation.finalScore?.toFixed(2)} / 10
                </span>
              </div>
            </div>
          </div>

          {/* Qualitative reports breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-100 dark:border-darkBorder/40 text-xs">
            
            <div className="p-5 border border-slate-150 dark:border-darkBorder/60 bg-slate-50/50 dark:bg-darkBg/20 rounded-2xl space-y-3">
              <span className="text-[10px] font-bold text-cyberEmerald uppercase tracking-wider flex items-center">
                <Check className="w-4 h-4 mr-1 shrink-0" />
                <span>Auditor Core Strengths</span>
              </span>
              <ul className="space-y-1.5 font-semibold text-slate-600 dark:text-slate-350 leading-relaxed list-disc list-inside">
                {evaluation.strengths?.map((str, idx) => (
                  <li key={idx}>{str}</li>
                ))}
                {(!evaluation.strengths || evaluation.strengths.length === 0) && <li>No strengths enqueued</li>}
              </ul>
            </div>

            <div className="p-5 border border-slate-150 dark:border-darkBorder/60 bg-slate-50/50 dark:bg-darkBg/20 rounded-2xl space-y-3">
              <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider flex items-center">
                <AlertTriangle className="w-4 h-4 mr-1 shrink-0" />
                <span>auditor COGNITIVE FRAILTIES</span>
              </span>
              <ul className="space-y-1.5 font-semibold text-slate-600 dark:text-slate-350 leading-relaxed list-disc list-inside">
                {evaluation.weaknesses?.map((str, idx) => (
                  <li key={idx}>{str}</li>
                ))}
                {(!evaluation.weaknesses || evaluation.weaknesses.length === 0) && <li>No weaknesses enqueued</li>}
              </ul>
            </div>

            <div className="p-5 border border-slate-150 dark:border-darkBorder/60 bg-slate-50/50 dark:bg-darkBg/20 rounded-2xl space-y-3">
              <span className="text-[10px] font-bold text-cyberIndigo uppercase tracking-wider flex items-center">
                <Lightbulb className="w-4 h-4 mr-1 shrink-0" />
                <span>Actionable UI Fixes</span>
              </span>
              <ul className="space-y-2 text-xs text-slate-650 dark:text-slate-350 leading-relaxed">
                {evaluation.recommendations?.map((rec, idx) => {
                  const text = typeof rec === 'object' ? rec.text : rec;
                  const status = typeof rec === 'object' ? rec.status : 'pending';
                  
                  return (
                    <li key={idx} className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-darkBorder/20 pb-2 last:border-0 last:pb-0">
                      <span className="font-semibold">{text}</span>
                      <div className="flex items-center space-x-1 shrink-0">
                        {user?.role === 'owner' ? (
                          <select
                            value={status}
                            onChange={(e) => handleUpdateRecommendationStatus(idx, e.target.value)}
                            className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-md border focus:outline-none cursor-pointer bg-transparent transition-all ${
                              status === 'resolved' ? 'text-cyberEmerald border-cyberEmerald/30 bg-cyberEmerald/5' :
                              status === 'in-progress' ? 'text-cyberCyan border-cyberCyan/30 bg-cyberCyan/5' :
                              'text-amber-500 border-amber-500/30 bg-amber-500/5'
                            }`}
                          >
                            <option value="pending" className="bg-white dark:bg-darkCard text-amber-500">Pending</option>
                            <option value="in-progress" className="bg-white dark:bg-darkCard text-cyberCyan">In Progress</option>
                            <option value="resolved" className="bg-white dark:bg-darkCard text-cyberEmerald">Resolved</option>
                          </select>
                        ) : (
                          <span className={`text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md ${
                            status === 'resolved' ? 'bg-cyberEmerald/10 text-cyberEmerald' :
                            status === 'in-progress' ? 'bg-cyberCyan/10 text-cyberCyan' :
                            'bg-amber-500/10 text-amber-500'
                          }`}>
                            {status === 'resolved' ? 'Resolved' : status === 'in-progress' ? 'In Progress' : 'Pending'}
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })}
                {(!evaluation.recommendations || evaluation.recommendations.length === 0) && <li className="list-none text-slate-400 font-semibold">No recommendations enqueued</li>}
              </ul>
            </div>

          </div>
        </div>
      )}

      {/* AI Assistant Modal */}
      <AiAssistantModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        app={app}
      />
    </div>
  );
};
