import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import TimelineSection from './components/TimelineSection';
import FolderCardsSection from './components/FolderCardsSection';
import LightTransitionSection from './components/LightTransitionSection';
import PortfolioSection from './components/PortfolioSection';
import PhotoCollageSection from './components/PhotoCollageSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [activeTab, setActiveTab] = useState('projects');
  const [isLightNav, setIsLightNav] = useState(false);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectFolder = (tabId) => {
    setActiveTab(tabId);
    scrollToSection('portfolio');
  };

  useEffect(() => {
    const handleScroll = () => {
      const portfolioEl = document.getElementById('portfolio');
      const contactEl = document.getElementById('contact');
      const aboutEl = document.getElementById('about');

      const scrollMid = window.scrollY + window.innerHeight * 0.35;

      if (portfolioEl) {
        const lightThreshold = portfolioEl.offsetTop - 90;
        setIsLightNav(window.scrollY >= lightThreshold);
      }

      if (contactEl && scrollMid >= contactEl.offsetTop) {
        setActiveSection('contact');
      } else if (portfolioEl && scrollMid >= portfolioEl.offsetTop) {
        setActiveSection('portfolio');
      } else if (aboutEl && scrollMid >= aboutEl.offsetTop) {
        setActiveSection('about');
      } else {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen w-full overflow-x-hidden bg-[#080c14]">
      <Navbar
        activeSection={activeSection}
        isLight={isLightNav}
        onNavigate={scrollToSection}
      />

      <main>
        <HeroSection onScrollNext={() => scrollToSection('about')} />

        {/* Dark Topographic Section */}
        <div className="bg-topo-dark">
          <AboutSection onViewProjects={() => handleSelectFolder('projects')} />
          <TimelineSection />
          <FolderCardsSection onSelectTab={handleSelectFolder} />
        </div>

        {/* Big Typography Wipe Transition */}
        <LightTransitionSection />

        {/* Light Topographic Section */}
        <PortfolioSection activeTab={activeTab} onChangeTab={setActiveTab} />
        <PhotoCollageSection
          onGoToContact={() => {
            setActiveSection('contact');
            scrollToSection('contact');
          }}
        />
        <ContactSection />
      </main>
      </div>
    </MotionConfig>
  );
}
