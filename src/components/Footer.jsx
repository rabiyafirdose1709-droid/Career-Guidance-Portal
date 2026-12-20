import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { CAREERS } from '../data/careers';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand-link">
              <span className="brand-icon">
                <Compass size={22} />
              </span>
              <span>
                Career Guidance Portal
                <span className="brand-text-sub">Student Career Hub</span>
              </span>
            </Link>
            <p>
              Empowering college students to discover high-potential careers using a
              free, transparent, rule-based assessment and structured learning roadmaps.
            </p>
          </div>

          <div>
            <h4>Navigation</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/assessment">Career Assessment</Link>
              </li>
              <li>
                <Link to="/careers">Explore Careers</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4>Career Paths</h4>
            <ul className="footer-links">
              {CAREERS.map((career) => (
                <li key={career.id}>
                  <Link to={`/careers/${career.id}`}>{career.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>100% Free &amp; Private</h4>
            <div className="footer-note">
              No sign-up, no paid APIs, and no personal data sent to external servers.
              Your assessment runs right inside your browser and saves locally for
              convenience.
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Career Guidance Portal. Built for college students.</span>
          <span>Powered by React &amp; Rule-Based Recommendations</span>
        </div>
      </div>
    </footer>
  );
}
