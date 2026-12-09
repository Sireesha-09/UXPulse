/**
 * Shared Predictive UX Metrics & Diagnostic Rule Helpers
 * Single source of truth for deriving CSAT, NPS, Cognitive Load, and Executive Summaries
 * from real visual telemetry and evaluation scores.
 */

/**
 * Derive a baseline 1-10 quality estimate purely from visual telemetry when no human evaluation exists yet.
 */
function estimateVisualBaselineScore(visual = {}) {
  const clutter = Number.isFinite(visual.clutterDensity) ? visual.clutterDensity : 35;
  const contrast = Number.isFinite(visual.contrastScore) ? visual.contrastScore : 75;
  const balance = Number.isFinite(visual.layoutBalance) ? visual.layoutBalance : 75;
  const readability = Number.isFinite(visual.fontReadability) ? visual.fontReadability : 75;
  const navComplexity = Number.isFinite(visual.navigationComplexity) ? visual.navigationComplexity : 35;

  const cleanliness = 100 - clutter;
  const navClarity = 100 - navComplexity;

  const weightedPct =
    cleanliness * 0.25 +
    contrast * 0.25 +
    balance * 0.2 +
    readability * 0.15 +
    navClarity * 0.15;

  return parseFloat(Math.min(9.8, Math.max(2.0, weightedPct / 10)).toFixed(2));
}

/**
 * Compute predictive CSAT (%), NPS (-100..+100), Cognitive Load Index, and Executive Summary.
 * Blends human finalScore (when available) with actual visual telemetry.
 */
function computePredictiveMetrics(app, visualAnalysis = {}, latestEval = null) {
  const clutter = Number.isFinite(visualAnalysis.clutterDensity) ? visualAnalysis.clutterDensity : 35;
  const contrast = Number.isFinite(visualAnalysis.contrastScore) ? visualAnalysis.contrastScore : 75;
  const balance = Number.isFinite(visualAnalysis.layoutBalance) ? visualAnalysis.layoutBalance : 75;
  const readability = Number.isFinite(visualAnalysis.fontReadability) ? visualAnalysis.fontReadability : 75;
  const navComplexity = Number.isFinite(visualAnalysis.navigationComplexity) ? visualAnalysis.navigationComplexity : 35;

  const visualScore = estimateVisualBaselineScore(visualAnalysis);
  const humanScore = latestEval?.finalScore ?? latestEval?.overallScore ?? null;

  // When a human evaluation exists, weight it 70% alongside 30% visual telemetry; otherwise use visualScore
  const effectiveScore =
    humanScore !== null && Number.isFinite(humanScore)
      ? parseFloat((humanScore * 0.7 + visualScore * 0.3).toFixed(2))
      : visualScore;

  // Predicted CSAT (0-99%): driven by effective UX score and visual cleanliness/contrast
  const rawCsat = effectiveScore * 8.6 + (100 - clutter) * 0.08 + contrast * 0.06;
  const predictedCsat = Math.min(99, Math.max(25, Math.round(rawCsat)));

  // Predicted NPS (-60 to +85): centered around score 6.0 as neutral (0 NPS)
  const rawNps = (effectiveScore - 6.0) * 18 + (contrast < 60 ? -8 : 0) + (clutter > 55 ? -8 : 0);
  const predictedNps = Math.min(85, Math.max(-60, Math.round(rawNps)));

  // Cognitive Load Index based on clutter density and navigation complexity
  const cognitivePressure = clutter * 0.65 + navComplexity * 0.35;
  const cognitiveLoadIndex =
    cognitivePressure > 48 ? 'HIGH' : cognitivePressure >= 28 ? 'OPTIMAL' : 'LOW';

  const tierLabel =
    effectiveScore >= 7.8 ? 'strong' : effectiveScore >= 5.8 ? 'moderate' : 'needs-improvement';

  const weakestSignals = [];
  if (clutter > 45) weakestSignals.push(`elevated visual clutter (${clutter}%)`);
  if (contrast < 60) weakestSignals.push(`low WCAG contrast (${contrast}%)`);
  if (balance < 60) weakestSignals.push(`layout asymmetry (${balance}% balance)`);
  if (readability < 70) weakestSignals.push(`typography legibility constraints (${readability}%)`);
  if (navComplexity > 50) weakestSignals.push(`dense navigation pathways (${navComplexity}%)`);

  const focusNote =
    weakestSignals.length > 0
      ? `Primary improvement priorities: ${weakestSignals.join(', ')}.`
      : 'Visual telemetry metrics sit within healthy ergonomic thresholds across clutter, contrast, and balance.';

  const scoreSourceNote =
    humanScore !== null && Number.isFinite(humanScore)
      ? `a composite human audit score of ${humanScore.toFixed(2)}/10 and visual telemetry score of ${visualScore.toFixed(1)}/10`
      : `an automated visual telemetry score of ${visualScore.toFixed(1)}/10 (awaiting human audit)`;

  const appName = app?.appName || 'This platform';
  const executiveSummary = `Executive UX Overview for ${appName}: Based on ${scoreSourceNote}, the interface demonstrates ${tierLabel} usability readiness with an estimated CSAT of ${predictedCsat}% and predicted NPS of ${predictedNps >= 0 ? `+${predictedNps}` : predictedNps}. ${focusNote}`;

  return {
    predictedCsat,
    predictedNps,
    cognitiveLoadIndex,
    executiveSummary
  };
}

module.exports = {
  estimateVisualBaselineScore,
  computePredictiveMetrics
};
