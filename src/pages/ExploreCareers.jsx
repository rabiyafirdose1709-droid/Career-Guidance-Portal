import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, Sparkles, ArrowRight } from 'lucide-react';
import { CAREERS, CAREER_CATEGORIES } from '../data/careers';
import {
  calculateRecommendations,
  loadSavedAssessment,
} from '../utils/recommendationEngine';
import { CareerCard } from '../components/CareerCard';

export function ExploreCareers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // If the student already completed the assessment, show their match % badges
  const matchMap = useMemo(() => {
    const saved = loadSavedAssessment();
    if (!saved?.answers) return {};
    const ranked = calculateRecommendations(saved.answers);
    return Object.fromEntries(ranked.map((r) => [r.career.id, r.matchPercent]));
  }, []);

  const filteredCareers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = CAREERS.filter((career) => {
      const matchesCategory =
        selectedCategory === 'All' || career.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        career.title,
        career.category,
        career.tagline,
        career.description,
        ...career.skills,
        ...career.tools,
        ...career.qualifications,
        ...career.keywords,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });

    if (!query) return matches;

    // Sort search results so title/category matches always appear first
    const getRelevanceScore = (career) => {
      let score = 0;
      if (career.title.toLowerCase().includes(query)) score += 100;
      if (career.category.toLowerCase().includes(query)) score += 50;
      if (career.keywords.some((k) => k.toLowerCase().includes(query))) score += 30;
      if (career.skills.some((s) => s.toLowerCase().includes(query))) score += 20;
      if (career.tools.some((t) => t.toLowerCase().includes(query))) score += 15;
      return score;
    };

    return [...matches].sort((a, b) => getRelevanceScore(b) - getRelevanceScore(a));
  }, [searchQuery, selectedCategory]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <div className="animate-fade-in">
      <section className="page-hero" style={{ paddingBottom: '68px' }}>
        <div className="container">
          <span className="eyebrow">
            <Search size={14} />
            Career Library
          </span>
          <h1>Explore Careers</h1>
          <p>
            Search by career name, skill, subject, or tool—then dive into detailed
            qualifications, required skills, and 5-phase learning roadmaps.
          </p>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: '80px' }}>
        {/* Search & Category Toolbar */}
        <div className="careers-toolbar">
          <div className="search-row">
            <div className="search-input-wrap">
              <Search size={19} className="search-icon" aria-hidden="true" />
              <input
                type="search"
                className="search-input"
                placeholder="Search careers, skills, or tools (e.g., Python, Design, Security, CAD, Excel)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search careers"
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <Link to="/assessment" className="btn btn-primary">
              <Sparkles size={16} />
              Take Assessment
            </Link>
          </div>

          <div className="filter-row">
            <div className="category-pills" role="tablist" aria-label="Filter by category">
              {CAREER_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  className={`category-pill ${
                    selectedCategory === category ? 'active' : ''
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="results-count">
              Showing {filteredCareers.length} of {CAREERS.length} careers
            </div>
          </div>
        </div>

        {/* Career Results Grid */}
        {filteredCareers.length > 0 ? (
          <div className="careers-grid">
            {filteredCareers.map((career) => (
              <CareerCard
                key={career.id}
                career={career}
                matchPercent={
                  matchMap[career.id] !== undefined ? matchMap[career.id] : null
                }
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Search size={26} />
            </div>
            <h3>No careers matched “{searchQuery}”</h3>
            <p>
              Try searching a broader keyword like “Python”, “Data”, “Security”,
              “Design”, “Engineering”, or “Business”.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="btn btn-primary"
            >
              Reset Search &amp; Filters
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
