import React, { useState } from 'react';
import {
  Calculator,
  Check,
  ArrowRight,
  TrendingUp,
  Copy,
  Layers,
  Calendar,
  Zap,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Clock
} from 'lucide-react';

export default function ProjectEstimator({ onApplyEstimate }) {
  const [activeTab, setActiveTab] = useState('estimator');
  const [copied, setCopied] = useState(false);

  // Scope Estimator States
  const [projectType, setProjectType] = useState('WordPress Web Design');
  const [scale, setScale] = useState('Standard (5–8 pages)');
  const [integrations, setIntegrations] = useState(['Calendly Booking', 'Form-to-CRM Webhook']);
  const [timeline, setTimeline] = useState('Standard (4–6 wks)');

  // ROI Calculator States
  const [monthlyVisitors, setMonthlyVisitors] = useState(1500);
  const [dealValue, setDealValue] = useState(15000);
  const [conversionLift, setConversionLift] = useState(1.2);

  const additionalClientsPerYear = Math.max(1, Math.round((monthlyVisitors * (conversionLift / 100) * 12) * 0.15));
  const estimatedAnnualValue = additionalClientsPerYear * dealValue;

  const serviceOptions = [
    {
      title: 'Website Design',
      subtitle: 'Custom UI/UX & conversion design',
      duration: '2–4 wks',
      icon: '/logo_icon/visual-studio-code.svg',
      invertDark: false,
      stack: [
        { name: 'UI System', icon: '/logo_icon/visual-studio-code.svg', invert: false },
        { name: 'JavaScript', icon: '/logo_icon/javascript.svg', invert: false },
        { name: 'Claude QA', icon: '/logo_icon/claude.svg', invert: false },
      ],
      baseDeliverables: [
        'Information architecture & responsive wireframes',
        'Custom brand-aligned UI/UX across all breakpoints',
        'Design system tokens & conversion CTA hierarchy',
      ],
    },
    {
      title: 'Website Development',
      subtitle: 'Fast, scalable coded websites & CMS',
      duration: '3–6 wks',
      icon: '/logo_icon/javascript.svg',
      invertDark: false,
      stack: [
        { name: 'Next.js', icon: '/logo_icon/nextdotjs.svg', invert: true },
        { name: 'JavaScript', icon: '/logo_icon/javascript.svg', invert: false },
        { name: 'Node.js', icon: '/logo_icon/nodejs.svg', invert: false },
      ],
      baseDeliverables: [
        'Clean semantic frontend & responsive build',
        'Technical SEO, Open Graph & Core Web Vitals tuning',
        'Form validation, security & production launch QA',
      ],
    },
    {
      title: 'WordPress Web Design',
      subtitle: 'Elementor, WooCommerce & easy edits',
      duration: '2–5 wks',
      icon: '/logo_icon/icons8-wordpress-94.png',
      invertDark: false,
      stack: [
        { name: 'WordPress', icon: '/logo_icon/icons8-wordpress-94.png', invert: false },
        { name: 'JavaScript', icon: '/logo_icon/javascript.svg', invert: false },
        { name: 'VS Code QA', icon: '/logo_icon/visual-studio-code.svg', invert: false },
      ],
      baseDeliverables: [
        'Lightweight WordPress + Elementor global setup',
        'Custom responsive templates & lead-capture forms',
        'Caching, security hardening & handover video guide',
      ],
    },
    {
      title: 'Custom Web Application',
      subtitle: 'React / Next.js portals & dashboards',
      duration: '5–10 wks',
      icon: '/logo_icon/nextdotjs.svg',
      invertDark: true,
      stack: [
        { name: 'Next.js', icon: '/logo_icon/nextdotjs.svg', invert: true },
        { name: 'Node.js', icon: '/logo_icon/nodejs.svg', invert: false },
        { name: 'JavaScript', icon: '/logo_icon/javascript.svg', invert: false },
      ],
      baseDeliverables: [
        'Technical architecture & role-based auth spec',
        'Custom React / Next.js portal or SaaS UI',
        'Server-side validation & cloud deployment pipeline',
      ],
    },
    {
      title: 'Website Redesign',
      subtitle: 'Modernize outdated site & boost speed',
      duration: '3–5 wks',
      icon: '/logo_icon/claude.svg',
      invertDark: false,
      stack: [
        { name: 'WordPress', icon: '/logo_icon/icons8-wordpress-94.png', invert: false },
        { name: 'Next.js', icon: '/logo_icon/nextdotjs.svg', invert: true },
        { name: 'Codex Verify', icon: '/logo_icon/codex.svg', invert: true },
      ],
      baseDeliverables: [
        'Full UX, speed & conversion bottleneck audit',
        'Modern visual refresh preserving SEO 301 redirects',
        'Core Web Vitals upgrade (sub-1.2s LCP target)',
      ],
    },
    {
      title: 'Website Maintenance',
      subtitle: 'Monthly care, backups & 24/7 uptime',
      duration: 'Monthly',
      icon: '/logo_icon/nodejs.svg',
      invertDark: false,
      stack: [
        { name: 'WordPress', icon: '/logo_icon/icons8-wordpress-94.png', invert: false },
        { name: 'VS Code QA', icon: '/logo_icon/visual-studio-code.svg', invert: false },
        { name: 'Node.js', icon: '/logo_icon/nodejs.svg', invert: false },
      ],
      baseDeliverables: [
        'Weekly managed updates & daily cloud backups',
        '24/7 uptime monitoring & security hardening',
        'Monthly speed audit & dedicated edit hours',
      ],
    },
  ];

  const scaleTiers = [
    {
      label: 'Focused (Landing Page)',
      short: 'Focused',
      detail: '1–3 high-impact sections',
      level: 1,
    },
    {
      label: 'Standard (5–8 pages)',
      short: 'Standard',
      detail: 'Full practice & service suite',
      level: 2,
    },
    {
      label: 'Comprehensive (10+ pages / Portal)',
      short: 'Comprehensive',
      detail: 'Multi-service + portal flows',
      level: 3,
    },
  ];

  const availableIntegrations = [
    { id: 'Calendly Booking', label: 'Calendly / SavvyCal Scheduling', tag: 'Booking' },
    { id: 'Form-to-CRM Webhook', label: 'Form-to-CRM Sync (HubSpot / Notion)', tag: 'CRM' },
    { id: 'Slack Alerts', label: 'Instant Slack Lead Notifications', tag: 'Alerts' },
    { id: 'Client Intake Hub', label: 'Private Client Onboarding Intake', tag: 'Portal' },
    { id: 'KPI Dashboard', label: 'Custom Reporting / KPI View', tag: 'Data' },
  ];

  const toggleIntegration = (id) => {
    setIntegrations((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeServiceObj = serviceOptions.find((s) => s.title === projectType) || serviceOptions[0];
  const activeScaleObj = scaleTiers.find((t) => t.label === scale) || scaleTiers[1];

  // Dynamic complexity score (1 to 5 segments)
  const complexitySegments = Math.min(
    5,
    activeScaleObj.level + (integrations.length >= 3 ? 2 : integrations.length >= 1 ? 1 : 0)
  );

  const buildBriefText = () =>
    `DesignAngle Scope Brief:\n• Service: ${projectType}\n• Scale: ${scale}\n• Integrations: ${integrations.join(', ') || 'Standard Email Form'}\n• Target Timeline: ${timeline}\n• Recommended Stack: ${activeServiceObj.stack.map((s) => s.name).join(', ')}`;

  const handleCopyBrief = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleApply = (e) => {
    e.preventDefault();
    if (onApplyEstimate) {
      onApplyEstimate({
        service: projectType,
        description: `Hi DesignAngle, I configured this scope in your Interactive Planning Engine:\n- Service: ${projectType}\n- Scale: ${scale}\n- Integrations: ${integrations.join(', ') || 'None'}\n- Target Timeline: ${timeline}`,
      });
    }
    const contactEl = document.querySelector('#contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="estimator" className="py-16 sm:py-20 md:py-28 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark transition-colors duration-300 relative overflow-hidden">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            <span className="text-accent">&gt;</span>
            <span>Interactive Planning Engine</span>
            <span className="text-accent">&lt;</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading">
            Scope your project &amp;{' '}
            <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.1em]">
              blueprint
            </span>
          </h2>

          <p className="text-sm sm:text-lg text-muted dark:text-muted-dark leading-relaxed">
            Configure your deliverables interactively to preview your recommended architecture, stack, and export a structured brief directly to our team.
          </p>

          {/* Mode Tabs */}
          <div className="inline-flex flex-wrap justify-center p-1.5 rounded-2xl bg-paper-card dark:bg-paper-cardDark border border-border dark:border-border-dark mt-2 shadow-subtle gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('estimator')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'estimator'
                  ? 'bg-ink text-white dark:bg-accent shadow-sm'
                  : 'text-muted hover:text-ink dark:hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Scope &amp; Deliverables Estimator</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('roi')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'roi'
                  ? 'bg-ink text-white dark:bg-accent shadow-sm'
                  : 'text-muted hover:text-ink dark:hover:text-white'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Conversion ROI Calculator</span>
            </button>
          </div>
        </div>

        {/* TAB 1: PREMIUM INTERACTIVE BLUEPRINT STUDIO */}
        {activeTab === 'estimator' ? (
          <div className="max-w-5xl mx-auto studio-card p-5 sm:p-8 lg:p-10 animate-fade-in">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* LEFT: INTERACTIVE CONFIGURATOR (7 Cols) */}
              <div className="lg:col-span-7 space-y-7">
                {/* Step 1: Primary Service Cards */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                      01 / Select Primary Solution
                    </label>
                    <span className="text-[11px] font-mono text-accent font-semibold">Required</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {serviceOptions.map((svc) => {
                      const isActive = projectType === svc.title;
                      return (
                        <button
                          key={svc.title}
                          type="button"
                          onClick={() => setProjectType(svc.title)}
                          className={`p-4 rounded-2xl border text-left transition-all duration-200 flex items-start gap-3.5 group ${
                            isActive
                              ? 'border-accent bg-accent/5 dark:bg-accent/15 ring-2 ring-accent/20 shadow-subtle'
                              : 'border-border dark:border-border-dark bg-paper/60 dark:bg-paper-subtleDark/60 hover:border-accent/40'
                          }`}
                        >
                          <div className="w-10 h-10 rounded-xl bg-paper-card dark:bg-paper-cardDark border border-border dark:border-border-dark flex items-center justify-center p-2 shrink-0 shadow-subtle">
                            <img
                              src={svc.icon}
                              alt={svc.title}
                              className={`w-6 h-6 object-contain ${svc.invertDark ? 'dark:invert' : ''}`}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs sm:text-sm font-bold text-ink dark:text-white font-heading leading-snug">
                                {svc.title}
                              </span>
                            </div>
                            <p className="text-[11px] text-muted dark:text-muted-dark mt-0.5 line-clamp-1">
                              {svc.subtitle}
                            </p>
                            <span className="inline-block mt-1.5 text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-paper-card dark:bg-paper-cardDark border border-border/70 dark:border-border-dark text-muted">
                              {svc.duration}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Architecture Scale Tier */}
                <div className="space-y-3">
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white block">
                    02 / Architecture Scale
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {scaleTiers.map((tier) => {
                      const isActive = scale === tier.label;
                      return (
                        <button
                          key={tier.label}
                          type="button"
                          onClick={() => setScale(tier.label)}
                          className={`p-3.5 rounded-2xl border text-left transition-all ${
                            isActive
                              ? 'border-accent bg-accent/5 dark:bg-accent/15 ring-2 ring-accent/20'
                              : 'border-border dark:border-border-dark bg-paper/50 dark:bg-paper-subtleDark/50 hover:border-accent/40'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className={`text-xs font-bold font-heading ${isActive ? 'text-accent dark:text-accent-dark' : 'text-ink dark:text-white'}`}>
                              {tier.short}
                            </span>
                            <div className="flex gap-0.5">
                              {[1, 2, 3].map((dot) => (
                                <span
                                  key={dot}
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    dot <= tier.level ? 'bg-accent' : 'bg-border dark:bg-border-dark'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-[11px] text-muted dark:text-muted-dark leading-snug">
                            {tier.detail}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3: Interactive Toggle Switches for Integrations */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                      03 / Workflow &amp; Tool Integrations
                    </label>
                    <span className="text-[11px] font-mono text-muted">
                      {integrations.length} active
                    </span>
                  </div>

                  <div className="space-y-2">
                    {availableIntegrations.map((item) => {
                      const isChecked = integrations.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="switch"
                          aria-checked={isChecked}
                          onClick={() => toggleIntegration(item.id)}
                          className={`w-full p-3 sm:p-3.5 rounded-2xl border flex items-center justify-between gap-3 transition-all text-left ${
                            isChecked
                              ? 'border-accent/50 bg-accent/5 dark:bg-accent/15'
                              : 'border-border dark:border-border-dark bg-paper/40 dark:bg-paper-subtleDark/40 hover:border-accent/30'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold shrink-0 ${
                              isChecked ? 'bg-accent text-white' : 'bg-paper-card dark:bg-paper-cardDark text-muted border border-border dark:border-border-dark'
                            }`}>
                              {item.tag}
                            </span>
                            <span className={`text-xs sm:text-sm truncate ${isChecked ? 'font-semibold text-ink dark:text-white' : 'text-muted dark:text-muted-dark'}`}>
                              {item.label}
                            </span>
                          </div>

                          {/* Sleek Studio Toggle Pill */}
                          <div
                            className={`w-10 h-5.5 rounded-full p-0.5 transition-colors shrink-0 flex items-center ${
                              isChecked ? 'bg-accent justify-end' : 'bg-border dark:bg-border-dark justify-start'
                            }`}
                          >
                            <span className="w-4 h-4 rounded-full bg-white shadow-sm transition-transform" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 4: Launch Cadence */}
                <div className="space-y-3">
                  <label className="text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white block">
                    04 / Target Launch Window
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Fast Track (2–3 wks)', 'Standard (4–6 wks)', 'Flexible'].map((t) => {
                      const isActive = timeline === t;
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTimeline(t)}
                          className={`py-2.5 px-2 sm:px-3 rounded-xl text-[11px] sm:text-xs text-center border font-semibold transition-all ${
                            isActive
                              ? 'border-accent bg-ink text-white dark:bg-accent shadow-sm'
                              : 'border-border dark:border-border-dark text-muted hover:border-accent/40'
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* RIGHT: LIVE DARK PROJECT BLUEPRINT CARD (5 Cols) */}
              <div className="lg:col-span-5 rounded-3xl bg-ink-deep text-white p-6 sm:p-7 border border-white/10 shadow-elevated-dark flex flex-col justify-between space-y-6 lg:sticky lg:top-24">
                <div className="space-y-5">
                  {/* Blueprint Header */}
                  <div className="flex items-center justify-between pb-3.5 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                        Live Project Blueprint
                      </span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-accent/25 text-indigo-200 text-[10px] font-mono font-bold">
                      Fixed-Scope
                    </span>
                  </div>

                  {/* Scope Complexity Meter */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-gray-400">Architecture Load</span>
                      <span className="text-emerald-400 font-bold">
                        {complexitySegments <= 2 ? 'Lean & Agile' : complexitySegments <= 4 ? 'Balanced System' : 'Full Suite'}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map((seg) => (
                        <div
                          key={seg}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            seg <= complexitySegments ? 'bg-accent' : 'bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Recommended Tech Stack with Real /logo_icon */}
                  <div className="space-y-2">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 block">
                      Recommended Stack
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeServiceObj.stack.map((tech) => (
                        <div
                          key={tech.name}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs font-medium text-gray-200"
                        >
                          <img
                            src={tech.icon}
                            alt={tech.name}
                            className={`w-3.5 h-3.5 object-contain ${tech.invert ? 'invert' : ''}`}
                          />
                          <span>{tech.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Dynamic Deliverables Output */}
                  <div className="space-y-2.5 pt-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400 block">
                      Included In This Scope
                    </span>
                    <ul className="space-y-2 text-xs text-gray-200">
                      {activeServiceObj.baseDeliverables.map((deliv, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                          <span>{deliv}</span>
                        </li>
                      ))}
                      {integrations.slice(0, 3).map((intg) => (
                        <li key={intg} className="flex items-start gap-2 text-indigo-200">
                          <Zap className="w-3.5 h-3.5 text-accent-dark mt-0.5 shrink-0" />
                          <span>Integration: {intg}</span>
                        </li>
                      ))}
                      {integrations.length > 3 && (
                        <li className="text-[11px] font-mono text-gray-400 pl-5">
                          + {integrations.length - 3} more integration(s)
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Summary Metadata Strip */}
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-[10px] text-gray-400 block">Scale Tier</span>
                      <span className="font-bold text-white">{activeScaleObj.short}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 block">Target Window</span>
                      <span className="font-bold text-white">{timeline}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-2.5 pt-2">
                  <button
                    type="button"
                    onClick={handleApply}
                    className="relative overflow-hidden w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent transition-all group"
                  >
                    <span className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:animate-shimmer pointer-events-none"></span>
                    <span>Export Brief to Inquiry Form</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-gray-300 transition-all"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Scope Brief Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Scope Summary</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* TAB 2: CONVERSION ROI CALCULATOR */
          <div className="max-w-3xl mx-auto studio-card p-6 sm:p-10 animate-fade-in space-y-8">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span className="text-ink dark:text-white">Monthly Website Visitors:</span>
                  <span className="font-mono text-accent text-base">{monthlyVisitors.toLocaleString()} / mo</span>
                </div>
                <input
                  type="range"
                  min="200"
                  max="10000"
                  step="100"
                  value={monthlyVisitors}
                  onChange={(e) => setMonthlyVisitors(Number(e.target.value))}
                  className="w-full h-2 bg-paper dark:bg-paper-subtleDark rounded-lg appearance-none cursor-pointer accent-accent"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span className="text-ink dark:text-white">Average Consulting Engagement Size:</span>
                  <span className="font-mono text-emerald-600 dark:text-emerald-400 text-base">${dealValue.toLocaleString()} USD</span>
                </div>
                <input
                  type="range"
                  min="3000"
                  max="50000"
                  step="1000"
                  value={dealValue}
                  onChange={(e) => setDealValue(Number(e.target.value))}
                  className="w-full h-2 bg-paper dark:bg-paper-subtleDark rounded-lg appearance-none cursor-pointer accent-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                  <span className="text-ink dark:text-white">Estimated Qualification Lift:</span>
                  <span className="font-mono text-indigo-600 dark:text-indigo-400 text-base">+{conversionLift}% lift</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="3.0"
                  step="0.1"
                  value={conversionLift}
                  onChange={(e) => setConversionLift(Number(e.target.value))}
                  className="w-full h-2 bg-paper dark:bg-paper-subtleDark rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-paper to-accent/5 dark:from-paper-subtleDark dark:to-accent/15 border border-accent/25 space-y-4 text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-muted font-mono">
                Illustrative Annual Pipeline Opportunity
              </span>
              <p className="text-3xl sm:text-5xl font-extrabold text-ink dark:text-white font-heading font-mono">
                +${estimatedAnnualValue.toLocaleString()} <span className="text-sm font-sans text-muted">/ yr</span>
              </p>
              <p className="text-xs text-muted max-w-md mx-auto leading-relaxed">
                Illustrative estimate based on converting ~{additionalClientsPerYear} additional client engagement(s) per year through clearer positioning and frictionless intake.
              </p>

              <button
                type="button"
                onClick={handleApply}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-semibold btn-tactile-accent transition-all"
              >
                <span>Discuss Your Target Outcomes</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
