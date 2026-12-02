import React, { useState } from 'react';
import { pricingCategories, pricingRulesNotes, domainHostingOffer } from '../data/pricingData';
import { Check, ArrowLeft, ArrowRight, ShieldCheck, Info, Sparkles, Globe } from 'lucide-react';
import Reveal from '../components/Reveal';

export default function PricingPage({ onNavigate, onSelectPackage }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? pricingCategories
      : pricingCategories.filter((c) => c.id === activeCategory);

  const handleChoosePackage = (categoryTitle, pkg) => {
    if (onSelectPackage) {
      onSelectPackage({
        service: categoryTitle.includes('AI Visibility')
          ? 'AI Visibility'
          : categoryTitle.includes('Maintenance')
          ? 'Website Maintenance & Security'
          : categoryTitle.includes('Redesign')
          ? 'Website Redesign'
          : 'Website Design & Development',
        budget: pkg.price,
        goals: `Interested in the ${pkg.name} package (${pkg.prefix} ${pkg.price}${pkg.period === '/month' ? '/month' : ''}) under ${categoryTitle}.`,
      });
    }
    onNavigate('contact');
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-paper dark:bg-paper-dark min-h-screen transition-colors duration-300">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-accent transition-colors pt-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        {/* Hero */}
        <div className="max-w-3xl mx-auto text-center space-y-4 pt-8 pb-8">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            <span className="text-accent">&gt;</span>
            <span>Transparent Pricing</span>
            <span className="text-accent">&lt;</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading leading-[1.1]">
            Clear starting prices,{' '}
            <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.1em]">
              honest
            </span>{' '}
            scoping.
          </h1>

          <p className="text-base sm:text-lg text-muted dark:text-muted-dark leading-relaxed">
            All prices are starting prices in USD. Final project pricing depends on the website&apos;s scope, required features, content, integrations, and technical complexity. A detailed proposal will be provided before work begins.
          </p>

          {/* Category Filter Tabs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === 'all'
                  ? 'bg-ink text-white dark:bg-accent btn-tactile'
                  : 'bg-paper-card dark:bg-paper-cardDark text-ink/80 dark:text-gray-300 border border-border dark:border-border-dark hover:border-accent'
              }`}
            >
              All Services
            </button>
            {pricingCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-ink text-white dark:bg-accent btn-tactile'
                    : 'bg-paper-card dark:bg-paper-cardDark text-ink/80 dark:text-gray-300 border border-border dark:border-border-dark hover:border-accent'
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* PROMINENT 1-YEAR DOMAIN & HOSTING OFFER BANNER */}
        <Reveal>
          <div className="mb-14 rounded-3xl p-6 sm:p-8 lg:p-10 bg-gradient-to-br from-emerald-500/10 via-paper-card to-accent/10 dark:from-emerald-950/40 dark:via-paper-cardDark dark:to-accent/15 border border-emerald-500/25 shadow-tactile space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 text-xs font-mono font-bold uppercase tracking-wider">
                  <Globe className="w-3.5 h-3.5" />
                  <span>Included Offer — Design &amp; Redesign Packages</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-heading">
                  {domainHostingOffer.headline}
                </h2>
                <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                  {domainHostingOffer.subheadline}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-border dark:border-border-dark grid grid-cols-1 md:grid-cols-2 gap-3">
              {domainHostingOffer.terms.map((term, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/85 dark:text-gray-200">
                  <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                  <span>{term}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Pricing Sections A, B, C, D */}
        <div className="space-y-16 sm:space-y-20">
          {visibleCategories.map((category) => (
            <Reveal key={category.id}>
              <section className="space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-border dark:border-border-dark">
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-block px-2.5 py-0.5 rounded-md bg-accent/10 text-accent dark:text-accent-dark text-[10px] font-mono font-bold uppercase tracking-wider">
                        {category.billingType}
                      </span>
                      {category.includesDomainHosting && (
                        <span className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-mono font-bold uppercase tracking-wider">
                          1-Yr Domain &amp; Hosting Included
                        </span>
                      )}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-heading">
                      {category.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-muted dark:text-muted-dark leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate(`service-${category.id}`)}
                    className="text-xs font-semibold text-accent hover:underline inline-flex items-center gap-1 shrink-0"
                  >
                    <span>View service details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 3-Column Responsive Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
                  {category.packages.map((pkg) => (
                    <div
                      key={pkg.name}
                      className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                        pkg.featured
                          ? 'bg-paper-card dark:bg-paper-cardDark border-2 border-accent shadow-elevated dark:shadow-elevated-dark ring-2 ring-accent/10'
                          : 'studio-card studio-card-hover'
                      }`}
                    >
                      <div className="space-y-5">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-lg font-extrabold text-ink dark:text-white font-heading">
                            {pkg.name}
                          </h3>
                          {pkg.featured ? (
                            <span className="px-2.5 py-0.5 rounded-full bg-accent text-white text-[10px] font-mono font-bold uppercase">
                              Popular
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-full bg-paper dark:bg-paper-subtleDark border border-border dark:border-border-dark text-[10px] font-mono text-muted">
                              {pkg.period === '/month' ? 'Monthly' : 'One-Time'}
                            </span>
                          )}
                        </div>

                        <div className="space-y-1">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-muted block">
                            {pkg.prefix}
                          </span>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-4xl font-extrabold text-ink dark:text-white font-heading tracking-tight">
                              {pkg.price}
                            </span>
                            <span className="text-xs font-mono text-muted">
                              {pkg.period === '/month' ? 'USD / month' : 'USD one-time'}
                            </span>
                          </div>
                          <p className="text-xs text-muted dark:text-muted-dark pt-1 leading-relaxed">
                            {pkg.summary}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-border dark:border-border-dark space-y-2.5">
                          {pkg.features.map((feat) => (
                            <div key={feat} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/85 dark:text-gray-200">
                              <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-7">
                        <button
                          type="button"
                          onClick={() => handleChoosePackage(category.title, pkg)}
                          className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
                            pkg.featured
                              ? 'bg-accent hover:bg-accent-hover text-white btn-tactile-accent'
                              : 'bg-ink hover:bg-ink-light dark:bg-paper-subtleDark dark:hover:bg-accent text-white btn-tactile'
                          }`}
                        >
                          <span>{pkg.cta}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </Reveal>
          ))}
        </div>

        {/* Custom Project Callout */}
        <Reveal delay={100}>
          <div className="mt-16 sm:mt-20 rounded-3xl p-7 sm:p-10 bg-gradient-to-br from-accent/12 via-paper-card to-indigo-500/10 dark:from-accent/20 dark:via-paper-cardDark dark:to-indigo-950/30 border border-accent/25 shadow-tactile flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-accent">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Custom Project</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-heading">
                Need something outside the listed packages?
              </h3>
              <p className="text-sm text-muted dark:text-muted-dark leading-relaxed">
                For multi-location businesses, custom integrations, or combined website + redesign + AI visibility scopes, we prepare a tailored proposal after reviewing your requirements.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (onSelectPackage) {
                  onSelectPackage({
                    service: 'Not Sure / Need Advice',
                    budget: 'Custom Quote',
                    goals: 'Interested in discussing a Custom Project scope.',
                  });
                }
                onNavigate('contact');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent shrink-0 transition-all"
            >
              <span>Request a Custom Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Reveal>

        {/* Transparent Pricing Rules & Notes */}
        <Reveal delay={120}>
          <div className="mt-12 studio-card p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
              <Info className="w-4 h-4 text-accent" />
              <span>Important Pricing &amp; Scope Notes</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {pricingRulesNotes.map((note, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted dark:text-muted-dark">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                  <span>{note}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
