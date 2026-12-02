import React, { useState } from 'react';
import { servicesData } from '../data/servicesData';
import { Check, X, ArrowRight, Layout, Sparkles, Search, ShieldCheck } from 'lucide-react';

export default function ServicesSection({ onOpenContact, onNavigate }) {
  const [selectedService, setSelectedService] = useState(servicesData[0]);
  const [activeModalService, setActiveModalService] = useState(null);

  const icons = {
    'website-design-development': Layout,
    'website-redesign': Sparkles,
    'ai-visibility': Search,
    'website-maintenance': ShieldCheck,
  };

  return (
    <section id="services" className="py-16 sm:py-20 md:py-28 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark transition-colors duration-300">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            <span className="text-accent">&gt;</span>
            <span>Our Services</span>
            <span className="text-accent">&lt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading">
            Four focused services to{' '}
            <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.1em]">
              elevate
            </span>{' '}
            your site
          </h2>
          <p className="text-sm sm:text-lg text-muted dark:text-muted-dark leading-relaxed">
            Website Design &amp; Development is our core service (with WordPress &amp; Elementor or custom builds), supported by Website Redesign, AI Visibility (GEO), and Website Maintenance &amp; Security.
          </p>
        </div>

        {/* 4 Service Pillars (1 Primary + 3 Specialist) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-8 sm:mb-10">
          {servicesData.map((svc, idx) => {
            const Icon = icons[svc.id] || Layout;
            const isSelected = selectedService.id === svc.id;
            const pastelAccents = [
              'bg-indigo-50/75 dark:bg-indigo-950/35',
              'bg-amber-50/70 dark:bg-amber-950/25',
              'bg-emerald-50/70 dark:bg-emerald-950/25',
              'bg-purple-50/70 dark:bg-purple-950/25',
            ];
            const badges = svc.techIcons || [];
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => setSelectedService(svc)}
                className={`text-left rounded-3xl p-5 sm:p-6 border transition-all duration-300 flex flex-col justify-between min-h-[195px] ${
                  isSelected
                    ? 'border-accent bg-paper-card dark:bg-paper-cardDark shadow-elevated dark:shadow-elevated-dark ring-2 ring-accent/20 -translate-y-1'
                    : `border-border dark:border-border-dark ${pastelAccents[idx % 4]} hover:border-accent/40 hover:-translate-y-0.5`
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-1.5">
                    {badges.map((b) => (
                      <div key={b.name} className="w-7 h-7 rounded-lg bg-paper-card dark:bg-paper-cardDark border border-border/80 dark:border-border-dark flex items-center justify-center p-1 shadow-subtle">
                        <img src={b.src} alt={b.name} className={`w-4 h-4 object-contain ${b.invert ? 'dark:invert' : ''}`} />
                      </div>
                    ))}
                  </div>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${isSelected ? 'bg-accent text-white' : 'bg-paper-card dark:bg-paper-cardDark text-ink dark:text-white border border-border dark:border-border-dark'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1.5 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent dark:text-accent-dark">
                      {svc.tag}
                    </span>
                    <span className="text-[10px] font-mono font-semibold text-muted">{svc.startingPrice}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-extrabold text-ink dark:text-white font-heading leading-snug">
                    {svc.title}
                  </h3>
                  <p className="text-xs text-muted dark:text-muted-dark line-clamp-2 leading-relaxed">
                    {svc.headline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Service Detailed Card */}
        <div className="studio-card p-6 sm:p-10 mb-14 sm:mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full bg-accent/10 dark:bg-accent/20 text-accent dark:text-accent-dark text-xs font-bold uppercase tracking-wider font-mono">
                    {selectedService.title}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-semibold">
                    {selectedService.startingPrice}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-heading leading-tight">
                  {selectedService.headline}
                </h3>
                <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                  {selectedService.description}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-paper dark:bg-paper-subtleDark border border-border dark:border-border-dark space-y-1">
                <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                  Delivery &amp; Scope Note:
                </p>
                <p className="text-xs sm:text-sm text-muted dark:text-muted-dark">
                  {selectedService.platformsNote}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate(`service-${selectedService.id}`)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent transition-all"
                  >
                    <span>Explore {selectedService.shortTitle}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setActiveModalService(selectedService)}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl border border-border dark:border-border-dark text-ink dark:text-gray-200 hover:border-accent text-sm font-medium transition-all"
                >
                  <span>View {selectedService.deliverables.length} Deliverables</span>
                </button>

                {onNavigate && (
                  <button
                    type="button"
                    onClick={() => onNavigate('pricing')}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-semibold text-accent hover:underline"
                  >
                    <span>See Pricing →</span>
                  </button>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark p-5 sm:p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white block pb-2 border-b border-border dark:border-border-dark">
                  Possible Deliverables
                </span>
                <ul className="space-y-2">
                  {selectedService.deliverables.slice(0, 7).map((deliv, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/85 dark:text-gray-300">
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-border dark:border-border-dark text-[11px] text-muted dark:text-muted-dark">
                <strong className="text-ink dark:text-gray-200">Boundary:</strong> {selectedService.notIncluded}
              </div>
            </div>
          </div>
        </div>

        {/* Comparison: Generic Template vs. DesignAngle */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-2 mb-8">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-heading">
              Why businesses choose{' '}
              <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.12em]">
                DesignAngle
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-muted dark:text-muted-dark">
              Clear positioning, honest scoping, and reliable delivery—without bloated agency overhead.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            <div className="rounded-3xl p-6 sm:p-8 bg-paper-subtle/70 dark:bg-paper-subtleDark/60 border border-border dark:border-border-dark space-y-5">
              <div className="pb-3 border-b border-border dark:border-border-dark">
                <span className="text-xs font-mono uppercase tracking-wider text-muted">Standard Option</span>
                <h4 className="text-xl font-bold text-ink/80 dark:text-gray-200 font-heading mt-1">
                  Generic Template / Cheap Build
                </h4>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-muted dark:text-muted-dark">
                {[
                  'Cookie-cutter layouts that look like every competitor',
                  'Cluttered navigation that hides key services and contact routes',
                  'Weak mobile experience for customers on the go',
                  'Missing technical SEO and structured business information',
                  'No ongoing update, backup, or maintenance plan'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <X className="w-4 h-4 text-red-500/80 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-accent/10 via-paper-card to-indigo-500/10 dark:from-accent/20 dark:via-paper-cardDark dark:to-indigo-900/20 border-2 border-accent/30 shadow-tactile space-y-5">
              <div className="pb-3 border-b border-accent/20 flex items-center justify-between">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-accent font-bold">Recommended</span>
                  <h4 className="text-xl font-extrabold text-ink dark:text-white font-heading mt-1">
                    With DesignAngle
                  </h4>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-accent text-white text-[10px] font-bold">
                  Founder-Led
                </span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-ink dark:text-gray-100 font-medium">
                {[
                  'Tailored UI/UX structured for your industry and customers',
                  'WordPress & Elementor or custom builds without unnecessary bloat',
                  'Clean technical SEO and AI Visibility (GEO) structure',
                  'Direct collaboration with Founder Nafiz & async walkthroughs',
                  'Transparent starting prices and ongoing care options'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Full Deliverables Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark p-6 sm:p-8 shadow-2xl space-y-6">
            <button
              type="button"
              onClick={() => setActiveModalService(null)}
              aria-label="Close modal"
              className="absolute top-5 right-5 p-2 rounded-xl border border-border dark:border-border-dark text-muted hover:text-ink dark:hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
                {activeModalService.tag} • {activeModalService.startingPrice}
              </span>
              <h3 className="text-2xl font-bold text-ink dark:text-white font-heading mt-1">
                {activeModalService.title}
              </h3>
              <p className="text-sm text-muted dark:text-muted-dark mt-2">
                {activeModalService.headline}
              </p>
            </div>

            <div className="space-y-2">
              {activeModalService.deliverables.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-paper dark:bg-paper-subtleDark text-xs sm:text-sm text-ink/90 dark:text-gray-200">
                  <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 dark:text-amber-200">
              <p className="font-bold">Scope Boundary:</p>
              <p>{activeModalService.notIncluded}</p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs text-muted dark:text-muted-dark">
                Timeline: <strong>{activeModalService.timeline}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setActiveModalService(null);
                  if (onOpenContact) onOpenContact();
                }}
                className="px-6 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent transition-all"
              >
                Discuss This Service
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
