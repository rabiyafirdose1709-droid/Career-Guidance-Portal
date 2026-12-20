import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, GraduationCap, TrendingUp } from 'lucide-react';
import { CareerIcon } from './CareerIcon';

export function CareerCard({ career, matchPercent = null }) {
  const shortSkills = career.skills.slice(0, 3);

  return (
    <article className={`career-card accent-${career.accent}`}>
      <div className="career-card-head">
        <div className="career-icon-box">
          <CareerIcon name={career.icon} size={26} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
          <span className="badge badge-neutral">{career.category}</span>
          {matchPercent !== null && (
            <span className="badge badge-purple">{matchPercent}% Match</span>
          )}
        </div>
      </div>

      <h3>{career.title}</h3>
      <p className="career-tagline">{career.tagline}</p>

      <div className="career-skills-preview" aria-label="Key required skills">
        {shortSkills.map((skill) => (
          <span key={skill} className="skill-chip">
            {skill.length > 26 ? `${skill.split('(')[0].trim()}` : skill}
          </span>
        ))}
      </div>

      <div className="career-meta-row">
        <span className="career-meta-item" title="Typical salary range">
          <TrendingUp size={15} />
          {career.salaryRange.split(' /')[0]}
        </span>
        <span className="career-meta-item" title="Roadmap stages">
          <GraduationCap size={15} />
          {career.roadmap.length}-Step Roadmap
        </span>
      </div>

      <div className="career-card-actions">
        <Link to={`/careers/${career.id}`} className="btn btn-primary btn-sm">
          View Details &amp; Roadmap
          <ArrowRight size={15} />
        </Link>
      </div>
    </article>
  );
}
