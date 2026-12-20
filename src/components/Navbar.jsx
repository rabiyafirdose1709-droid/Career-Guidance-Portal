import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Compass, Menu, X, ArrowRight } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/assessment', label: 'Career Assessment' },
  { to: '/careers', label: 'Explore Careers' },
  { to: '/about', label: 'About' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close mobile menu when navigating to a new route
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Add subtle shadow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu if resized to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 820) setMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="brand-link" aria-label="Career Guidance Portal Home">
          <span className="brand-icon">
            <Compass size={22} />
          </span>
          <span>
            Career Guidance Portal
            <span className="brand-text-sub">For College Students</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-cta-desktop">
          <Link to="/assessment" className="btn btn-primary btn-sm">
            Start Assessment
            <ArrowRight size={16} />
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}
        <Link
          to="/assessment"
          className="btn btn-primary"
          onClick={() => setMenuOpen(false)}
        >
          Start Assessment
          <ArrowRight size={16} />
        </Link>
      </div>
    </header>
  );
}
