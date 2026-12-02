import React from 'react';
import { ArrowRight, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { techStackData } from '../data/techStackData';

export default function Hero({ onOpenContact }) {
  const fanCards = [
    {
      title: 'Plumbing',
      tag: 'Local Service',
      metric: 'Calls & Quotes',
      bg: 'from-sky-50 to-indigo-100/80 dark:from-sky-950/60 dark:to-indigo-950/40 text-ink dark:text-white',
      rotate: 'lg:-rotate-6 lg:translate-y-4',
      href: '#industries',
    },
    {
      title: 'Construction',
      tag: 'Contractors',
      metric: 'Project Portfolios',
      bg: 'from-amber-50 to-orange-100/80 dark:from-amber-950/60 dark:to-orange-950/40 text-ink dark:text-white',
      rotate: 'lg:-rotate-3 lg:translate-y-1',
      href: '#industries',
    },
    {
      title: 'DesignAngle',
      tag: 'US • UK • CA • AU',
      metric: 'Founder-Led Agency',
      bg: 'from-accent to-indigo-700 text-white',
      rotate: 'lg:rotate-0 lg:-translate-y-2 z-10',
      href: '#services',
    },
    {
      title: 'Restaurants',
      tag: 'Hospitality',
      metric: 'Menus & Bookings',
      bg: 'from-emerald-50 to-teal-100/80 dark:from-emerald-950/60 dark:to-teal-950/40 text-ink dark:text-white',
      rotate: 'lg:rotate-3 lg:translate-y-1',
      href: '#industries',
    },
    {
      title: 'Tourism',
      tag: 'Tour Operators',
      metric: 'Packages & Trips',
      bg: 'from-zinc-900 to-zinc-800 text-white',
      rotate: 'lg:rotate-6 lg:translate-y-4',
      href: '#industries',
    },
  ];

  return (
    <section className="relative pt-24 pb-14 sm:pt-28 md:pt-36 md:pb-24 overflow-hidden bg-paper dark:bg-paper-dark transition-colors duration-300">
      {/* Subtle Ambient Background Wash */}
      <div className="absolute top-0 left-1/4 w-[420px] sm:w-[520px] h-[360px] sm:h-[420px] bg-accent/10 dark:bg-accent/15 rounded-full blur-[120px] pointer-events-none -z-0" />
      <div className="absolute top-20 right-1/4 w-[360px] sm:w-[460px] h-[320px] sm:h-[380px] bg-emerald-400/10 dark:bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none -z-0" />

      {/* Architectural Curved Arcs */}
      <svg
        className="hidden lg:block absolute inset-0 w-full h-[680px] pointer-events-none opacity-65 dark:opacity-25"
        viewBox="0 0 1440 680"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M -80 0 Q 260 340 60 680" stroke="currentColor" className="text-border dark:text-border-dark" strokeWidth="2.5" />
        <path d="M 40 0 Q 350 340 160 680" stroke="currentColor" className="text-border/70 dark:text-border-dark/60" strokeWidth="1.5" />
        <path d="M 1520 0 Q 1180 340 1380 680" stroke="currentColor" className="text-border dark:text-border-dark" strokeWidth="2.5" />
        <path d="M 1400 0 Q 1090 340 1280 680" stroke="currentColor" className="text-border/70 dark:text-border-dark/60" strokeWidth="1.5" />
      </svg>

      {/* 4 Floating Tilted Real Technology Tiles along the Arcs (Desktop) */}
      <div
        title="WordPress & Elementor"
        className="hidden lg:flex absolute top-28 left-[11%] w-14 h-14 rounded-2xl bg-paper-card dark:bg-paper-cardDark border border-border dark:border-border-dark shadow-tactile items-center justify-center p-3 animate-float-slow pointer-events-none"
      >
        <img src="/logo_icon/icons8-wordpress-94.png" alt="WordPress" className="w-8 h-8 object-contain" />
      </div>
      <div
        title="Next.js"
        className="hidden lg:flex absolute top-80 left-[15%] w-14 h-14 rounded-2xl bg-paper-card dark:bg-paper-cardDark border border-border dark:border-border-dark shadow-tactile items-center justify-center p-3 animate-float pointer-events-none"
      >
        <img src="/logo_icon/nextdotjs.svg" alt="Next.js" className="w-7 h-7 object-contain dark:invert" />
      </div>
      <div
        title="Node.js"
        className="hidden lg:flex absolute top-28 right-[11%] w-14 h-14 rounded-2xl bg-paper-card dark:bg-paper-cardDark border border-border dark:border-border-dark shadow-tactile items-center justify-center p-3 animate-float-reverse pointer-events-none"
      >
        <img src="/logo_icon/nodejs.svg" alt="Node.js" className="w-8 h-8 object-contain" />
      </div>
      <div
        title="JavaScript"
        className="hidden lg:flex absolute top-80 right-[15%] w-14 h-14 rounded-2xl bg-paper-card dark:bg-paper-cardDark border border-border dark:border-border-dark shadow-tactile items-center justify-center p-3 animate-float pointer-events-none"
      >
        <img src="/logo_icon/javascript.svg" alt="JavaScript" className="w-7 h-7 object-contain rounded-md" />
      </div>

      {/* Center Hero Content */}
      <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card/90 dark:bg-paper-cardDark/90 shadow-subtle text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark mb-5 sm:mb-6">
            <span className="text-accent">&gt;</span>
            <span>International Web Design Agency</span>
            <span className="text-accent">&lt;</span>
          </div>

          <div className="relative w-full">
            <div className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/90 dark:bg-emerald-950/80 border border-emerald-300/70 dark:border-emerald-700/60 text-emerald-900 dark:text-emerald-200 text-xs font-semibold shadow-sm -rotate-3 absolute -left-8 lg:-left-16 top-2 animate-float">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>US • UK • CA • AU</span>
            </div>

            <div className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paper-card dark:bg-paper-cardDark border border-border dark:border-border-dark text-ink dark:text-gray-200 text-xs font-semibold shadow-tactile rotate-3 absolute -right-6 lg:-right-14 bottom-2 animate-float-reverse">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              <span>From $400 • 1-Yr Domain &amp; Hosting</span>
            </div>

            <h1 className="text-[34px] sm:text-5xl lg:text-[60px] font-extrabold tracking-[-0.03em] text-ink dark:text-white font-heading leading-[1.08] text-balance">
              Websites That Help Your Business Get Found, Earn Trust &amp;{' '}
              <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.12em]">
                Grow.
              </span>
            </h1>
          </div>

          <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-muted dark:text-muted-dark leading-relaxed max-w-2xl text-balance px-1">
            DesignAngle helps businesses build professional websites, modernize their digital presence, improve AI search visibility, and keep their websites secure and up to date.
          </p>

          <div className="relative mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto px-2 sm:px-0">
            <svg
              className="hidden sm:block absolute -left-11 top-3 w-9 h-9 text-accent/80 pointer-events-none"
              viewBox="0 0 40 40"
              fill="none"
              aria-hidden="true"
            >
              <path d="M 6 32 C 6 18, 16 12, 32 14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              <path d="M 26 9 L 33 14 L 26 19" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            <a
              href="#contact"
              onClick={(e) => {
                if (onOpenContact) {
                  e.preventDefault();
                  onOpenContact();
                }
              }}
              className="relative overflow-hidden w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm sm:text-base font-semibold btn-tactile-accent transition-all duration-200 group"
            >
              <span className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:animate-shimmer pointer-events-none"></span>
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>

            <a
              href="#work"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-ink hover:bg-ink-light dark:bg-paper-card dark:hover:bg-gray-100 text-white dark:text-ink text-sm sm:text-base font-semibold btn-tactile transition-all duration-200"
            >
              <span>Explore Our Work</span>
            </a>
          </div>

          {/* Core Technology & Capabilities Strip */}
          <div className="mt-10 sm:mt-12 w-full max-w-3xl">
            <div className="flex items-center gap-3 justify-center mb-4">
              <div className="h-px flex-1 bg-border dark:bg-border-dark"></div>
              <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.15em] text-muted dark:text-muted-dark">
                Modern Web Technologies &amp; Reliable Delivery
              </span>
              <div className="h-px flex-1 bg-border dark:bg-border-dark"></div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {techStackData.slice(0, 5).map((tech) => (
                <div
                  key={tech.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-paper-card/90 dark:bg-paper-cardDark/90 border border-border/80 dark:border-border-dark shadow-subtle hover:border-accent/40 transition-all"
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className={`w-4 h-4 object-contain ${tech.invertDark ? 'dark:invert' : ''}`}
                    loading="lazy"
                  />
                  <span className="text-[11px] sm:text-xs font-semibold text-ink/85 dark:text-gray-200">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fanned 5-Card Industry & Focus Showcase */}
        <div className="mt-12 sm:mt-16">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 max-w-5xl mx-auto">
            {fanCards.map((card, idx) => (
              <a
                key={idx}
                href={card.href}
                className={`group relative rounded-2xl sm:rounded-3xl p-4 sm:p-5 bg-gradient-to-br ${card.bg} border border-black/5 dark:border-white/10 shadow-tactile hover:shadow-elevated transition-all duration-300 ${card.rotate} hover:rotate-0 hover:-translate-y-2 hover:z-20 flex flex-col justify-between min-h-[145px] sm:min-h-[200px] ${
                  idx === 4 ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-black/10 dark:bg-white/15 backdrop-blur-sm text-[10px] font-semibold tracking-wide truncate">
                    {card.tag}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 shrink-0 transition-all" />
                </div>

                <div className="my-2 sm:my-3 space-y-1.5 opacity-75">
                  <div className="h-1.5 w-3/4 rounded-full bg-current opacity-30"></div>
                  <div className="h-1.5 w-1/2 rounded-full bg-current opacity-20"></div>
                </div>

                <div>
                  <p className="font-heading font-extrabold text-sm sm:text-base leading-tight">
                    {card.title}
                  </p>
                  <p className="text-[10px] sm:text-[11px] font-mono opacity-80 mt-0.5">
                    {card.metric}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-7 sm:mt-8 flex flex-col items-center justify-center text-muted dark:text-muted-dark">
            <svg className="w-5 h-5 text-accent mb-1" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 19V5M12 5L7 10M12 5L17 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <a href="#work" className="font-serif italic text-lg text-ink/80 dark:text-gray-300 hover:text-accent transition-colors">
              Explore our work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
