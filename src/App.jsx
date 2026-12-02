import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Reveal from './components/Reveal';
import Hero from './components/Hero';
import IndustriesSection from './components/IndustriesSection';
import ServicesSection from './components/ServicesSection';
import ProblemSection from './components/ProblemSection';
import WhyHumanAgencySection from './components/WhyHumanAgencySection';
import PortfolioSection from './components/PortfolioSection';
import ApproachSection from './components/ApproachSection';
import FounderSection from './components/FounderSection';
import PricingIntroSection from './components/PricingIntroSection';
import FaqSection from './components/FaqSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CaseStudyModal from './components/CaseStudyModal';
import AboutPage from './pages/AboutPage';
import ProjectsPage from './pages/ProjectsPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import { ArrowUp } from 'lucide-react';

const PATH_TO_PAGE = {
  '/': 'home',
  '/services': 'services',
  '/services/website-design-development': 'service-website-design-development',
  '/services/website-redesign': 'service-website-redesign',
  '/services/ai-visibility': 'service-ai-visibility',
  '/services/website-maintenance': 'service-website-maintenance',
  '/pricing': 'pricing',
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
  'service-website-design-development': '/services/website-design-development',
  'service-website-redesign': '/services/website-redesign',
  'service-ai-visibility': '/services/ai-visibility',
  'service-website-maintenance': '/services/website-maintenance',
  pricing: '/pricing',
  about: '/about',
  projects: '/projects',
  contact: '/contact',
  'privacy-policy': '/privacy-policy',
  terms: '/terms',
  'cookie-policy': '/cookie-policy',
  disclaimer: '/disclaimer',
};

const PAGE_META = {
  home: {
    title: 'DesignAngle — Websites That Help Your Business Get Found, Earn Trust & Grow',
    description:
      'DesignAngle helps plumbing, construction, restaurant, and tourism businesses build professional websites, modernize their digital presence, improve AI search visibility, and keep their websites secure and up to date.',
  },
  services: {
    title: 'Services — DesignAngle Web Design & Development Agency',
    description:
      'Explore Website Design & Development, Website Redesign, AI Visibility (GEO), and Website Maintenance & Security services from DesignAngle.',
  },
  'service-website-design-development': {
    title: 'Website Design & Development — DesignAngle',
    description:
      'Professional, responsive, conversion-focused business websites built on WordPress & Elementor or custom stacks, starting at $400 USD with 1-year domain & hosting included.',
  },
  'service-website-redesign': {
    title: 'Website Redesign — DesignAngle',
    description:
      'Modernize outdated or underperforming business websites with improved UX, mobile responsiveness, and performance, starting at $350 USD with 1-year domain & hosting included.',
  },
  'service-ai-visibility': {
    title: 'AI Visibility (GEO) — DesignAngle',
    description:
      'Improve how your business website is crawled, structured, and understood across modern AI-powered search experiences with Schema.org and entity clarity.',
  },
  'service-website-maintenance': {
    title: 'Website Maintenance & Security — DesignAngle',
    description:
      'Keep your business website updated, backed up, monitored, and technically maintained with predictable monthly care plans starting at $99/month.',
  },
  pricing: {
    title: 'Pricing & Packages — DesignAngle',
    description:
      'Transparent starting prices in USD for Website Design & Development, Website Redesign, AI Visibility (GEO), and Website Maintenance & Security.',
  },
  projects: {
    title: 'Projects & Case Studies — DesignAngle',
    description:
      'Browse client websites, independent software platforms, and industry concept demos by DesignAngle.',
  },
  about: {
    title: 'About — DesignAngle',
    description:
      'Learn about DesignAngle, a founder-led digital agency serving businesses in the US, UK, Canada, Australia, and worldwide.',
  },
  contact: {
    title: 'Discuss Your Project — Contact DesignAngle',
    description:
      'Submit your project scope and inquiry to DesignAngle. We review every inquiry personally.',
  },
  'privacy-policy': {
    title: 'Privacy Policy — DesignAngle',
    description: 'Privacy Policy explaining how DesignAngle collects and handles inquiry data.',
  },
  terms: {
    title: 'Terms & Conditions — DesignAngle',
    description: 'Terms and Conditions governing DesignAngle website design and maintenance services.',
  },
  'cookie-policy': {
    title: 'Cookie & Analytics Policy — DesignAngle',
    description: 'How DesignAngle uses essential browser storage and privacy-conscious analytics.',
  },
  disclaimer: {
    title: 'Disclaimer & Concept Work Notice — DesignAngle',
    description: 'Transparency disclosures regarding concept demos, pricing estimates, and SEO/AI visibility.',
  },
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
  const [contactPrefill, setContactPrefill] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const lenisRef = useRef(null);

  // Initialize Lenis buttery-smooth inertia scrolling
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause smooth scroll when case study modal is open
  useEffect(() => {
    if (!lenisRef.current) return;
    if (selectedProject) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [selectedProject]);

  // Dynamic Per-Route SEO Title, Description & Canonical URL
  useEffect(() => {
    const meta = PAGE_META[currentPage] || PAGE_META.home;
    document.title = meta.title;

    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);

    const canonicalTag = document.querySelector('link[rel="canonical"]');
    const path = PAGE_TO_PATH[currentPage] || '/';
    if (canonicalTag) {
      canonicalTag.setAttribute('href', `https://design-angles.vercel.app${path}`);
    }
  }, [currentPage]);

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
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -20, duration: 1.3 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 60);
    } else {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleOpenContact = () => {
    if (currentPage === 'home') {
      const el = document.querySelector('#contact');
      if (el) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: -20, duration: 1.3 });
        } else {
          el.scrollIntoView({ behavior: 'smooth' });
        }
        return;
      }
    }
    navigateTo('contact');
  };

  const handleSelectIndustryForContact = (industryName) => {
    setContactPrefill({ industry: industryName });
    handleOpenContact();
  };

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isLegalPage = ['privacy-policy', 'terms', 'cookie-policy', 'disclaimer'].includes(currentPage);
  const isServiceDetailPage = currentPage.startsWith('service-');

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink dark:bg-paper-dark dark:text-gray-100 transition-colors duration-200 selection:bg-accent/20 selection:text-accent">
      <ScrollProgress />
      <Navbar currentPage={currentPage} onNavigate={navigateTo} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            {/* 1. Hero + 2. Technologies Strip */}
            <Hero onOpenContact={handleOpenContact} />
            {/* 3. Industries We Serve */}
            <Reveal><IndustriesSection onSelectIndustryForContact={handleSelectIndustryForContact} /></Reveal>
            {/* 4. Main Services Overview */}
            <Reveal><ServicesSection onOpenContact={handleOpenContact} onNavigate={navigateTo} /></Reveal>
            {/* 5. Why Choose DesignAngle (Bento + Beyond AI) */}
            <Reveal><ProblemSection onOpenContact={handleOpenContact} /></Reveal>
            <Reveal><WhyHumanAgencySection onOpenContact={handleOpenContact} /></Reveal>
            {/* 6. Featured Portfolio Projects */}
            <Reveal><PortfolioSection onSelectProject={(project) => setSelectedProject(project)} /></Reveal>
            {/* 7. Our Process */}
            <Reveal><ApproachSection onOpenContact={handleOpenContact} /></Reveal>
            {/* 8. About the Founder */}
            <Reveal><FounderSection onOpenContact={handleOpenContact} /></Reveal>
            {/* 9. Pricing Introduction */}
            <Reveal><PricingIntroSection onNavigate={navigateTo} /></Reveal>
            {/* 10. FAQ */}
            <FaqSection onOpenContact={handleOpenContact} />
            {/* 11. Final CTA & Inquiry Form */}
            <Reveal>
              <ContactSection
                prepopulatedData={contactPrefill}
                onOpenPrivacy={() => navigateTo('privacy-policy')}
              />
            </Reveal>
          </>
        )}

        {currentPage === 'services' && (
          <ServicesPage
            onNavigate={navigateTo}
            onOpenContact={handleOpenContact}
            onSelectIndustryForContact={handleSelectIndustryForContact}
          />
        )}

        {isServiceDetailPage && (
          <ServiceDetailPage
            serviceSlug={currentPage.replace('service-', '')}
            onNavigate={navigateTo}
            onSelectPackage={(pkgData) => setContactPrefill(pkgData)}
          />
        )}

        {currentPage === 'pricing' && (
          <PricingPage
            onNavigate={navigateTo}
            onSelectPackage={(pkgData) => setContactPrefill(pkgData)}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage onNavigate={navigateTo} />
        )}

        {currentPage === 'projects' && (
          <ProjectsPage
            onNavigate={navigateTo}
            onSelectProject={(project) => setSelectedProject(project)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={navigateTo}
            prepopulatedData={contactPrefill}
            onOpenPrivacy={() => navigateTo('privacy-policy')}
          />
        )}

        {isLegalPage && (
          <LegalPage docType={currentPage} onNavigate={navigateTo} />
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContact={handleOpenContact}
      />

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
