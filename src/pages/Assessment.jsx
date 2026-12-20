import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { ASSESSMENT_QUESTIONS, ASSESSMENT_SECTIONS } from '../data/questions';
import {
  calculateRecommendations,
  clearSavedAssessment,
  getMatchLabel,
  loadSavedAssessment,
  saveAssessmentResult,
} from '../utils/recommendationEngine';
import { CareerIcon } from '../components/CareerIcon';

export function Assessment() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Allow users arriving via "View Results" on the homepage to restore saved results
  useEffect(() => {
    const view = searchParams.get('view');
    if (view === 'results') {
      const saved = loadSavedAssessment();
      if (saved?.answers && Object.keys(saved.answers).length > 0) {
        setAnswers(saved.answers);
        setShowResults(true);
      }
    }
  }, [searchParams]);

  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const currentQuestion = ASSESSMENT_QUESTIONS[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / totalQuestions) * 100);
  const isLastQuestion = currentIndex === totalQuestions - 1;

  const results = useMemo(() => {
    if (!showResults) return [];
    return calculateRecommendations(answers);
  }, [showResults, answers]);

  const handleSelectOption = (questionId, optionId) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
    setErrorMsg('');
  };

  const handleNext = () => {
    if (!answers[currentQuestion.id]) {
      setErrorMsg('Please select an answer before moving to the next question.');
      return;
    }

    if (isLastQuestion) {
      handleSubmit();
      return;
    }

    setErrorMsg('');
    setCurrentIndex((prev) => Math.min(prev + 1, totalQuestions - 1));
  };

  const handlePrev = () => {
    setErrorMsg('');
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleJump = (index) => {
    setErrorMsg('');
    setCurrentIndex(index);
  };

  const handleSubmit = () => {
    const firstUnanswered = ASSESSMENT_QUESTIONS.findIndex((q) => !answers[q.id]);
    if (firstUnanswered !== -1) {
      setCurrentIndex(firstUnanswered);
      setErrorMsg(
        `Please answer Question ${firstUnanswered + 1} so we can calculate your most accurate career match.`
      );
      return;
    }

    const computed = calculateRecommendations(answers);
    saveAssessmentResult(answers, computed);
    setErrorMsg('');
    setShowResults(true);
    setSearchParams({ view: 'results' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetake = () => {
    clearSavedAssessment();
    setAnswers({});
    setCurrentIndex(0);
    setShowResults(false);
    setErrorMsg('');
    setSearchParams({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Compute completion state per section pill
  const getSectionState = (sectionName) => {
    const qs = ASSESSMENT_QUESTIONS.filter((q) => q.section === sectionName);
    const allAnswered = qs.every((q) => Boolean(answers[q.id]));
    if (currentQuestion.section === sectionName) return 'active';
    if (allAnswered) return 'completed';
    return '';
  };

  if (showResults && results.length > 0) {
    const topMatch = results[0];
    const topThree = results.slice(0, 3);

    return (
      <div className="animate-fade-in">
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow">
              <Sparkles size={14} />
              Assessment Complete
            </span>
            <h1>Your Personalized Career Recommendations</h1>
            <p>
              Based on your answers about interests, favourite subjects, skills, and
              work style, our rule-based engine ranked all 6 career paths for you.
            </p>
          </div>
        </section>

        <section className="container results-wrapper">
          {/* Top Recommendation Banner */}
          <div className="results-top-card">
            <div>
              <div className="results-top-eyebrow">
                <Award size={15} />
                #1 Top Career Match · {getMatchLabel(topMatch.matchPercent)}
              </div>
              <h2>{topMatch.career.title}</h2>
              <p>{topMatch.career.description}</p>
              <div className="results-top-actions">
                <Link
                  to={`/careers/${topMatch.career.id}`}
                  className="btn btn-white"
                >
                  View Full Guide &amp; Roadmap
                  <ArrowRight size={17} />
                </Link>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="btn cta-outline-white"
                >
                  <RotateCcw size={16} />
                  Retake Assessment
                </button>
              </div>
            </div>

            <div className="score-circle-box">
              <div className="score-big">{topMatch.matchPercent}%</div>
              <div className="score-sub">Compatibility Score</div>
              <div
                style={{
                  marginTop: '10px',
                  fontSize: '0.82rem',
                  color: 'rgba(255,255,255,0.82)',
                }}
              >
                {topMatch.rawScore} / {topMatch.maxScore} rule points
              </div>
            </div>
          </div>

          {/* Top 3 Detailed Cards */}
          <div className="results-section-title">
            <h3>Your Top 3 Recommended Careers</h3>
            <Link to="/careers" className="btn btn-secondary btn-sm">
              <BookOpen size={15} />
              Explore All 6 Careers
            </Link>
          </div>

          <div className="recommendations-grid">
            {topThree.map((item, idx) => (
              <article
                key={item.career.id}
                className={`rec-card accent-${item.career.accent}`}
              >
                <div className="rec-rank-row">
                  <span className="rec-rank">#{idx + 1} Match</span>
                  <span className="rec-match-num">{item.matchPercent}%</span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    marginBottom: '10px',
                  }}
                >
                  <div className="career-icon-box" style={{ width: '44px', height: '44px' }}>
                    <CareerIcon name={item.career.icon} size={22} />
                  </div>
                  <div>
                    <h4 style={{ marginBottom: 0 }}>{item.career.title}</h4>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                      {item.career.category}
                    </span>
                  </div>
                </div>

                <p>{item.career.tagline}</p>

                <div className="rec-bar-track">
                  <div
                    className="rec-bar-fill"
                    style={{ width: `${item.matchPercent}%` }}
                  />
                </div>

                <div className="rec-reasons">
                  <div className="rec-reasons-title">Why this matches you</div>
                  {item.topReasons.length > 0 ? (
                    <ul>
                      {item.topReasons.map((reason, rIdx) => (
                        <li key={rIdx}>
                          <CheckCircle2 size={14} />
                          <span>{reason.text}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ fontSize: '0.84rem', margin: 0 }}>
                      Balanced alignment across your selected preferences.
                    </p>
                  )}
                </div>

                <Link
                  to={`/careers/${item.career.id}`}
                  className="btn btn-primary btn-sm"
                  style={{ width: '100%' }}
                >
                  Open Roadmap
                  <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>

          {/* Complete 6-Career Breakdown */}
          <div className="breakdown-card">
            <h3>Full Match Score Breakdown</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.94rem', marginTop: '4px' }}>
              Compare how your answers scored across every career in the portal.
            </p>

            <div className="breakdown-list">
              {results.map((item) => (
                <div
                  key={item.career.id}
                  className={`breakdown-row accent-${item.career.accent}`}
                >
                  <div className="breakdown-name">{item.career.title}</div>
                  <div className="rec-bar-track" style={{ marginBottom: 0 }}>
                    <div
                      className="rec-bar-fill"
                      style={{ width: `${item.matchPercent}%` }}
                    />
                  </div>
                  <div className="breakdown-percent">{item.matchPercent}%</div>
                  <Link
                    to={`/careers/${item.career.id}`}
                    className="btn btn-ghost btn-sm"
                  >
                    View Career
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            <Sparkles size={14} />
            Interactive Questionnaire
          </span>
          <h1>Student Career Assessment</h1>
          <p>
            Answer {totalQuestions} quick questions covering your interests, favourite
            subjects, skills, and work style. Your answers stay private in your browser.
          </p>
        </div>
      </section>

      <section className="container assessment-wrapper">
        {/* Progress Indicator */}
        <div className="progress-card">
          <div className="progress-top">
            <div className="progress-meta">
              <span>
                Question {currentIndex + 1} of {totalQuestions}
              </span>
              <span>•</span>
              <span>{answeredCount} answered</span>
            </div>
            <span className="progress-percent">{progressPercent}% Complete</span>
          </div>

          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Assessment completion progress"
          >
            <div
              className="progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="section-pills">
            {ASSESSMENT_SECTIONS.map((sec) => (
              <span key={sec} className={`section-pill ${getSectionState(sec)}`}>
                {sec}
              </span>
            ))}
          </div>
        </div>

        {/* Current Question Card */}
        <div className="question-card" key={currentQuestion.id}>
          <div className="question-section-label">
            Section: {currentQuestion.section}
          </div>
          <h2>{currentQuestion.prompt}</h2>
          <p className="question-helper">{currentQuestion.helper}</p>

          <div className="options-list" role="radiogroup" aria-label={currentQuestion.prompt}>
            {currentQuestion.options.map((option) => {
              const isSelected = answers[currentQuestion.id] === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`option-btn ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelectOption(currentQuestion.id, option.id)}
                >
                  <span className="option-radio" aria-hidden="true">
                    {isSelected && <Check size={13} strokeWidth={3} />}
                  </span>
                  <span>{option.label}</span>
                </button>
              );
            })}
          </div>

          {errorMsg && (
            <div className="validation-msg" role="alert">
              {errorMsg}
            </div>
          )}

          <div className="quiz-nav-actions">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="btn btn-ghost"
            >
              <ArrowLeft size={17} />
              Previous
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="btn btn-primary"
            >
              {isLastQuestion ? 'See My Career Matches' : 'Next Question'}
              <ArrowRight size={17} />
            </button>
          </div>
        </div>

        {/* Quick-jump question numbers */}
        <div className="question-dots" aria-label="Jump to question">
          {ASSESSMENT_QUESTIONS.map((q, idx) => {
            const isCurrent = idx === currentIndex;
            const isAnswered = Boolean(answers[q.id]);
            return (
              <button
                key={q.id}
                type="button"
                className={`q-dot ${isCurrent ? 'current' : isAnswered ? 'answered' : ''}`}
                onClick={() => handleJump(idx)}
                aria-label={`Go to question ${idx + 1}${isAnswered ? ' (answered)' : ''}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
