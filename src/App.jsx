import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import WhyHumanAgencySection from './components/WhyHumanAgencySection';
import ServicesSection from './components/ServicesSection';
import PortfolioSection from './components/PortfolioSection';
import ApproachSection from './components/ApproachSection';
import FounderSection from './components/FounderSection';
import ProjectEstimator from './components/ProjectEstimator';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CaseStudyModal from './components/CaseStudyModal';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import { ArrowUp } from 'lucide-react';

const PATH_TO_PAGE = {
  '/': 'home',
  '/services': 'services',
  '/about': 'about',
  '/projects': 'projects',
  '/work': 'projects',
  '/contact': 'contact',
  '/privacy-policy': 'privacy-policy',
  '/terms': 'terms',
  '/cookie-policy': 'cookie-policy',
  '/disclaimer': 'disclaimer',
};

const PAGE_TO_PATH = {
  home: '/',
  services: '/services',
  about: '/about',
  projects: '/projects',
  contact: '/contact',
  'privacy-policy': '/privacy-policy',
  terms: '/terms',
  'cookie-policy': '/cookie-policy',
  disclaimer: '/disclaimer',
};

export default function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    if (typeof window !== 'undefined') {
      const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
      return PATH_TO_PAGE[cleanPath] || 'home';
    }
    return 'home';
  });

  const [selectedProject, setSelectedProject] = useState(null);
  const [estimatorData, setEstimatorData] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
      setCurrentPage(PATH_TO_PAGE[cleanPath] || 'home');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (page, hash = null) => {
    const targetPath = PAGE_TO_PATH[page] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    setCurrentPage(page);

    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenContact = () => {
    if (currentPage === 'home') {
      const el = document.querySelector('#contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigateTo('contact');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyEstimate = (data) => {
    setEstimatorData(data);
  };

  const isLegalPage = ['privacy-policy', 'terms', 'cookie-policy', 'disclaimer'].includes(currentPage);

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink dark:bg-paper-dark dark:text-gray-100 transition-colors duration-200 selection:bg-accent/20 selection:text-accent">
      {/* Global Floating Pill Navbar */}
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <Hero onOpenContact={handleOpenContact} />
            <ProblemSection onOpenContact={handleOpenContact} />
            <WhyHumanAgencySection onOpenContact={handleOpenContact} />
            <ServicesSection
              onSelectServiceForEstimator={(serviceName) => {
                setEstimatorData({ service: serviceName });
              }}
              onOpenContact={handleOpenContact}
              onNavigate={navigateTo}
            />
            <PortfolioSection onSelectProject={(project) => setSelectedProject(project)} />
            <ApproachSection onOpenContact={handleOpenContact} />
            <FounderSection onOpenContact={handleOpenContact} />
            <ProjectEstimator onApplyEstimate={handleApplyEstimate} />
            <FaqSection onOpenContact={handleOpenContact} />
            <ContactSection
              prepopulatedData={estimatorData}
              onOpenPrivacy={() => navigateTo('privacy-policy')}
            />
          </>
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={navigateTo}
            onSelectServiceForEstimator={(serviceName) => {
              setEstimatorData({ service: serviceName });
            }}
            onApplyEstimate={handleApplyEstimate}
            onOpenContact={handleOpenContact}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage onNavigate={navigateTo} onOpenContact={handleOpenContact} />
        )}

        {currentPage === 'projects' && (
          <ProjectsPage
            onNavigate={navigateTo}
            onSelectProject={(project) => setSelectedProject(project)}
            onApplyEstimate={handleApplyEstimate}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={navigateTo}
            prepopulatedData={estimatorData}
            onOpenPrivacy={() => navigateTo('privacy-policy')}
          />
        )}

        {isLegalPage && (
          <LegalPage docType={currentPage} onNavigate={navigateTo} />
        )}
      </main>

      {/* Global Footer with Modern Custom Social Icons & Page Links */}
      <Footer onNavigate={navigateTo} onOpenContact={handleOpenContact} />

      {/* Case Study Deep-Dive Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={handleOpenContact}
      />

      {/* Scroll to top floating button (Desktop) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          className="hidden sm:flex fixed bottom-6 right-6 z-30 p-3 rounded-2xl bg-paper-card dark:bg-paper-cardDark border border-border dark:border-border-dark shadow-elevated dark:shadow-elevated-dark text-ink dark:text-white hover:border-accent hover:text-accent transition-all animate-fade-in"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
