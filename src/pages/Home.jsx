import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Map,
  Sparkles,
  Search,
} from 'lucide-react';
import { CAREERS, CAREER_MAP } from '../data/careers';
import { ASSESSMENT_QUESTIONS } from '../data/questions';
import {
  calculateRecommendations,
  loadSavedAssessment,
} from '../utils/recommendationEngine';
import { CareerCard } from '../components/CareerCard';

const PREVIEW_MATCHES = [
  { name: 'Software Developer', score: 88 },
  { name: 'Data Scientist', score: 74 },
  { name: 'Cybersecurity Analyst', score: 66 },
];

export function Home() {
  const saved = useMemo(() => loadSavedAssessment(), []);

  const matchMap = useMemo(() => {
    if (!saved?.answers) return {};
    const ranked = calculateRecommendations(saved.answers);
    return Object.fromEntries(ranked.map((r) => [r.career.id, r.matchPercent]));
  }, [saved]);

  const savedTopCareer = saved?.topCareerId ? CAREER_MAP[saved.topCareerId] : null;

  return (
    <div className="animate-fade-in">
      {/* Welcome / Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-badge">
              <span className="eyebrow">
                <Sparkles size={14} />
                Free Career Planning for College Students
              </span>
            </div>

            <h1>
              Welcome to the{' '}
              <span className="gradient-text">Career Guidance Portal</span>
            </h1>

            <p className="hero-lead">
              Unsure which career fits your degree, strengths, and interests? Take our
              guided student assessment to receive instant rule-based career
              recommendations, explore required skills, and follow step-by-step
              learning roadmaps.
            </p>

            <div className="hero-actions">
              <Link to="/assessment" className="btn btn-primary btn-lg">
                Start Assessment
                <ArrowRight size={18} />
              </Link>
              <Link to="/careers" className="btn btn-secondary btn-lg">
                <Search size={18} />
                Explore Careers
              </Link>
            </div>

            <div className="hero-highlights">
              <span className="hero-highlight-item">
                <CheckCircle2 size={17} />
                Takes 3 minutes
              </span>
              <span className="hero-highlight-item">
                <CheckCircle2 size={17} />
                No account or paid API
              </span>
              <span className="hero-highlight-item">
                <CheckCircle2 size={17} />
                Actionable 12-month roadmaps
              </span>
            </div>

            {savedTopCareer && (
              <div className="resume-banner">
                <span>
                  Your last top match: <strong>{savedTopCareer.title}</strong> (
                  {saved.topMatchPercent}%)
                </span>
                <Link to="/assessment?view=results">View Results</Link>
              </div>
            )}
          </div>

          <div className="hero-visual" aria-label="Sample career match preview">
            <div className="hero-card-main">
              <div className="hero-card-header">
                <div>
                  <div className="hero-card-title">Personalized Match Report</div>
                  <div className="hero-card-sub">Rule-based student score preview</div>
                </div>
                <span className="badge badge-purple">Instant</span>
              </div>

              <div className="hero-match-list">
                {PREVIEW_MATCHES.map((item) => (
                  <div key={item.name} className="hero-match-row">
                    <div className="hero-match-top">
                      <span>{item.name}</span>
                      <span>{item.score}%</span>
                    </div>
                    <div className="hero-bar-track">
                      <div
                        className="hero-bar-fill"
                        style={{ width: `${item.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="hero-card-footer">
                <span>Based on Interests, Subjects &amp; Skills</span>
                <strong style={{ color: 'var(--color-blue-700)' }}>6 Paths</strong>
              </div>
            </div>

            <div className="hero-floating-chip">
              <Compass size={18} />
              <span>Tailored roadmaps included</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats */}
      <div className="container">
        <div className="stats-strip">
          <div className="stat-card">
            <div className="stat-value gradient-text">{CAREERS.length}</div>
            <div className="stat-label">In-Demand Career Paths</div>
          </div>
          <div className="stat-card">
            <div className="stat-value gradient-text">{ASSESSMENT_QUESTIONS.length}</div>
            <div className="stat-label">Assessment Questions</div>
          </div>
          <div className="stat-card">
            <div className="stat-value gradient-text">30+</div>
            <div className="stat-label">Roadmap Learning Stages</div>
          </div>
          <div className="stat-card">
            <div className="stat-value gradient-text">100%</div>
            <div className="stat-label">Free &amp; Browser-Based</div>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Simple 3-Step Process</span>
            <h2>How Your Career Discovery Works</h2>
            <p>
              Built specifically for college students who want clarity without
              overwhelming jargon or complicated sign-ups.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <span className="step-number">01</span>
              <div className="step-icon">
                <ClipboardCheck size={24} />
              </div>
              <h3>Answer Guided Questions</h3>
              <p>
                Tell us about your interests, favourite college subjects, natural
                skills, and preferred work style across 12 quick questions.
              </p>
            </div>

            <div className="step-card">
              <span className="step-number">02</span>
              <div className="step-icon">
                <Sparkles size={24} />
              </div>
              <h3>Get Instant Recommendations</h3>
              <p>
                Our transparent rule-based scoring engine ranks all 6 careers and
                explains exactly which of your answers boosted each match.
              </p>
            </div>

            <div className="step-card">
              <span className="step-number">03</span>
              <div className="step-icon">
                <Map size={24} />
              </div>
              <h3>Follow Your Roadmap</h3>
              <p>
                Open any career guide to review qualifications, required skills,
                industry tools, and a 5-phase learning roadmap.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Careers Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Explore Careers</span>
            <h2>6 Top Career Paths for Students</h2>
            <p>
              Compare descriptions, required skills, salary ranges, and step-by-step
              learning roadmaps across technology, data, security, design, engineering,
              and business.
            </p>
          </div>

          <div className="careers-grid">
            {CAREERS.map((career) => (
              <CareerCard
                key={career.id}
                career={career}
                matchPercent={
                  matchMap[career.id] !== undefined ? matchMap[career.id] : null
                }
              />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '36px' }}>
            <Link to="/careers" className="btn btn-secondary btn-lg">
              Search &amp; Filter All Careers
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="section">
        <div className="container">
          <div className="cta-banner">
            <h2>Ready to Discover Your Best-Fit Career?</h2>
            <p>
              It only takes a few minutes to uncover strengths you might not have
              connected yet—and get a clear plan for what to learn next semester.
            </p>
            <div className="cta-banner-actions">
              <Link to="/assessment" className="btn btn-white btn-lg">
                Start Assessment Now
                <ArrowRight size={18} />
              </Link>
              <Link to="/about" className="btn cta-outline-white btn-lg">
                Learn How Scoring Works
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
