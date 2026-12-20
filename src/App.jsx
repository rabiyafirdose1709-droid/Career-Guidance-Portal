import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { MobileAppBridge } from './components/MobileAppBridge';
import { Home } from './pages/Home';
import { Assessment } from './pages/Assessment';
import { ExploreCareers } from './pages/ExploreCareers';
import { CareerDetail } from './pages/CareerDetail';
import { About } from './pages/About';

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <MobileAppBridge />
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/careers" element={<ExploreCareers />} />
            <Route path="/careers/:careerId" element={<CareerDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
