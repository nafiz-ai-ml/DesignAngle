import React, { useState, useEffect } from 'react';
import {
  Send,
  CheckCircle2,
  Calendar,
  Mail,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Copy,
  Check,
  Video,
  MessageSquare,
  FileText,
  HelpCircle,
  Lock
} from 'lucide-react';

export default function ContactSection({ prepopulatedData, onOpenPrivacy }) {
  const [step, setStep] = useState(1); // 1: Scope, 2: Project Brief, 3: Contact Details
  const [estimatorLoaded, setEstimatorLoaded] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Website Design',
    budget: '$5,000 – $10,000',
    description: '',
    contactMethod: 'Discovery Video Call',
    website_trap: '' // honeypot
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prepopulatedData) {
      setFormData((prev) => ({
        ...prev,
        service: prepopulatedData.service || prev.service,
        description: prepopulatedData.description || prev.description
      }));
      setEstimatorLoaded(true);
      // If description is already prefilled from estimator, jump straight to Step 3 or Step 2 so user sees it
      if (prepopulatedData.description) {
        setStep(3);
      }
    }
  }, [prepopulatedData]);

  const serviceCards = [
    {
      title: 'Website Design',
      desc: 'Bespoke UI/UX & conversion landing pages',
      icon: '/logo_icon/visual-studio-code.svg',
      invert: false,
    },
    {
      title: 'Website Development',
      desc: 'Fast, scalable coded sites & CMS builds',
      icon: '/logo_icon/javascript.svg',
      invert: false,
    },
    {
      title: 'WordPress Web Design',
      desc: 'Elementor, WooCommerce & easy editing',
      icon: '/logo_icon/icons8-wordpress-94.png',
      invert: false,
    },
    {
      title: 'Custom Web Application',
      desc: 'React / Next.js portals, SaaS & dashboards',
      icon: '/logo_icon/nextdotjs.svg',
      invert: true,
    },
    {
      title: 'Website Redesign',
      desc: 'Modernize outdated sites & boost speed',
      icon: '/logo_icon/claude.svg',
      invert: false,
    },
    {
      title: 'Website Maintenance',
      desc: 'Monthly updates, backups & 24/7 monitoring',
      icon: '/logo_icon/nodejs.svg',
      invert: false,
    },
    {
      title: 'Not Sure Yet / Needs Scoping',
      desc: 'Let us recommend the simplest reliable path',
      icon: null,
      invert: false,
    },
  ];

  const budgetOptions = [
    '$2,500 – $5,000',
    '$5,000 – $10,000',
    '$10,000 – $25,000',
    '$25,000+',
    'Not Sure Yet'
  ];

  const contactMethods = [
    { id: 'Discovery Video Call', label: '25-Min Video Call', icon: Video },
    { id: 'Async Loom Audit', label: 'Async Loom Video', icon: MessageSquare },
    { id: 'Detailed Email Proposal', label: 'Email Discussion', icon: Mail },
  ];

  const quickPrompts = [
    'Our current website feels outdated and does not reflect our advisory expertise.',
    'We need a private client onboarding portal to replace manual PDFs and emails.',
    'We want website inquiries to sync automatically into our CRM and calendar.'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('inquiries@designangle.agency');
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    }
  };

  const validateStep = (targetStep) => {
    const errs = {};
    if (targetStep === 2) {
      if (!formData.description.trim()) {
        errs.description = 'Please describe your project goals or current bottleneck.';
      } else if (formData.description.trim().length < 15) {
        errs.description = 'Please share at least 15 characters so we can review properly.';
      }
    }
    if (targetStep === 3) {
      if (!formData.name.trim()) {
        errs.name = 'Please enter your full name.';
      }
      if (!formData.email.trim()) {
        errs.email = 'Please enter your work email.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        errs.email = 'Please enter a valid work email address.';
      }
      if (!formData.description.trim() || formData.description.trim().length < 15) {
        errs.description = 'Project description is required (at least 15 characters).';
      }
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      if (validateStep(2)) {
        setStep(3);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (formData.website_trap) {
      setSubmitted(true);
      return;
    }

    if (!validateStep(3)) {
      if (errors.description) setStep(2);
      return;
    }

    setSubmitting(true);

    const payload = {
      timestamp: new Date().toISOString(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      company: formData.company.trim() || 'Not provided',
      service: formData.service,
      budget: formData.budget,
      contactMethod: formData.contactMethod,
      description: formData.description.trim(),
    };

    try {
      const sheetWebhookUrl = import.meta.env.VITE_GOOGLE_SHEET_WEBHOOK_URL;
      if (sheetWebhookUrl) {
        await fetch(sheetWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
      }

      const storedInquiries = JSON.parse(localStorage.getItem('designangle_inquiries') || '[]');
      storedInquiries.push(payload);
      localStorage.setItem('designangle_inquiries', JSON.stringify(storedInquiries));

      setSubmitting(false);
      setSubmitted(true);
    } catch (err) {
      console.error('Submission error:', err);
      setSubmitting(false);
      setSubmitError('Network error while sending your inquiry. Please try again or email inquiries@designangle.agency directly.');
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      company: '',
      service: 'Website Design & Development',
      budget: '$5,000 – $10,000',
      description: '',
      contactMethod: 'Discovery Video Call',
      website_trap: ''
    });
    setStep(1);
    setEstimatorLoaded(false);
    setSubmitted(false);
    setErrors({});
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-28 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark transition-colors duration-300 relative overflow-hidden">
      {/* Subtle Ambient Accent Glow */}
      <div className="absolute -bottom-24 left-1/3 w-[520px] h-[360px] bg-accent/10 dark:bg-accent/15 rounded-full blur-[130px] pointer-events-none -z-0" />

      <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN: Editorial Context, 3-Step Next Timeline & Founder Direct */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
                <span className="text-accent">&gt;</span>
                <span>Start A Conversation</span>
                <span className="text-accent">&lt;</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading leading-[1.1]">
                Let&apos;s architect your next{' '}
                <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.12em]">
                  digital move
                </span>
              </h2>

              <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                Tell us about your consulting practice and what you want to improve. We review every inquiry personally—no automated sales bots.
              </p>

              {/* Live Availability Status Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Accepting Q1–Q2 consulting engagements</span>
              </div>
            </div>

            {/* What Happens After You Submit (3-Step Vertical Timeline) */}
            <div className="studio-card p-5 sm:p-6 space-y-4">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink dark:text-white block pb-2 border-b border-border dark:border-border-dark">
                What happens after you submit
              </span>

              <div className="space-y-4">
                {[
                  {
                    num: '01',
                    title: 'Personal Review (< 24 hrs)',
                    desc: 'Nafiz audits your current website, inquiry journey, and brief.'
                  },
                  {
                    num: '02',
                    title: '25-Min Discovery Call',
                    desc: 'We discuss positioning, scope boundaries, and simplest reliable tech.'
                  },
                  {
                    num: '03',
                    title: 'Fixed-Scope Roadmap',
                    desc: 'You receive an itemized proposal with clear deliverables & timeline.'
                  }
                ].map((item) => (
                  <div key={item.num} className="flex items-start gap-3.5">
                    <span className="w-7 h-7 rounded-lg bg-accent/10 dark:bg-accent/20 text-accent dark:text-accent-dark font-mono text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                      {item.num}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-ink dark:text-white font-heading">
                        {item.title}
                      </p>
                      <p className="text-xs text-muted dark:text-muted-dark mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Founder Direct & 1-Click Email Copy */}
            <div className="p-4 sm:p-5 rounded-2xl border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/nafiz.png"
                  alt="Nafiz"
                  className="w-11 h-11 rounded-full object-cover object-top border border-border dark:border-border-dark shrink-0"
                />
                <div>
                  <p className="text-xs font-bold text-ink dark:text-white font-heading">
                    Prefer direct email?
                  </p>
                  <p className="text-xs font-mono text-accent dark:text-accent-dark">
                    inquiries@designangle.agency
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-xs font-semibold text-ink dark:text-gray-200 hover:border-accent transition-all shrink-0"
              >
                {emailCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: PREMIUM 3-STEP PROJECT INQUIRY & DISCOVERY WIZARD */}
          <div className="lg:col-span-7">
            <div className="studio-card overflow-hidden">
              {/* Top Progress Bar */}
              {!submitted && (
                <div className="h-1.5 w-full bg-paper-subtle dark:bg-paper-subtleDark">
                  <div
                    className="h-full bg-accent transition-all duration-500 ease-out"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
              )}

              <div className="p-6 sm:p-9 lg:p-10">
                {submitted ? (
                  /* CONFIRMATION RECEIPT STATE */
                  <div className="py-6 space-y-7 animate-fade-in">
                    <div className="flex flex-col items-center text-center space-y-3">
                      <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                        <CheckCircle2 className="w-9 h-9" />
                      </div>
                      <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                        Inquiry Logged Successfully
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-heading">
                        Thank you, {formData.name}.
                      </h3>
                      <p className="text-sm text-muted dark:text-muted-dark max-w-md">
                        Nafiz will personally review your brief and reply to <strong className="text-ink dark:text-white">{formData.email}</strong> within 24 business hours.
                      </p>
                    </div>

                    {/* Brief Receipt Card */}
                    <div className="p-5 rounded-2xl bg-paper dark:bg-paper-subtleDark border border-border dark:border-border-dark space-y-3 text-xs">
                      <div className="flex items-center justify-between pb-2 border-b border-border dark:border-border-dark font-mono font-bold text-ink dark:text-white">
                        <span>Submitted Brief Summary</span>
                        <span className="text-accent">{formData.budget}</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-muted dark:text-muted-dark">
                        <div>
                          <span className="block text-[10px] uppercase font-mono">Service</span>
                          <strong className="text-ink dark:text-gray-200">{formData.service}</strong>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase font-mono">Preferred Format</span>
                          <strong className="text-ink dark:text-gray-200">{formData.contactMethod}</strong>
                        </div>
                      </div>
                    </div>

                    {/* Immediate Calendar Booking CTA */}
                    <div className="p-5 rounded-2xl bg-gradient-to-br from-accent/10 to-indigo-500/10 border border-accent/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-sm font-bold text-ink dark:text-white font-heading flex items-center gap-1.5">
                          <Sparkles className="w-4 h-4 text-accent" />
                          <span>Want to skip the email back-and-forth?</span>
                        </p>
                        <p className="text-xs text-muted dark:text-muted-dark">
                          Book your 25-minute discovery call directly on our calendar.
                        </p>
                      </div>
                      <a
                        href="https://calendly.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-semibold btn-tactile-accent shrink-0"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Schedule Call</span>
                      </a>
                    </div>

                    <div className="text-center">
                      <button
                        type="button"
                        onClick={handleReset}
                        className="text-xs font-medium text-muted hover:text-ink dark:hover:text-white underline underline-offset-4"
                      >
                        Submit another inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  /* 3-STEP WIZARD FORM */
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Wizard Step Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border dark:border-border-dark">
                      <div>
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent">
                          Step 0{step} of 03
                        </span>
                        <h3 className="text-xl font-extrabold text-ink dark:text-white font-heading">
                          {step === 1 && 'Scope & Investment'}
                          {step === 2 && 'Project Goals & Context'}
                          {step === 3 && 'Your Contact Details'}
                        </h3>
                      </div>

                      {/* Clickable Stepper Pills */}
                      <div className="flex items-center gap-1.5">
                        {[
                          { num: 1, label: 'Scope' },
                          { num: 2, label: 'Brief' },
                          { num: 3, label: 'Details' },
                        ].map((s) => (
                          <button
                            key={s.num}
                            type="button"
                            onClick={() => {
                              if (s.num < step || (s.num === 2 && step === 1) || (s.num === 3 && validateStep(2))) {
                                setStep(s.num);
                              }
                            }}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold transition-all ${
                              step === s.num
                                ? 'bg-ink text-white dark:bg-accent'
                                : step > s.num
                                ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                                : 'bg-paper dark:bg-paper-subtleDark text-muted'
                            }`}
                          >
                            0{s.num} {s.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {estimatorLoaded && (
                      <div className="px-3.5 py-2 rounded-xl bg-accent/10 border border-accent/25 text-xs font-medium text-accent dark:text-accent-dark flex items-center justify-between gap-2">
                        <span>✦ Scope Estimator configuration loaded into your brief.</span>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="underline font-bold shrink-0"
                        >
                          Edit Scope
                        </button>
                      </div>
                    )}

                    {/* Honeypot */}
                    <input
                      type="text"
                      name="website_trap"
                      value={formData.website_trap}
                      onChange={handleChange}
                      tabIndex="-1"
                      autoComplete="off"
                      className="hidden"
                    />

                    {/* STEP 1: SERVICE & BUDGET */}
                    {step === 1 && (
                      <div className="space-y-6 animate-fade-in">
                        <div className="space-y-2.5">
                          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            What are we building together? <span className="text-red-500">*</span>
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {serviceCards.map((card) => {
                              const isSelected = formData.service === card.title;
                              return (
                                <button
                                  key={card.title}
                                  type="button"
                                  onClick={() => setFormData((prev) => ({ ...prev, service: card.title }))}
                                  className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3 ${
                                    isSelected
                                      ? 'border-accent bg-accent/5 dark:bg-accent/15 ring-2 ring-accent/20 shadow-subtle'
                                      : 'border-border dark:border-border-dark bg-paper/50 dark:bg-paper-subtleDark/50 hover:border-accent/40'
                                  }`}
                                >
                                  <div className="w-9 h-9 rounded-xl bg-paper-card dark:bg-paper-cardDark border border-border dark:border-border-dark flex items-center justify-center p-1.5 shrink-0">
                                    {card.icon ? (
                                      <img
                                        src={card.icon}
                                        alt={card.title}
                                        className={`w-5 h-5 object-contain ${card.invert ? 'dark:invert' : ''}`}
                                      />
                                    ) : (
                                      <HelpCircle className="w-4 h-4 text-accent" />
                                    )}
                                  </div>
                                  <div>
                                    <span className="text-xs sm:text-sm font-bold text-ink dark:text-white font-heading block leading-snug">
                                      {card.title}
                                    </span>
                                    <span className="text-[11px] text-muted dark:text-muted-dark block mt-0.5">
                                      {card.desc}
                                    </span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            Approximate Budget Range (USD)
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {budgetOptions.map((b) => (
                              <button
                                key={b}
                                type="button"
                                onClick={() => setFormData((prev) => ({ ...prev, budget: b }))}
                                className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                                  formData.budget === b
                                    ? 'border-accent bg-ink text-white dark:bg-accent shadow-sm'
                                    : 'border-border dark:border-border-dark bg-paper/50 dark:bg-paper-subtleDark/50 text-muted hover:border-accent/40'
                                }`}
                              >
                                {b}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="pt-2 flex justify-end">
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent transition-all"
                          >
                            <span>Continue to Project Brief</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 2: PROJECT DESCRIPTION & CONTACT PREFERENCE */}
                    {step === 2 && (
                      <div className="space-y-6 animate-fade-in">
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <label htmlFor="description" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                              Project Goals &amp; Bottlenecks <span className="text-red-500">*</span>
                            </label>
                            <span className="text-[11px] font-mono text-muted">
                              {formData.description.length} chars
                            </span>
                          </div>

                          <textarea
                            id="description"
                            name="description"
                            rows="4"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Tell us about your consulting practice, what problem needs solving, and your ideal launch window..."
                            className={`w-full px-4 py-3 rounded-2xl text-sm border bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 transition-all ${
                              errors.description
                                ? 'border-red-500'
                                : 'border-border dark:border-border-dark focus:border-accent focus:ring-2 focus:ring-accent/20'
                            }`}
                          ></textarea>
                          {errors.description && <p className="text-xs text-red-500">{errors.description}</p>}

                          {/* Quick Starter Prompts */}
                          <div className="space-y-1.5 pt-1">
                            <span className="text-[11px] font-mono text-muted block">Quick-add context:</span>
                            <div className="flex flex-wrap gap-1.5">
                              {quickPrompts.map((prompt, i) => (
                                <button
                                  key={i}
                                  type="button"
                                  onClick={() =>
                                    setFormData((prev) => ({
                                      ...prev,
                                      description: prev.description ? `${prev.description}\n${prompt}` : prompt
                                    }))
                                  }
                                  className="text-left px-2.5 py-1 rounded-lg bg-paper dark:bg-paper-subtleDark border border-border dark:border-border-dark text-[11px] text-muted hover:text-ink dark:hover:text-white hover:border-accent/40 transition-colors"
                                >
                                  + {prompt.slice(0, 42)}...
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2.5">
                          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            Preferred Next Step
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {contactMethods.map((m) => {
                              const Icon = m.icon;
                              const isSelected = formData.contactMethod === m.id;
                              return (
                                <button
                                  key={m.id}
                                  type="button"
                                  onClick={() => setFormData((prev) => ({ ...prev, contactMethod: m.id }))}
                                  className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                                    isSelected
                                      ? 'border-accent bg-accent/10 text-accent dark:text-accent-dark'
                                      : 'border-border dark:border-border-dark text-muted hover:border-accent/40'
                                  }`}
                                >
                                  <Icon className="w-4 h-4 shrink-0" />
                                  <span>{m.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {submitError && (
                          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/25 text-xs text-red-600 dark:text-red-400">
                            {submitError}
                          </div>
                        )}

                        <div className="pt-2 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl border border-border dark:border-border-dark text-xs font-semibold text-ink dark:text-gray-200 hover:border-accent transition-all"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Back</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent transition-all"
                          >
                            <span>Final Step: Your Details</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: CONTACT DETAILS & SUBMIT */}
                    {step === 3 && (
                      <div className="space-y-5 animate-fade-in">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label htmlFor="name" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                              Full Name <span className="text-red-500">*</span>
                            </label>
                            <input
                              id="name"
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="e.g. Sarah Jenkins"
                              className={`w-full px-4 py-3 rounded-xl text-sm border bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 transition-all ${
                                errors.name
                                  ? 'border-red-500'
                                  : 'border-border dark:border-border-dark focus:border-accent focus:ring-2 focus:ring-accent/20'
                              }`}
                            />
                            {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                          </div>

                          <div className="space-y-1.5">
                            <label htmlFor="email" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                              Work Email <span className="text-red-500">*</span>
                            </label>
                            <input
                              id="email"
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="sarah@advisoryfirm.com"
                              className={`w-full px-4 py-3 rounded-xl text-sm border bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 transition-all ${
                                errors.email
                                  ? 'border-red-500'
                                  : 'border-border dark:border-border-dark focus:border-accent focus:ring-2 focus:ring-accent/20'
                              }`}
                            />
                            {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="company" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            Company or Website URL (Optional)
                          </label>
                          <input
                            id="company"
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="e.g. Jenkins Operations Advisory (https://...)"
                            className="w-full px-4 py-3 rounded-xl text-sm border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                          />
                        </div>

                        {/* Compact Review Strip */}
                        <div className="p-3.5 rounded-2xl bg-paper dark:bg-paper-subtleDark border border-border dark:border-border-dark flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="space-y-0.5">
                            <span className="text-[10px] font-mono uppercase text-muted block">Selected Scope</span>
                            <span className="font-bold text-ink dark:text-white">{formData.service}</span>
                            <span className="text-muted"> • {formData.budget}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="text-xs font-semibold text-accent hover:underline"
                          >
                            Change
                          </button>
                        </div>

                        {/* Privacy Notice */}
                        <div className="flex items-start gap-2 text-[11px] text-muted dark:text-muted-dark leading-normal">
                          <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                          <span>
                            We store only the information needed to respond to your inquiry and never share your details. Read our{' '}
                            <button
                              type="button"
                              onClick={onOpenPrivacy}
                              className="text-accent underline hover:text-accent-hover font-medium"
                            >
                              Privacy Policy
                            </button>.
                          </span>
                        </div>

                        {submitError && (
                          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/25 text-xs text-red-600 dark:text-red-400">
                            {submitError}
                          </div>
                        )}

                        <div className="pt-2 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl border border-border dark:border-border-dark text-xs font-semibold text-ink dark:text-gray-200 hover:border-accent transition-all"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Back</span>
                          </button>

                          <button
                            type="submit"
                            disabled={submitting}
                            className="relative overflow-hidden w-full sm:flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm sm:text-base font-semibold btn-tactile-accent transition-all duration-200 disabled:opacity-50 group"
                          >
                            <span className="absolute inset-0 w-1/2 h-full bg-white/20 skew-x-12 -translate-x-full group-hover:animate-shimmer pointer-events-none"></span>
                            {submitting ? (
                              <span>Sending Project Brief...</span>
                            ) : (
                              <>
                                <span>Send Project Brief</span>
                                <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
