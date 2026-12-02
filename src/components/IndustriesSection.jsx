import React, { useState } from 'react';
import { industriesData } from '../data/industriesData';
import { Wrench, HardHat, Utensils, Compass, CheckCircle2, ArrowRight, Globe } from 'lucide-react';

export default function IndustriesSection({ onSelectIndustryForContact }) {
  const [activeId, setActiveId] = useState(industriesData[0].id);
  const current = industriesData.find((i) => i.id === activeId) || industriesData[0];

  const icons = {
    plumbing: Wrench,
    construction: HardHat,
    restaurants: Utensils,
    tourism: Compass,
  };

  const ActiveIcon = icons[current.id] || Wrench;

  return (
    <section id="industries" className="py-16 sm:py-20 md:py-28 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark transition-colors duration-300">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            <span className="text-accent">&gt;</span>
            <span>Industries We Serve</span>
            <span className="text-accent">&lt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading">
            Built for service businesses that rely on{' '}
            <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.1em]">
              trust
            </span>
          </h2>
          <p className="text-sm sm:text-lg text-muted dark:text-muted-dark leading-relaxed">
            Our primary focus includes plumbing, construction, restaurants, and tourism — but great websites are not limited to a particular industry. We welcome projects from businesses across different sectors.
          </p>
        </div>

        {/* 4 Industry Selector Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {industriesData.map((ind) => {
            const Icon = icons[ind.id] || Wrench;
            const isActive = ind.id === activeId;
            return (
              <button
                key={ind.id}
                type="button"
                onClick={() => setActiveId(ind.id)}
                className={`p-4 sm:p-5 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between gap-3 ${
                  isActive
                    ? 'border-accent bg-paper-card dark:bg-paper-cardDark shadow-tactile ring-2 ring-accent/15 -translate-y-0.5'
                    : 'border-border dark:border-border-dark bg-paper-card/65 dark:bg-paper-cardDark/65 hover:border-accent/40'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    isActive
                      ? 'bg-accent text-white shadow-sm'
                      : 'bg-paper dark:bg-paper-subtleDark text-muted border border-border dark:border-border-dark'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-ink dark:text-white font-heading">
                    {ind.name}
                  </h3>
                  <p className="text-[11px] text-muted dark:text-muted-dark mt-0.5 line-clamp-2 hidden sm:block">
                    {ind.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Industry Detailed Card */}
        <div className="studio-card p-6 sm:p-10 mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4 animate-fade-in" key={current.id}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent dark:text-accent-dark text-xs font-mono font-bold">
                <ActiveIcon className="w-3.5 h-3.5" />
                <span>{current.shortName} Website Focus</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-heading">
                {current.name}
              </h3>

              <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                {current.description}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (onSelectIndustryForContact) {
                      onSelectIndustryForContact(current.shortName);
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent transition-all"
                >
                  <span>Discuss a {current.shortName} Website</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-2xl bg-paper dark:bg-paper-subtleDark border border-border dark:border-border-dark p-5 sm:p-6 space-y-3">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white block pb-2 border-b border-border dark:border-border-dark">
                What a Strong {current.shortName} Website Needs
              </span>
              <ul className="space-y-2.5">
                {current.needs.map((need) => (
                  <li key={need} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/85 dark:text-gray-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    <span>{need}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Open to All Other Industries Callout */}
        <div className="p-5 sm:p-6 rounded-2xl border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-subtle">
          <div className="flex items-start sm:items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
              <Globe className="w-4 h-4" />
            </div>
            <p className="text-xs sm:text-sm text-muted dark:text-muted-dark leading-relaxed">
              <strong className="text-ink dark:text-white">We welcome businesses from every industry.</strong>{' '}
              Have a different type of business? We are happy to discuss a website tailored to your unique needs.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              if (onSelectIndustryForContact) {
                onSelectIndustryForContact('Other');
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border dark:border-border-dark hover:border-accent text-xs font-bold text-ink dark:text-white shrink-0 transition-all"
          >
            <span>Have a different type of business? Let&apos;s discuss your project</span>
            <ArrowRight className="w-3.5 h-3.5 text-accent" />
          </button>
        </div>
      </div>
    </section>
  );
}
