import React, { useState } from 'react';
import { ShieldCheck, Compass, Workflow, UserCheck, ArrowRight, Sparkles, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function WhyHumanAgencySection({ onOpenContact }) {
  const [selectedAngle, setSelectedAngle] = useState(0);

  const pillars = [
    {
      num: '01',
      icon: Compass,
      title: 'Positioning & Buyer Psychology',
      short: 'Strategy before pixels',
      aiLimitation: 'AI tools generate generic, interchangeable buzzwords ("elevate your digital synergy") that make you sound like every other consultant.',
      ourValue: 'We interview you, dissect your consulting offer, and structure every headline and proof block around what high-ticket B2B buyers actually need to see before booking.'
    },
    {
      num: '02',
      icon: ShieldCheck,
      title: 'Accountability & 40-Point QA',
      short: 'Production-grade reliability',
      aiLimitation: 'AI-generated code often looks decent on one screen size while breaking on 375px mobile, leaking form validation, or failing WCAG contrast.',
      ourValue: 'Every DesignAngle build undergoes real-device testing, authenticated email delivery checks (SPF/DKIM), accessibility audits, and Core Web Vitals tuning before launch.'
    },
    {
      num: '03',
      icon: Workflow,
      title: 'Real Workflow Integration',
      short: 'Connected business systems',
      aiLimitation: 'A prompt cannot configure your WordPress staging environment, map custom HubSpot properties, or engineer a secure client onboarding portal.',
      ourValue: 'We connect your website, booking calendar, CRM, and Slack alerts into one reliable pipeline—and know when a simple plugin beats custom software.'
    },
    {
      num: '04',
      icon: UserCheck,
      title: 'An Architect Who Owns the Outcome',
      short: 'Zero prompt-fatigue',
      aiLimitation: 'When an AI-built site breaks after a plugin update or your practice pivots, you are stuck debugging code you did not write.',
      ourValue: 'You work directly with Founder & Lead Architect Nafiz—a dedicated partner who knows your stack, maintains your backups, and evolves your site as your firm grows.'
    }
  ];

  const active = pillars[selectedAngle];
  const ActiveIcon = active.icon;

  return (
    <section className="py-16 sm:py-20 md:py-28 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark transition-colors duration-300 relative overflow-hidden">
      {/* Subtle Ambient Accent */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent/8 rounded-full blur-[130px] pointer-events-none -z-0" />

      <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            <span className="text-accent">&gt;</span>
            <span>Beyond AI Generation</span>
            <span className="text-accent">&lt;</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading leading-[1.12]">
            AI can generate pages. It cannot architect{' '}
            <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.12em]">
              trust.
            </span>
          </h2>

          <p className="text-sm sm:text-lg text-muted dark:text-muted-dark leading-relaxed max-w-2xl mx-auto">
            Anyone can spin up a generic website with AI in ten minutes. Here is why serious consultants still partner with DesignAngle when their reputation and client pipeline are on the line.
          </p>
        </div>

        {/* Interactive 2-Column Value Explorer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: 4 Selectable Value Pillars */}
          <div className="lg:col-span-5 space-y-3">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selectedAngle === idx;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setSelectedAngle(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-start gap-3.5 ${
                    isSelected
                      ? 'border-accent bg-paper-card dark:bg-paper-cardDark shadow-tactile ring-2 ring-accent/15'
                      : 'border-border dark:border-border-dark bg-paper-card/60 dark:bg-paper-cardDark/60 hover:border-accent/40'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-accent text-white shadow-sm'
                        : 'bg-paper dark:bg-paper-subtleDark text-muted border border-border dark:border-border-dark'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-accent dark:text-accent-dark block">
                      {item.num} / {item.short}
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold text-ink dark:text-white font-heading leading-snug mt-0.5">
                      {item.title}
                    </h3>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Deep Comparison Card (AI Prompt vs. DesignAngle Partner) */}
          <div className="lg:col-span-7 studio-card p-6 sm:p-9 flex flex-col justify-between space-y-6">
            <div className="space-y-6 animate-fade-in" key={selectedAngle}>
              <div className="flex items-center justify-between pb-4 border-b border-border dark:border-border-dark">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted block">
                      Pillar {active.num}
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-ink dark:text-white font-heading">
                      {active.title}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Where AI Alone Falls Short */}
              <div className="p-4 sm:p-5 rounded-2xl bg-red-500/5 border border-red-500/15 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-red-600 dark:text-red-400">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>Where DIY &amp; AI Generators Fall Short</span>
                </div>
                <p className="text-xs sm:text-sm text-muted dark:text-muted-dark leading-relaxed">
                  {active.aiLimitation}
                </p>
              </div>

              {/* The DesignAngle Value */}
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-accent/10 to-emerald-500/10 border border-accent/25 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-accent dark:text-accent-dark">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>What You Get With DesignAngle</span>
                </div>
                <p className="text-xs sm:text-sm text-ink dark:text-gray-100 font-medium leading-relaxed">
                  {active.ourValue}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-border dark:border-border-dark flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-muted dark:text-muted-dark">
                <strong className="text-ink dark:text-white">Our stance:</strong> AI accelerates our internal workflow—so we spend more time on your strategy, testing, and outcome.
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  if (onOpenContact) {
                    e.preventDefault();
                    onOpenContact();
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-ink hover:bg-ink-light dark:bg-accent dark:hover:bg-accent-hover text-white text-xs sm:text-sm font-semibold btn-tactile shrink-0 transition-all"
              >
                <span>Work With Us</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
