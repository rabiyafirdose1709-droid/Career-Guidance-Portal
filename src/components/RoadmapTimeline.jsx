import React from 'react';
import { Clock } from 'lucide-react';

export function RoadmapTimeline({ roadmap }) {
  return (
    <div className="roadmap-timeline">
      {roadmap.map((step) => (
        <div key={step.stage} className="roadmap-step">
          <span className="roadmap-dot" aria-hidden="true" />
          <div className="roadmap-step-top">
            <span className="badge badge-purple">{step.stage}</span>
            <span className="badge badge-blue">
              <Clock size={12} />
              {step.duration}
            </span>
          </div>
          <h3>{step.title}</h3>
          <p>{step.description}</p>
          <div className="roadmap-topics">
            {step.topics.map((topic) => (
              <span key={topic} className="roadmap-topic-chip">
                {topic}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
