import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  Compass,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Send,
} from 'lucide-react';

const FAQS = [
  {
    q: 'Does this portal require any paid API or account registration?',
    a: 'No! Everything runs 100% locally in your web browser using React and a transparent rule-based scoring engine. There are zero subscriptions, logins, or paid API keys required.',
  },
  {
    q: 'How does the Career Recommendation Engine calculate my match score?',
    a: 'Each option in the 12-question assessment assigns weighted points (1 to 3) to the careers that align best with that interest, subject, skill, or work style. We then normalize your earned score against the maximum possible score for each career to display a fair percentage match.',
  },
  {
    q: 'What if I am still unsure after taking the assessment?',
    a: 'Treat the results as a helpful starting point rather than a rigid rule. Check out your Top 3 matches, compare their day-to-day tasks and learning roadmaps, and try a free beginner tutorial from each to see what feels most fun.',
  },
  {
    q: 'Can I retake the questionnaire whenever my interests change?',
    a: 'Yes. Open the Career Assessment page and click “Retake Assessment” at any time to clear your previous answers and generate a fresh recommendation report.',
  },
  {
    q: 'Is my data saved anywhere online?',
    a: 'No. Your assessment answers are only stored in your browser’s localStorage so you can revisit your results easily on the same device. Nothing is sent to an external server.',
  },
];

export function About() {
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'General Feedback',
    message: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      errors.message = 'Please enter a message of at least 10 characters.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setSubmitted(true);
  };

  const handleResetForm = () => {
    setFormData({
      name: '',
      email: '',
      topic: 'General Feedback',
      message: '',
    });
    setFormErrors({});
    setSubmitted(false);
  };

  return (
    <div className="animate-fade-in">
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">
            <Compass size={14} />
            About This Portal
          </span>
          <h1>Built to Help Students Choose With Confidence</h1>
          <p>
            Career Guidance Portal makes career exploration simple, structured, and
            accessible for college students deciding what skills to learn next.
          </p>
        </div>
      </section>

      {/* Mission Pillars */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div className="about-feature-card">
              <div className="about-feature-icon">
                <Compass size={24} />
              </div>
              <h3>Clear Career Direction</h3>
              <p>
                Explore 6 high-growth paths with honest descriptions, educational
                qualifications, realistic salary ranges, and daily responsibilities.
              </p>
            </div>

            <div className="about-feature-card">
              <div className="about-feature-icon">
                <Sparkles size={24} />
              </div>
              <h3>Explainable Recommendations</h3>
              <p>
                Instead of a black-box score, our rule-based engine highlights the exact
                interests and strengths that connected you to each career.
              </p>
            </div>

            <div className="about-feature-card">
              <div className="about-feature-icon">
                <ShieldCheck size={24} />
              </div>
              <h3>Free &amp; Privacy-First</h3>
              <p>
                No accounts, no paid AI APIs, and no tracking. Your responses remain
                completely inside your browser and load fast on both laptop and mobile.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rule-Based Scoring Explainer */}
      <section className="section section-alt">
        <div className="container">
          <div className="engine-explainer">
            <div>
              <span className="eyebrow" style={{ marginBottom: '14px' }}>
                Transparent Logic
              </span>
              <h2>How Our Rule-Based System Works</h2>
              <p>
                You don’t need expensive AI APIs to give thoughtful, reliable student
                career guidance. Our recommendation algorithm uses clear weighted rules
                defined right in the portal’s source code.
              </p>
              <Link to="/assessment" className="btn btn-primary">
                Try the Assessment
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="engine-steps">
              <div className="engine-step-item">
                <span className="engine-step-num">1</span>
                <div>
                  <strong>Weighted Choice Mapping</strong>
                  <span>
                    Every answer option adds 1–3 points to matching careers across
                    interests, favourite subjects, skills, and work style.
                  </span>
                </div>
              </div>
              <div className="engine-step-item">
                <span className="engine-step-num">2</span>
                <div>
                  <strong>Fair Percentage Normalization</strong>
                  <span>
                    Raw points are divided by each career’s maximum possible score so no
                    career has an unfair advantage.
                  </span>
                </div>
              </div>
              <div className="engine-step-item">
                <span className="engine-step-num">3</span>
                <div>
                  <strong>Ranked Match &amp; Reasons</strong>
                  <span>
                    Results are sorted highest-to-lowest with top answer highlights so
                    you immediately understand your recommendation.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + Student Feedback Form */}
      <section className="section">
        <div className="container faq-contact-grid">
          <div>
            <span className="eyebrow" style={{ marginBottom: '14px' }}>
              FAQ
            </span>
            <h2 style={{ fontSize: '1.9rem', marginBottom: '22px' }}>
              Frequently Asked Questions
            </h2>

            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="faq-item">
                    <button
                      type="button"
                      className={`faq-trigger ${isOpen ? 'open' : ''}`}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={19} />
                    </button>
                    {isOpen && <div className="faq-answer">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="contact-card">
            <h3>Suggest a Career or Share Feedback</h3>
            <p>
              Have a career path you’d like added or feedback about the assessment? Send
              us a note below (demo client-side form).
            </p>

            {submitted ? (
              <div className="form-success-box" role="status">
                <div className="form-success-icon">
                  <CheckCircle2 size={24} />
                </div>
                <h4>Thanks, {formData.name}!</h4>
                <p>
                  Your message about <strong>{formData.topic}</strong> has been recorded
                  locally in this demo session. We appreciate your feedback!
                </p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleResetForm}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="e.g., Priya Sharma"
                    value={formData.name}
                    onChange={handleChange}
                    aria-invalid={Boolean(formErrors.name)}
                  />
                  {formErrors.name && <div className="form-error">{formErrors.name}</div>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="form-control"
                    placeholder="you@college.edu"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(formErrors.email)}
                  />
                  {formErrors.email && <div className="form-error">{formErrors.email}</div>}
                </div>

                <div className="form-group">
                  <label htmlFor="contact-topic">Topic</label>
                  <select
                    id="contact-topic"
                    name="topic"
                    className="form-control"
                    value={formData.topic}
                    onChange={handleChange}
                  >
                    <option value="General Feedback">General Feedback</option>
                    <option value="Suggest a Career Path">Suggest a Career Path</option>
                    <option value="Roadmap Question">Roadmap Question</option>
                    <option value="Report an Issue">Report an Issue</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-control"
                    placeholder="Share your thoughts or suggest a new career..."
                    value={formData.message}
                    onChange={handleChange}
                    aria-invalid={Boolean(formErrors.message)}
                  />
                  {formErrors.message && (
                    <div className="form-error">{formErrors.message}</div>
                  )}
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                  <Send size={16} />
                  Submit Feedback
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
