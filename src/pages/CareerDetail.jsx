import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Map,
  TrendingUp,
  Wrench,
  Globe,
  Sparkles,
} from 'lucide-react';
import { CAREERS, CAREER_MAP } from '../data/careers';
import { CareerIcon } from '../components/CareerIcon';
import { RoadmapTimeline } from '../components/RoadmapTimeline';

export function CareerDetail() {
  const { careerId } = useParams();
  const career = CAREER_MAP[careerId];

  if (!career) {
    return (
      <section className="section container" style={{ textAlign: 'center' }}>
        <div className="empty-state" style={{ maxWidth: '580px', margin: '0 auto' }}>
          <div className="empty-state-icon">
            <Map size={26} />
          </div>
          <h2 style={{ marginBottom: '10px' }}>Career Not Found</h2>
          <p>
            We couldn’t find a career guide for that link. Browse all 6 available
            career paths instead.
          </p>
          <Link to="/careers" className="btn btn-primary">
            Explore All Careers
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    );
  }

  const otherCareers = CAREERS.filter((c) => c.id !== career.id).slice(0, 3);

  return (
    <div className={`animate-fade-in accent-${career.accent}`}>
      {/* Hero Banner */}
      <section className="detail-hero">
        <div className="container">
          <Link to="/careers" className="back-link">
            <ArrowLeft size={16} />
            Back to Explore Careers
          </Link>

          <div className="detail-hero-grid">
            <div>
              <div className="detail-title-row">
                <div className="detail-icon-lg">
                  <CareerIcon name={career.icon} size={32} />
                </div>
                <div>
                  <span className="badge badge-purple" style={{ marginBottom: '6px' }}>
                    {career.category}
                  </span>
                  <h1>{career.title}</h1>
                </div>
              </div>

              <p className="detail-tagline">{career.description}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a href="#learning-roadmap" className="btn btn-primary">
                  <Map size={17} />
                  Jump to Learning Roadmap
                </a>
                <Link to="/assessment" className="btn btn-secondary">
                  <Sparkles size={17} />
                  Check Your Match Score
                </Link>
              </div>
            </div>

            <div className="detail-facts-card">
              <div className="fact-item">
                <div className="fact-icon">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <div className="fact-label">Typical Salary Range</div>
                  <div className="fact-value">{career.salaryRange}</div>
                </div>
              </div>

              <div className="fact-item">
                <div className="fact-icon">
                  <Briefcase size={18} />
                </div>
                <div>
                  <div className="fact-label">Job Growth Outlook</div>
                  <div className="fact-value">{career.growthOutlook}</div>
                </div>
              </div>

              <div className="fact-item">
                <div className="fact-icon">
                  <Globe size={18} />
                </div>
                <div>
                  <div className="fact-label">Work Environment</div>
                  <div className="fact-value">{career.workStyle}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Details Content */}
      <section className="section">
        <div className="container">
          <div className="detail-layout">
            {/* Educational Qualifications */}
            <article className="detail-card">
              <div className="detail-card-head">
                <div className="detail-card-icon">
                  <GraduationCap size={22} />
                </div>
                <h2>Educational Qualifications</h2>
              </div>
              <ul className="detail-checklist">
                {career.qualifications.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Day-to-Day Responsibilities */}
            <article className="detail-card">
              <div className="detail-card-head">
                <div className="detail-card-icon">
                  <Briefcase size={22} />
                </div>
                <h2>What You’ll Do Day-to-Day</h2>
              </div>
              <ul className="detail-checklist">
                {career.dailyWork.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={17} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Required Skills & Tools */}
            <article className="detail-card full-width">
              <div className="detail-card-head">
                <div className="detail-card-icon">
                  <Wrench size={22} />
                </div>
                <h2>Required Skills &amp; Popular Tools</h2>
              </div>

              <div className="skills-grid-tags">
                {career.skills.map((skill) => (
                  <span key={skill} className="skill-tag-lg">
                    {skill}
                  </span>
                ))}
              </div>

              <div>
                <div
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: 'var(--color-text-muted)',
                    marginBottom: '10px',
                  }}
                >
                  Common Industry Tools
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {career.tools.map((tool) => (
                    <span key={tool} className="tool-tag">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            {/* Step-by-Step Learning Roadmap */}
            <article id="learning-roadmap" className="detail-card full-width">
              <div className="detail-card-head">
                <div className="detail-card-icon">
                  <Map size={22} />
                </div>
                <h2>12-Month Learning Roadmap</h2>
              </div>
              <p
                style={{
                  color: 'var(--color-text-secondary)',
                  marginBottom: '26px',
                  fontSize: '0.96rem',
                }}
              >
                Follow these 5 beginner-friendly stages at your own pace alongside
                college classes to become internship- and job-ready.
              </p>

              <RoadmapTimeline roadmap={career.roadmap} />
            </article>

            {/* Recommended Learning Resources */}
            <article className="detail-card full-width">
              <div className="detail-card-head">
                <div className="detail-card-icon">
                  <BookOpen size={22} />
                </div>
                <h2>Starter Learning Resources</h2>
              </div>
              <div className="resources-grid">
                {career.recommendedResources.map((res) => (
                  <div key={res.title} className="resource-card">
                    <span className="badge badge-blue">{res.type}</span>
                    <h4>{res.title}</h4>
                    <p>Search this resource name online to start learning free or low-cost.</p>
                  </div>
                ))}
              </div>
            </article>
          </div>

          {/* Explore Other Paths */}
          <div className="detail-card" style={{ marginTop: '8px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '20px',
              }}
            >
              <h2>Explore Other Career Paths</h2>
              <Link to="/careers" className="btn btn-ghost btn-sm">
                View All 6
                <ArrowRight size={15} />
              </Link>
            </div>
            <div className="other-careers-grid">
              {otherCareers.map((other) => (
                <Link
                  key={other.id}
                  to={`/careers/${other.id}`}
                  className={`other-career-link accent-${other.accent}`}
                >
                  <div className="career-icon-box" style={{ width: '40px', height: '40px' }}>
                    <CareerIcon name={other.icon} size={20} />
                  </div>
                  <div>
                    <strong>{other.title}</strong>
                    <span>{other.category}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
