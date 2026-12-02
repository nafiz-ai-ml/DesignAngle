import React from 'react';
import { ArrowRight, Check, Globe } from 'lucide-react';

export default function PricingIntroSection({ onNavigate }) {
  const highlights = [
    {
      title: 'Website Design & Development',
      price: '$400',
      period: 'Starter (1-Yr Domain & Hosting)',
      points: ['Starter $400 • Growth $750', 'Advanced starting at $1,200', '1 year domain & hosting included'],
    },
    {
      title: 'Website Redesign',
      price: '$350',
      period: 'Essential (1-Yr Domain & Hosting)',
      points: ['Essential $350 • Growth $650', 'Complete starting at $1,000', '1 year domain & hosting included'],
    },
    {
      title: 'AI Visibility (GEO)',
      price: '$150',
      period: 'One-time audit (monthly from $250)',
      points: ['Visibility Audit $150', 'Optimization $350 (one-time)', 'Ongoing from $250/month'],
    },
    {
      title: 'Website Maintenance & Security',
      price: '$99',
      period: 'Per month (recurring)',
      points: ['Basic $99/mo • Business $199/mo', 'Advanced Care $349/mo', 'Scheduled updates & backups'],
    },
  ];

  return (
    <section id="pricing-intro" className="py-16 sm:py-20 md:py-28 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark transition-colors duration-300">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            <span className="text-accent">&gt;</span>
            <span>Transparent Pricing</span>
            <span className="text-accent">&lt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading">
            Clear packages with{' '}
            <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.1em]">
              zero
            </span>{' '}
            guesswork
          </h2>
          <p className="text-sm sm:text-lg text-muted dark:text-muted-dark leading-relaxed">
            Transparent USD starting prices with one-time builds and recurring monthly plans clearly separated.
          </p>
        </div>

        {/* 1-Year Domain & Hosting Callout Pill */}
        <div className="max-w-3xl mx-auto mb-10 p-4 sm:p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <Globe className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5 sm:mt-0" />
            <div className="text-xs sm:text-sm text-ink dark:text-gray-100">
              <strong>Get 1 Year of Domain &amp; Hosting Included — At No Extra Cost</strong>{' '}
              <span className="text-muted dark:text-muted-dark">
                on eligible Design &amp; Redesign packages (renewal from year 2 paid by client).
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline shrink-0"
          >
            View terms →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((item) => (
            <div key={item.title} className="studio-card studio-card-hover p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <h3 className="text-base font-extrabold text-ink dark:text-white font-heading leading-snug">
                  {item.title}
                </h3>
                <div>
                  <span className="text-3xl font-extrabold text-ink dark:text-white font-heading">
                    {item.price}
                  </span>
                  <span className="text-[11px] font-mono text-muted block mt-0.5">
                    {item.period}
                  </span>
                </div>
                <ul className="space-y-2 pt-3 border-t border-border dark:border-border-dark">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs text-muted dark:text-muted-dark">
                      <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('pricing')}
                className="text-xs font-bold text-accent hover:underline inline-flex items-center gap-1"
              >
                <span>Compare packages</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-ink hover:bg-ink-light dark:bg-accent dark:hover:bg-accent-hover text-white text-sm font-semibold btn-tactile transition-all"
          >
            <span>View Full Pricing &amp; Domain Terms</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
