import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import {
  ArrowRight,
  Mail,
  Home,
  Layers,
  Tag,
  FolderKanban,
  User,
  MessageSquare,
  X
} from 'lucide-react';

export default function Navbar({ currentPage, onNavigate }) {
  const { theme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) setMobileMenuOpen(false);
    };
    if (mobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', page: 'home', icon: Home },
    { label: 'Services', page: 'services', icon: Layers },
    { label: 'Pricing', page: 'pricing', icon: Tag },
    { label: 'Projects', page: 'projects', icon: FolderKanban },
    { label: 'About', page: 'about', icon: User },
    { label: 'Contact', page: 'contact', icon: MessageSquare },
  ];

  const handleNavClick = (page) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 pt-4 pointer-events-none">
        <div className="max-w-5xl mx-auto pointer-events-auto">
          <div
            className={`glass-pill rounded-2xl border transition-all duration-300 px-3.5 sm:px-5 py-2.5 flex items-center justify-between gap-2 ${
              scrolled
                ? 'border-border/90 dark:border-border-dark shadow-tactile dark:shadow-elevated-dark'
                : 'border-border/70 dark:border-border-dark/80 shadow-pill'
            }`}
          >
            {/* Logo */}
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg group shrink-0"
              aria-label="DesignAngle Home"
            >
              <img
                src={theme === 'dark' ? '/assets/designangle-horizontal-reverse.svg' : '/assets/designangle-horizontal-color.svg'}
                alt="DesignAngle"
                className="h-7 sm:h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                width="155"
                height="32"
              />
            </button>

            {/* Desktop Nav Links (Clean text-only, no icons) */}
            <nav className="hidden lg:flex items-center gap-0.5" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive =
                  currentPage === link.page ||
                  (link.page === 'services' && currentPage.startsWith('service-'));
                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleNavClick(link.page)}
                    className={`px-3 py-1.5 rounded-xl text-[13px] font-medium transition-all duration-150 ${
                      isActive
                        ? 'bg-paper dark:bg-paper-subtleDark text-accent dark:text-accent-dark font-semibold'
                        : 'text-ink/75 dark:text-gray-300 hover:text-ink dark:hover:text-white hover:bg-paper dark:hover:bg-paper-subtleDark'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls */}
            <div className="flex items-center gap-2.5">
              <div className="hidden sm:block">
                <ThemeToggle />
              </div>
              <div className="sm:hidden">
                <ThemeToggle compact />
              </div>

              <button
                type="button"
                onClick={() => handleNavClick('contact')}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ink hover:bg-ink-light dark:bg-accent dark:hover:bg-accent-hover text-white text-xs sm:text-[13px] font-semibold btn-tactile transition-all duration-200 group shrink-0"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>

              {/* Stylish 2-Line Morphing Hamburger Button (Mobile & Tablet) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                className={`lg:hidden w-10 h-10 rounded-xl border transition-all duration-300 flex items-center justify-center p-2 group ${
                  mobileMenuOpen
                    ? 'border-accent bg-accent/10 text-accent dark:text-accent-dark'
                    : 'border-border/80 dark:border-border-dark bg-paper/70 dark:bg-paper-subtleDark text-ink dark:text-gray-200 hover:border-accent/60'
                }`}
              >
                <div className="w-5 h-3.5 flex flex-col justify-between items-end">
                  <span
                    className={`block w-5 h-[2px] rounded-full bg-current origin-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      mobileMenuOpen ? 'translate-y-[6px] rotate-45' : ''
                    }`}
                  />
                  <span
                    className={`block h-[2px] rounded-full bg-current origin-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      mobileMenuOpen
                        ? 'w-5 -translate-y-[6px] -rotate-45'
                        : 'w-3.5 group-hover:w-5'
                    }`}
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE RIGHT-SIDE SLIDE-IN DRAWER (Mobile & Tablet Only) */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-all duration-500 ease-out ${
          mobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        {/* Smooth Backdrop Overlay */}
        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 bg-ink/40 dark:bg-black/65 backdrop-blur-sm transition-opacity duration-500 ease-out ${
            mobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Right-Side Slide-In Drawer Panel */}
        <aside
          className={`absolute top-0 right-0 bottom-0 w-[84%] max-w-[340px] bg-paper-card/95 dark:bg-paper-cardDark/95 backdrop-blur-2xl border-l border-border dark:border-border-dark shadow-2xl flex flex-col justify-between p-5 sm:p-6 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Top Drawer Bar */}
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-border dark:border-border-dark">
              <img
                src={theme === 'dark' ? '/assets/designangle-horizontal-reverse.svg' : '/assets/designangle-horizontal-color.svg'}
                alt="DesignAngle"
                className="h-7 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation drawer"
                className="w-9 h-9 rounded-xl border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark flex items-center justify-center text-ink dark:text-gray-200 hover:border-accent hover:text-accent transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mobile Nav Items with Distinct Icons & Staggered Slide-In */}
            <nav className="flex flex-col space-y-1.5" aria-label="Mobile Navigation">
              {navLinks.map((link, idx) => {
                const Icon = link.icon;
                const isActive =
                  currentPage === link.page ||
                  (link.page === 'services' && currentPage.startsWith('service-'));
                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleNavClick(link.page)}
                    style={{
                      transitionDelay: mobileMenuOpen ? `${70 + idx * 50}ms` : '0ms',
                    }}
                    className={`w-full px-3.5 py-3 rounded-2xl text-sm font-semibold flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      mobileMenuOpen
                        ? 'translate-x-0 opacity-100'
                        : 'translate-x-6 opacity-0'
                    } ${
                      isActive
                        ? 'bg-accent/10 text-accent dark:text-accent-dark border border-accent/25 shadow-subtle'
                        : 'text-ink dark:text-gray-100 hover:bg-paper dark:hover:bg-paper-subtleDark border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                          isActive
                            ? 'bg-accent text-white shadow-sm'
                            : 'bg-paper dark:bg-paper-subtleDark text-muted border border-border/80 dark:border-border-dark'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span>{link.label}</span>
                    </span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform ${
                        isActive ? 'text-accent translate-x-0.5' : 'text-muted/60'
                      }`}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Drawer Controls: Theme Toggle, CTA & Email */}
          <div
            style={{ transitionDelay: mobileMenuOpen ? '360ms' : '0ms' }}
            className={`pt-4 border-t border-border dark:border-border-dark space-y-3 transition-all duration-500 ease-out ${
              mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-paper dark:bg-paper-subtleDark border border-border/80 dark:border-border-dark">
              <span className="text-xs font-mono font-semibold text-muted">Appearance</span>
              <ThemeToggle />
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent transition-all"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="mailto:inquiries@designangle.agency"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs text-muted hover:text-ink dark:hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>inquiries@designangle.agency</span>
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
