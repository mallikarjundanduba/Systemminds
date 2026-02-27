import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import AICoachingSection from './components/AICoachingSection';
import LMSSection from './components/LMSSection';
import Footer from './components/Footer';
import './index.css'; // Ensure Tailwind styles are loaded

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <AICoachingSection />
      <LMSSection />
      <Services />
      <Footer />
    </>
  );
};

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* Add more routes for generic pages if needed, e.g. Login, Dashboard */}
      </Routes>
    </Router>
  );
}

export default App;
