import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import { ArrowRight, Mail } from 'lucide-react';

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
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Services', page: 'services', hash: null },
    { label: 'Projects', page: 'projects', hash: null },
    { label: 'About', page: 'about', hash: null },
    { label: 'Estimator', page: 'home', hash: '#estimator' },
    { label: 'Contact', page: 'contact', hash: null },
  ];

  const handleNavClick = (link) => {
    setMobileMenuOpen(false);
    onNavigate(link.page, link.hash);
  };

  return (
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
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigate('home');
            }}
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

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = !link.hash && currentPage === link.page;
              return (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link)}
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

          {/* Right Controls: Modern Light/Dark Toggle + CTA + Stylish 2-Line Hamburger */}
          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <ThemeToggle />
            </div>
            <div className="sm:hidden">
              <ThemeToggle compact />
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('contact');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-ink hover:bg-ink-light dark:bg-accent dark:hover:bg-accent-hover text-white text-xs sm:text-[13px] font-semibold btn-tactile transition-all duration-200 group shrink-0"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </button>

            {/* Stylish 2-Line Morphing Hamburger Button */}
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

        {/* Smooth Animated Mobile Dropdown Card */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            mobileMenuOpen
              ? 'max-h-[480px] opacity-100 translate-y-0 scale-100 mt-2.5 pointer-events-auto'
              : 'max-h-0 opacity-0 -translate-y-3 scale-95 mt-0 pointer-events-none'
          }`}
        >
          <div className="glass-pill rounded-2xl border border-border dark:border-border-dark p-4 shadow-elevated dark:shadow-elevated-dark">
            <div className="flex flex-col space-y-1">
              <div className="flex items-center justify-between px-3 py-2 mb-1 border-b border-border dark:border-border-dark sm:hidden">
                <span className="text-xs font-mono text-muted">Appearance</span>
                <ThemeToggle />
              </div>

              {navLinks.map((link, idx) => {
                const isActive = !link.hash && currentPage === link.page;
                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleNavClick(link)}
                    style={{ transitionDelay: mobileMenuOpen ? `${idx * 35}ms` : '0ms' }}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold flex items-center justify-between transition-all duration-300 ${
                      mobileMenuOpen ? 'translate-x-0 opacity-100' : '-translate-x-2 opacity-0'
                    } ${
                      isActive
                        ? 'bg-accent/10 text-accent'
                        : 'text-ink dark:text-gray-100 hover:bg-paper dark:hover:bg-paper-subtleDark'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-muted" />
                  </button>
                );
              })}

              <div className="pt-3 mt-2 border-t border-border dark:border-border-dark space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onNavigate('contact');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent"
                >
                  <span>Discuss Your Project</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="mailto:inquiries@designangle.agency"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs text-muted hover:text-ink dark:hover:text-white"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>inquiries@designangle.agency</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
