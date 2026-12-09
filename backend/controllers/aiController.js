const OpenAI = require('openai');

const App = require('../models/App');
const Evaluation = require('../models/Evaluation');
const ActivityLog = require('../models/ActivityLog');
const { analyzeScreenshot } = require('../utils/aiAnalyzer');
const { computePredictiveMetrics } = require('../utils/uxMetrics');

const DEFAULT_QUICK_ACTIONS = [
  'Check WCAG contrast ratios',
  'Reduce dashboard clutter',
  'Explain evaluation scores',
  'Get card CSS snippet'
];

/**
 * Build safe, schema-accurate context object for the AI assistant.
 */
function buildAppContext(app, latestEvaluation) {
  const visual = app?.aiAnalysis || {};
  return {
    appName: app?.appName || 'Unknown Platform',
    category: app?.category || 'General',
    platformType: app?.platformType || 'dashboard',
    description: app?.description || '',
    status: app?.status || 'pending',
    owner: app?.ownerId?.name || 'Unknown',
    visualAnalysis: {
      clutterDensity: visual.clutterDensity ?? null,
      contrastScore: visual.contrastScore ?? null,
      layoutBalance: visual.layoutBalance ?? null,
      fontReadability: visual.fontReadability ?? null,
      navigationComplexity: visual.navigationComplexity ?? null,
      suggestions: visual.suggestions || []
    },
    latestEvaluation: latestEvaluation
      ? {
          finalScore: latestEvaluation.finalScore ?? null,
          adoptionReadiness: latestEvaluation.adoptionReadiness || null,
          usability: latestEvaluation.usability ?? null,
          learnability: latestEvaluation.learnability ?? null,
          accessibility: latestEvaluation.accessibility ?? null,
          navigation: latestEvaluation.navigation ?? null,
          consistency: latestEvaluation.consistency ?? null,
          responsiveness: latestEvaluation.responsiveness ?? null,
          taskSpeed: latestEvaluation.taskSpeed ?? null,
          satisfaction: latestEvaluation.satisfaction ?? null,
          strengths: latestEvaluation.strengths || [],
          weaknesses: latestEvaluation.weaknesses || [],
          recommendations: (latestEvaluation.recommendations || []).map((r) =>
            typeof r === 'object' ? `${r.text} (${r.status || 'pending'})` : r
          )
        }
      : null
  };
}

/**
 * Context-aware fallback UX response when OpenAI API is unavailable or fails.
 */
function buildFallbackChatResponse(appContext, question) {
  const q = question.toLowerCase();
  const v = appContext?.visualAnalysis || {};
  const ev = appContext?.latestEvaluation;
  const appLabel = appContext?.appName || 'this platform';

  if (q.includes('contrast') || q.includes('wcag') || q.includes('color') || q.includes('legib')) {
    const contrastLine =
      v.contrastScore != null
        ? `Measured RMS Contrast Score for ${appLabel}: ${v.contrastScore}%.`
        : `No automated contrast score has been recorded for ${appLabel} yet.`;

    return {
      answer: `${contrastLine}\n\nWCAG 2.1 Level AA Guidance:\n- Body text (< 18pt): maintain at least a 4.5:1 luminance contrast ratio.\n- Large text (>= 18pt or 14pt bold) & UI icons: maintain at least a 3.0:1 ratio.\n- Avoid low-opacity muted labels on dark cards; pair light foregrounds (#f8fafc / #cbd5e1) with dark surfaces (#0f172a) so analytical KPIs remain scannable.`,
      quickActions: ['Reduce dashboard clutter', 'Explain evaluation scores', 'Get card CSS snippet']
    };
  }

  if (q.includes('clutter') || q.includes('density') || q.includes('layout') || q.includes('balance')) {
    const clutterLine =
      v.clutterDensity != null
        ? `Measured Edge Clutter Density for ${appLabel}: ${v.clutterDensity}% (Layout Balance: ${v.layoutBalance ?? 'N/A'}%).`
        : `No automated layout telemetry has been recorded for ${appLabel} yet.`;

    return {
      answer: `${clutterLine}\n\nLayout & Density Guidance:\n- Use progressive disclosure (tabs, accordions, or collapsible filter drawers) for secondary controls.\n- Keep consistent card spacing and clear typographic hierarchy between primary KPIs and helper labels.\n- Balance dense charts evenly across columns to avoid visual weight pooling on one side.`,
      quickActions: ['Check WCAG contrast ratios', 'Improve navigation', 'Get card CSS snippet']
    };
  }

  if (q.includes('score') || q.includes('grade') || q.includes('evaluat') || q.includes('readiness')) {
    if (ev) {
      return {
        answer: `${appLabel} Latest Evaluation Summary:\n- Overall Score: ${ev.finalScore ?? 'N/A'} / 10\n- Adoption Readiness: ${ev.adoptionReadiness || 'N/A'}\n- Usability: ${ev.usability}/10 | Learnability: ${ev.learnability}/10\n- Accessibility: ${ev.accessibility}/10 | Navigation: ${ev.navigation}/10\n- Consistency: ${ev.consistency}/10 | Responsiveness: ${ev.responsiveness}/10\n- Explainable AI / Task Speed: ${ev.taskSpeed}/10 | Satisfaction: ${ev.satisfaction}/10${
          ev.recommendations?.length ? `\n\nTop Action Item: ${ev.recommendations[0]}` : ''
        }`,
        quickActions: ['Check WCAG contrast ratios', 'Reduce dashboard clutter', 'Improve navigation']
      };
    }

    return {
      answer: `${appLabel} does not have a completed human evaluation yet.${
        v.clutterDensity != null
          ? ` Current automated telemetry: Clutter Density ${v.clutterDensity}%, Contrast ${v.contrastScore ?? 'N/A'}%, Layout Balance ${v.layoutBalance ?? 'N/A'}%.`
          : ''
      }`,
      quickActions: ['Check WCAG contrast ratios', 'Reduce dashboard clutter', 'Get card CSS snippet']
    };
  }

  if (q.includes('css') || q.includes('code') || q.includes('tailwind') || q.includes('snippet')) {
    return {
      answer: `Accessible dark-theme dashboard card snippet (Tailwind CSS):\n\n<div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 space-y-2">\n  <span className="text-xs font-semibold uppercase tracking-wider text-cyan-400">Primary Metric</span>\n  <h3 className="text-2xl font-bold text-slate-50">94.2%</h3>\n  <p className="text-sm text-slate-300">High-contrast text improves WCAG 2.1 AA legibility.</p>\n</div>`,
      quickActions: ['Check WCAG contrast ratios', 'Reduce dashboard clutter', 'Explain evaluation scores']
    };
  }

  if (q.includes('nav') || q.includes('menu') || q.includes('sidebar')) {
    const navLine =
      v.navigationComplexity != null
        ? `Measured Navigation Complexity for ${appLabel}: ${v.navigationComplexity}%.`
        : `No navigation complexity metric is recorded for ${appLabel} yet.`;

    return {
      answer: `${navLine}\n\nNavigation Recommendations:\n- Keep primary navigation shallow and limit top-level items to clear functional groups.\n- Provide breadcrumbs or clear active-state indicators on nested analytical views.\n- Add quick search or filter presets on data-heavy tables.`,
      quickActions: ['Reduce dashboard clutter', 'Explain evaluation scores', 'Check WCAG contrast ratios']
    };
  }

  const metricSummary =
    appContext
      ? `Analyzing ${appLabel} (${appContext.category}).${
          v.clutterDensity != null
            ? ` Visual telemetry: Clutter ${v.clutterDensity}%, Contrast ${v.contrastScore ?? 'N/A'}%, Layout Balance ${v.layoutBalance ?? 'N/A'}%.`
            : ''
        }${ev?.finalScore != null ? ` Latest Evaluation: ${ev.finalScore}/10 (${ev.adoptionReadiness}).` : ''}`
      : 'Ask me about WCAG contrast, visual clutter, navigation, or evaluation scores.';

  return {
    answer: `Hello! I am the UXPulse AI UX Assistant.\n\n${metricSummary}\n\nYou can ask me to:\n- Review WCAG 2.1 contrast & accessibility\n- Suggest ways to reduce dashboard clutter\n- Break down the 8 heuristic evaluation scores\n- Provide accessible Tailwind CSS card snippets`,
    quickActions: DEFAULT_QUICK_ACTIONS
  };
}

/**
 * Context-aware AI UX Assistant Chatbot
 * POST /api/ai/chat
 */
const chatWithAi = async (req, res) => {
  try {
    const { appId, question } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: 'question is required'
      });
    }

    let app = null;
    let latestEvaluation = null;

    if (appId) {
      app = await App.findById(appId).populate('ownerId', 'name');
      if (!app) {
        return res.status(404).json({
          success: false,
          message: 'Application not found'
        });
      }
      latestEvaluation = await Evaluation.findOne({ appId }).sort({ createdAt: -1 });
    }

    const appContext = app ? buildAppContext(app, latestEvaluation) : null;

    if (process.env.OPENAI_API_KEY) {
      try {
        const openai = new OpenAI({
          apiKey: process.env.OPENAI_API_KEY
        });

        const response = await openai.responses.create({
          model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
          instructions: `
You are the UXPulse AI UX Assistant.

Your job is to help users understand and improve the UX of an application.

Rules:
1. Give practical and actionable UX advice.
2. Use the application information and evaluation data provided to you.
3. Do NOT invent measurements or audit results that are not provided.
4. Clearly distinguish between actual application metrics and general UX/WCAG recommendations.
5. If the user asks about WCAG, explain the relevant accessibility principle simply.
6. If the user asks for CSS, HTML, or UI code, provide a small useful code example.
7. Keep answers concise and easy to understand.
8. When recommending improvements, explain WHY the change helps the user experience.
9. Never reveal API keys, secrets, tokens, passwords, or internal system information.
`,
          input: `
APPLICATION CONTEXT:
${JSON.stringify(appContext, null, 2)}

USER QUESTION:
${question}
`
        });

        if (response?.output_text) {
          return res.status(200).json({
            success: true,
            answer: response.output_text,
            quickActions: DEFAULT_QUICK_ACTIONS
          });
        }
      } catch (openAiError) {
        console.warn('⚠️ OpenAI chat call failed, using context-aware UX fallback:', openAiError.message);
      }
    }

    const fallback = buildFallbackChatResponse(appContext, question);
    return res.status(200).json({
      success: true,
      answer: fallback.answer,
      quickActions: fallback.quickActions
    });
  } catch (error) {
    console.error('❌ AI Chat Error:', error);

    return res.status(500).json({
      success: false,
      message: 'AI assistant failed to generate a response'
    });
  }
};

/**
 * AI Evaluator Copilot: Auto-Generate Scorecard & Recommendations Draft
 * POST /api/ai/generate-evaluation-draft
 */
const generateEvaluationDraft = async (req, res) => {
  try {
    const { appId } = req.body;

    if (!appId) {
      return res.status(400).json({ success: false, message: 'appId parameter is required' });
    }

    const app = await App.findById(appId);
    if (!app) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    const visual = app.aiAnalysis || {};
    const hasVisual = Number.isFinite(visual.clutterDensity);

    // Use real visual telemetry when present; neutral baselines otherwise
    const clutter = hasVisual ? visual.clutterDensity : 35;
    const contrast = Number.isFinite(visual.contrastScore) ? visual.contrastScore : 75;
    const balance = Number.isFinite(visual.layoutBalance) ? visual.layoutBalance : 75;
    const readability = Number.isFinite(visual.fontReadability) ? visual.fontReadability : 75;
    const navComplexity = Number.isFinite(visual.navigationComplexity) ? visual.navigationComplexity : 35;

    const clampScore = (val) => Math.min(10, Math.max(2, Math.round(val)));

    const usabilityScore = clampScore(((100 - clutter) * 0.55 + balance * 0.25 + readability * 0.2) / 10);
    const learnabilityScore = clampScore(((100 - navComplexity) * 0.5 + (100 - clutter) * 0.3 + readability * 0.2) / 10);
    const accessibilityScore = clampScore((contrast * 0.65 + readability * 0.35) / 10);
    const navigationScore = clampScore(((100 - navComplexity) * 0.7 + balance * 0.3) / 10);
    const consistencyScore = clampScore((balance * 0.6 + readability * 0.4) / 10);
    const visualDesignScore = clampScore((balance * 0.45 + contrast * 0.35 + readability * 0.2) / 10);
    const taskSpeedScore = clampScore(((100 - clutter) * 0.5 + (100 - navComplexity) * 0.5) / 10);
    const responsivenessScore = clampScore((usabilityScore + consistencyScore) / 2);
    const userSatisfactionScore = clampScore((usabilityScore + accessibilityScore + visualDesignScore) / 3);

    const strengths = [];
    const weaknesses = [];
    const recommendations = [];

    if (contrast >= 75) {
      strengths.push(`Strong luminance contrast (${contrast}%) supporting clear data and text readability.`);
    } else if (contrast < 60) {
      weaknesses.push(`Low luminance contrast (${contrast}%) reduces legibility on analytical labels and charts.`);
      recommendations.push({
        text: `Increase foreground-to-background contrast (${contrast}% measured) to satisfy WCAG 2.1 AA (4.5:1 normal text, 3:1 UI graphics).`,
        status: 'pending'
      });
    } else {
      weaknesses.push(`Moderate contrast (${contrast}%) on secondary labels could cause strain in extended sessions.`);
      recommendations.push({
        text: `Tighten contrast weights on muted labels, table headers, and secondary chart axes (${contrast}% measured).`,
        status: 'pending'
      });
    }

    if (clutter <= 35) {
      strengths.push(`Clean visual density (${clutter}% edge clutter) keeps primary insights easy to scan.`);
    } else if (clutter > 45) {
      weaknesses.push(`High visual clutter density (${clutter}%) increases cognitive load across active widgets.`);
      recommendations.push({
        text: `Apply progressive disclosure (tabs, accordions, or collapsible filter drawers) to lower clutter from ${clutter}% toward <= 35%.`,
        status: 'pending'
      });
    } else {
      weaknesses.push(`Moderate screen density (${clutter}% clutter) leaves limited breathing room between adjacent cards.`);
      recommendations.push({
        text: `Increase spacing between dense cards and defer secondary controls into overflow menus.`,
        status: 'pending'
      });
    }

    if (balance >= 75) {
      strengths.push(`Well-balanced structural grid (${balance}% layout balance) distributes visual weight evenly.`);
    } else if (balance < 65) {
      weaknesses.push(`Noticeable layout asymmetry (${balance}% balance) concentrates visual weight unevenly.`);
      recommendations.push({
        text: `Rebalance dashboard grid columns and card proportions to improve structural equilibrium (${balance}% measured).`,
        status: 'pending'
      });
    }

    if (readability >= 75) {
      strengths.push(`Readable typography profile (${readability}%) supports quick scanning of metrics.`);
    } else if (readability < 70) {
      weaknesses.push(`Typography legibility score (${readability}%) indicates dense or low-contrast small text.`);
      recommendations.push({
        text: `Enforce >= 12px sans-serif body sizing, clearer font-weight hierarchy, and higher text contrast (${readability}% readability).`,
        status: 'pending'
      });
    }

    if (navComplexity <= 35) {
      strengths.push(`Streamlined navigation structure (${navComplexity}% complexity) minimizes user disorientation.`);
    } else if (navComplexity > 50) {
      weaknesses.push(`Dense navigation band (${navComplexity}% complexity) creates discovery friction for core workflows.`);
      recommendations.push({
        text: `Consolidate top-level header/sidebar links into clearer groups with breadcrumbs and quick-filter presets.`,
        status: 'pending'
      });
    }

    // Domain-specific predictive analytics UX recommendation
    recommendations.push({
      text: `Expose clear confidence intervals, model attribution tooltips, and non-blocking loading indicators for ${app.predictiveType || app.category} workflows.`,
      status: 'pending'
    });

    if (strengths.length === 0) {
      strengths.push(`Consistent ${app.platformType || 'dashboard'} structure tailored for ${app.category}.`);
    }

    const detailedFeedback = `AI Evaluator Audit for "${app.appName}" (${app.category}): Visual telemetry reports ${clutter}% clutter density, ${contrast}% contrast, ${balance}% layout balance, ${readability}% typography readability, and ${navComplexity}% navigation complexity. Recommended priority is addressing the flagged weaknesses above and validating interactive states during manual review.`;

    const draft = {
      usabilityScore,
      learnabilityScore,
      accessibilityScore,
      navigationScore,
      consistencyScore,
      responsivenessScore,
      taskSpeedScore,
      visualDesignScore,
      userSatisfactionScore,
      detailedFeedback,
      strengths,
      weaknesses,
      recommendations
    };

    res.json({
      success: true,
      message: 'AI Evaluation Draft generated successfully!',
      draft
    });
  } catch (error) {
    console.error('AI Draft Error:', error);
    res.status(500).json({ success: false, message: 'Server error generating evaluation draft.' });
  }
};

/**
 * Generate AI Executive Summary & Predictive Metrics
 * POST /api/ai/executive-summary
 */
const generateExecutiveSummary = async (req, res) => {
  try {
    const { appId } = req.body;

    if (!appId) {
      return res.status(400).json({ success: false, message: 'appId parameter is required' });
    }

    const app = await App.findById(appId);
    if (!app) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    const latestEval = await Evaluation.findOne({ appId }).sort({ createdAt: -1 });
    const existingVisual = typeof app.aiAnalysis?.toObject === 'function'
      ? app.aiAnalysis.toObject()
      : { ...(app.aiAnalysis || {}) };

    const predictive = computePredictiveMetrics(app, existingVisual, latestEval);

    app.aiAnalysis = {
      ...existingVisual,
      ...predictive,
      analyzedAt: existingVisual.analyzedAt || new Date()
    };

    await app.save();

    // Log Activity
    await ActivityLog.create({
      userId: req.user._id,
      action: 'Generated AI Executive Insights',
      metadata: {
        appName: app.appName,
        predictedCsat: predictive.predictedCsat,
        predictedNps: predictive.predictedNps
      },
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    res.json({
      success: true,
      aiAnalysis: app.aiAnalysis
    });
  } catch (error) {
    console.error('AI Executive Summary Error:', error);
    res.status(500).json({ success: false, message: 'Server error generating executive summary.' });
  }
};

/**
 * On-Demand Visual Re-Analysis
 * POST /api/ai/re-analyze/:appId
 */
const reanalyzeAppScreenshot = async (req, res) => {
  try {
    const { appId } = req.params;

    const app = await App.findById(appId);
    if (!app) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    if (!app.screenshots || app.screenshots.length === 0) {
      return res.status(400).json({ success: false, message: 'No screenshot uploaded for visual analysis.' });
    }

    const path = require('path');
    const primaryScreenshot = app.screenshots[0];
    const absolutePath = path.join(__dirname, '..', primaryScreenshot.startsWith('/') ? primaryScreenshot.substring(1) : primaryScreenshot);

    console.log(`Re-running AI Visual Audit on: ${absolutePath}...`);
    const newAnalysis = await analyzeScreenshot(absolutePath);
    const latestEval = await Evaluation.findOne({ appId }).sort({ createdAt: -1 });
    const predictive = computePredictiveMetrics(app, newAnalysis, latestEval);

    const existingVisual = typeof app.aiAnalysis?.toObject === 'function'
      ? app.aiAnalysis.toObject()
      : { ...(app.aiAnalysis || {}) };

    app.aiAnalysis = {
      ...existingVisual,
      ...newAnalysis,
      ...predictive,
      analyzedAt: new Date()
    };

    await app.save();

    // Log Activity
    await ActivityLog.create({
      userId: req.user._id,
      action: 'Re-analyzed Screenshot via AI',
      metadata: { appName: app.appName },
      ipAddress: req.ip || req.connection.remoteAddress || '127.0.0.1'
    });

    res.json({
      success: true,
      message: 'Visual Audit successfully updated!',
      aiAnalysis: app.aiAnalysis
    });
  } catch (error) {
    console.error('Re-analyze Error:', error);
    res.status(500).json({ success: false, message: 'Server error re-analyzing screenshot.' });
  }
};

module.exports = {
  chatWithAi,
  generateEvaluationDraft,
  generateExecutiveSummary,
  reanalyzeAppScreenshot
};
