import React, { useState } from 'react';
import { Calendar, Compass } from 'lucide-react';

export default function ProblemSection({ onOpenContact }) {
  const [strategySlide, setStrategySlide] = useState(0);

  const strategySlides = [
    {
      title: 'Strategy that matters',
      desc: 'Thoughtful positioning and page hierarchy aligned with real consulting business goals.'
    },
    {
      title: 'Clarity before cleverness',
      desc: 'Visitors immediately grasp who you serve, what you solve, and what action to take.'
    },
    {
      title: 'Pragmatic tech choices',
      desc: 'WordPress + Elementor for agile marketing; Next.js & Node.js portals only when workflows demand it.'
    },
    {
      title: 'Zero operational drag',
      desc: 'Forms, calendars, and CRMs connected cleanly so no qualified inquiry slips away.'
    }
  ];

  const gauges = [
    { label: 'PERFORMANCE', value: 99, strokeDashoffset: 4 },
    { label: 'SEO', value: 100, strokeDashoffset: 0 },
    { label: 'ACCESSIBILITY', value: 98, strokeDashoffset: 6 },
  ];

  return (
    <section className="py-16 sm:py-20 md:py-28 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark transition-colors duration-300">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            <span className="text-accent">&gt;</span>
            <span>Why DesignAngle</span>
            <span className="text-accent">&lt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading">
            Built for clarity, speed &amp;{' '}
            <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.08em]">
              conversion
            </span>
          </h2>
          <p className="text-sm sm:text-lg text-muted dark:text-muted-dark leading-relaxed">
            Most consulting websites fail because they look outdated, bury the offer in jargon, or rely on manual follow-ups. We engineer every detail to earn trust on first glance.
          </p>
        </div>

        {/* TACTILE BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5 lg:gap-6">
          {/* Card 1: Inquiry UX (4 cols) */}
          <div className="md:col-span-4 studio-card studio-card-hover p-6 sm:p-7 flex flex-col justify-between min-h-[240px]">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-extrabold text-ink dark:text-white font-heading">
                Inquiry UX
              </h3>
              <p className="text-xs sm:text-sm text-muted dark:text-muted-dark leading-relaxed">
                Eliminates booking friction and turns confused visitors into qualified calls.
              </p>
            </div>

            <div className="pt-6 flex flex-col items-center space-y-3">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-accent">
                FRICTIONLESS FLOW
              </span>
              <div className="flex items-center gap-1.5 sm:gap-2">
                {[1, 2, 3, 4].map((n) => (
                  <div
                    key={n}
                    className="w-7 h-7 rounded-full bg-paper dark:bg-paper-subtleDark border border-border dark:border-border-dark flex items-center justify-center text-[10px] font-mono text-muted"
                  >
                    0{n}
                  </div>
                ))}
                <div className="w-9 h-9 rounded-full bg-accent text-white flex items-center justify-center shadow-accent-glow text-xs font-bold ring-4 ring-accent/15">
                  ✓
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Strategy & Real Tech Stack Preview (8 cols) */}
          <div className="md:col-span-8 studio-card studio-card-hover p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center">
            <div className="sm:col-span-6 h-48 sm:h-56 rounded-2xl bg-gradient-to-br from-paper to-paper-subtle dark:from-paper-subtleDark dark:to-paper-cardDark border border-border dark:border-border-dark p-4 sm:p-5 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-md bg-paper-card dark:bg-paper-cardDark border border-border dark:border-border-dark text-[10px] font-mono font-semibold text-muted">
                  Architecture Stack
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>

              {/* Real Tech Icons inside Blueprint Card */}
              <div className="grid grid-cols-4 gap-2 my-auto">
                {[
                  { src: '/logo_icon/icons8-wordpress-94.png', alt: 'WordPress', invert: false },
                  { src: '/logo_icon/nextdotjs.svg', alt: 'Next.js', invert: true },
                  { src: '/logo_icon/nodejs.svg', alt: 'Node.js', invert: false },
                  { src: '/logo_icon/javascript.svg', alt: 'JavaScript', invert: false },
                ].map((ic) => (
                  <div
                    key={ic.alt}
                    className="aspect-square rounded-xl bg-paper-card dark:bg-paper-cardDark border border-border dark:border-border-dark shadow-subtle flex items-center justify-center p-2.5 hover:scale-105 transition-transform"
                  >
                    <img src={ic.src} alt={ic.alt} className={`w-6 h-6 object-contain ${ic.invert ? 'dark:invert' : ''}`} />
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-[10px] font-mono text-muted">
                <span>VS Code • Claude • Codex QA</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">Verified</span>
              </div>
            </div>

            <div className="sm:col-span-6 flex flex-col justify-between h-full py-1 sm:py-2 space-y-5">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-paper dark:bg-paper-subtleDark border border-border dark:border-border-dark flex items-center justify-center text-ink dark:text-white shadow-subtle">
                  <Compass className="w-5 h-5 text-accent" />
                </div>

                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-paper dark:bg-paper-subtleDark border border-border dark:border-border-dark">
                  {strategySlides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      aria-label={`Strategy point ${idx + 1}`}
                      onClick={() => setStrategySlide(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        strategySlide === idx ? 'w-5 bg-accent' : 'w-2 bg-muted/30 hover:bg-muted/60'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-2 animate-fade-in" key={strategySlide}>
                <h3 className="text-xl sm:text-2xl font-extrabold text-ink dark:text-white font-heading">
                  {strategySlides[strategySlide].title}
                </h3>
                <p className="text-xs sm:text-sm text-muted dark:text-muted-dark leading-relaxed">
                  {strategySlides[strategySlide].desc}
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Accent Gradient CTA Card (6 cols) */}
          <div className="md:col-span-6 rounded-3xl p-6 sm:p-9 bg-gradient-to-br from-accent/15 via-indigo-500/10 to-accent/25 dark:from-accent/25 dark:via-indigo-900/30 dark:to-accent/15 border border-accent/25 shadow-tactile flex flex-col items-center justify-between text-center space-y-5 overflow-hidden relative group">
            <div className="space-y-1.5 relative z-10">
              <h3 className="text-xl sm:text-2xl font-extrabold text-ink dark:text-white font-heading">
                Discuss your project
              </h3>
              <p className="text-xs sm:text-sm text-ink/70 dark:text-gray-300">
                No pressure, just a thoughtful discovery chat.
              </p>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                if (onOpenContact) {
                  e.preventDefault();
                  onOpenContact();
                }
              }}
              className="relative z-10 inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-semibold btn-tactile-accent transition-all group-hover:scale-[1.03]"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule a call — 25 mins free</span>
            </a>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {['Consulting', 'Portals', 'Automation', 'WordPress'].map((tag, i) => (
                <div
                  key={tag}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-xl bg-paper-card dark:bg-paper-cardDark border border-border dark:border-border-dark shadow-subtle text-[10px] sm:text-[11px] font-bold text-ink dark:text-white ${
                    i % 2 === 0 ? 'sm:-rotate-3' : 'sm:rotate-3'
                  }`}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: SEO Ready & Fast Performance Radial Gauges (6 cols) */}
          <div className="md:col-span-6 studio-card studio-card-hover p-6 sm:p-9 flex flex-col justify-between text-center space-y-6">
            <div className="space-y-1.5">
              <h3 className="text-xl sm:text-2xl font-extrabold text-ink dark:text-white font-heading">
                SEO ready &amp; fast performance
              </h3>
              <p className="text-xs sm:text-sm text-muted dark:text-muted-dark">
                Engineered for clean Core Web Vitals, accessibility, and search clarity.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:gap-5 items-center py-1">
              {gauges.map((g, idx) => (
                <div key={g.label} className="flex flex-col items-center space-y-2">
                  <div className={`relative flex items-center justify-center ${idx === 1 ? 'w-20 h-20 sm:w-26 sm:h-26 md:w-28 md:h-28' : 'w-16 h-16 sm:w-22 sm:h-22'}`}>
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                      <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-accent/15 dark:text-accent/20" />
                      <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="transparent" strokeDasharray="213.6" strokeDashoffset={g.strokeDashoffset} className="text-accent dark:text-accent-dark" />
                    </svg>
                    <span className={`absolute font-heading font-extrabold text-ink dark:text-white ${idx === 1 ? 'text-base sm:text-xl' : 'text-xs sm:text-base'}`}>
                      {g.value}%
                    </span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-mono font-semibold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-muted dark:text-muted-dark">
                    {g.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 5: Practices We Partner With (7 cols) */}
          <div className="md:col-span-7 studio-card studio-card-hover p-6 sm:p-9 flex flex-col items-center justify-center text-center space-y-5">
            <h3 className="text-lg sm:text-xl font-extrabold text-ink dark:text-white font-heading">
              Practices we partner with
            </h3>

            <div className="space-y-1.5 font-mono text-[11px] sm:text-sm tracking-[0.12em] sm:tracking-[0.16em] uppercase">
              <p className="text-muted/45 dark:text-gray-600">SaaS, Startups &amp; E-Commerce</p>
              <p className="text-accent dark:text-accent-dark font-bold text-xs sm:text-base">
                • B2B, Agencies &amp; Growing Brands •
              </p>
              <p className="text-muted/45 dark:text-gray-600">Healthcare, Real Estate &amp; Education</p>
            </div>
          </div>

          {/* Card 6: Founder Portrait Spotlight (5 cols) */}
          <div className="md:col-span-5 rounded-3xl overflow-hidden border border-border dark:border-border-dark shadow-tactile relative min-h-[240px] bg-gradient-to-br from-accent via-indigo-600 to-ink group">
            <img
              src="/assets/nafiz.png"
              alt="Nafiz — Founder of DesignAngle"
              className="w-full h-64 object-cover object-top group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-black/90 via-black/55 to-transparent text-white">
              <p className="font-heading font-extrabold text-base leading-tight">Nafiz</p>
              <p className="text-[11px] font-mono uppercase tracking-wider text-white/80">
                Founder &amp; Lead Architect • DesignAngle
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
