/**
 * Rule-Based Career Recommendation Engine
 *
 * Completely transparent, deterministic scoring system with zero paid APIs.
 *
 * How it works:
 * 1. Every selected option contributes weighted points (1–3) to relevant careers.
 * 2. We compute the theoretical maximum score each career can earn across the
 *    entire questionnaire so percentages are fair across all 6 careers.
 * 3. Careers are ranked by normalized match percentage (with raw score tie-break).
 * 4. We also collect the top matching answer highlights ("Why it matches you")
 *    so students clearly understand the logic behind their recommendations.
 */

import { CAREERS } from '../data/careers';
import { ASSESSMENT_QUESTIONS } from '../data/questions';

/**
 * Compute maximum possible weight per career from the question bank.
 */
function getMaxScores() {
  const maxScores = {};
  CAREERS.forEach((career) => {
    maxScores[career.id] = 0;
  });

  ASSESSMENT_QUESTIONS.forEach((question) => {
    CAREERS.forEach((career) => {
      const bestOptionForCareer = question.options.reduce((max, opt) => {
        const w = opt.weights[career.id] || 0;
        return w > max ? w : max;
      }, 0);
      maxScores[career.id] += bestOptionForCareer;
    });
  });

  return maxScores;
}

/**
 * Evaluate a map of answers ({ [questionId]: optionId }) and return
 * sorted career recommendation objects.
 */
export function calculateRecommendations(answers) {
  const rawScores = {};
  const sectionBreakdown = {};
  const reasons = {};

  CAREERS.forEach((career) => {
    rawScores[career.id] = 0;
    sectionBreakdown[career.id] = {};
    reasons[career.id] = [];
  });

  ASSESSMENT_QUESTIONS.forEach((question) => {
    const selectedOptionId = answers[question.id];
    if (!selectedOptionId) return;

    const selectedOption = question.options.find(
      (opt) => opt.id === selectedOptionId
    );
    if (!selectedOption) return;

    Object.entries(selectedOption.weights).forEach(([careerId, weight]) => {
      if (rawScores[careerId] === undefined) return;

      rawScores[careerId] += weight;
      sectionBreakdown[careerId][question.section] =
        (sectionBreakdown[careerId][question.section] || 0) + weight;

      if (weight >= 2) {
        reasons[careerId].push({
          section: question.section,
          text: selectedOption.label,
          weight,
        });
      }
    });
  });

  const maxScores = getMaxScores();

  const ranked = CAREERS.map((career) => {
    const max = maxScores[career.id] || 1;
    const raw = rawScores[career.id];
    const matchPercent = Math.min(100, Math.round((raw / max) * 100));

    // Keep top 3 strongest reasons to explain the recommendation cleanly
    const topReasons = reasons[career.id]
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 3);

    return {
      career,
      rawScore: raw,
      maxScore: max,
      matchPercent,
      sectionBreakdown: sectionBreakdown[career.id],
      topReasons,
    };
  });

  ranked.sort((a, b) => {
    if (b.matchPercent !== a.matchPercent) {
      return b.matchPercent - a.matchPercent;
    }
    return b.rawScore - a.rawScore;
  });

  return ranked;
}

/**
 * Helper label for match strength badge.
 */
export function getMatchLabel(percent) {
  if (percent >= 75) return 'Excellent Match';
  if (percent >= 55) return 'Strong Match';
  if (percent >= 35) return 'Good Potential';
  return 'Worth Exploring';
}

const STORAGE_KEY = 'cgp_last_assessment_v1';

export function saveAssessmentResult(answers, results) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        answers,
        topCareerId: results[0]?.career?.id || null,
        topMatchPercent: results[0]?.matchPercent || 0,
        savedAt: new Date().toISOString(),
      })
    );
  } catch {
    // Ignore storage errors (e.g., private browsing quota)
  }
}

export function loadSavedAssessment() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function clearSavedAssessment() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
