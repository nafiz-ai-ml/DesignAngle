import React, { useState, useEffect } from 'react';
import {
  Send,
  CheckCircle2,
  Mail,
  ArrowRight,
  ArrowLeft,
  Copy,
  Check,
  Video,
  MessageSquare,
  Lock
} from 'lucide-react';

export default function ContactSection({ prepopulatedData, onOpenPrivacy }) {
  const [step, setStep] = useState(1);
  const [emailCopied, setEmailCopied] = useState(false);

  const [formData, setFormData] = useState({
    // Step 1 — Project Scope
    service: 'Website Design & Development',
    industry: 'Plumbing',
    otherIndustry: '',
    currentWebsite: '',
    budget: '$400 – $750',
    timeline: '2–4 Weeks',
    // Step 2 — Project Brief
    businessName: '',
    businessDescription: '',
    projectGoals: '',
    requiredFeatures: '',
    additionalInfo: '',
    // Step 3 — Contact Information
    name: '',
    email: '',
    country: 'United States',
    contactMethod: 'Email',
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
        industry: prepopulatedData.industry || prev.industry,
        budget: prepopulatedData.budget || prev.budget,
        projectGoals: prepopulatedData.goals || prev.projectGoals,
      }));
    }
  }, [prepopulatedData]);

  const serviceOptions = [
    'Website Design & Development',
    'Website Redesign',
    'AI Visibility',
    'Website Maintenance & Security',
    'Not Sure / Need Advice'
  ];

  const industryOptions = [
    'Plumbing',
    'Construction',
    'Restaurant',
    'Tourism',
    'Other'
  ];

  const budgetOptions = [
    '$150 – $400',
    '$400 – $750',
    '$750 – $1,200',
    '$1,200+',
    'Monthly ($99 – $349/mo)',
    'Not Sure Yet'
  ];

  const timelineOptions = [
    '2–4 Weeks',
    '4–6 Weeks',
    'Flexible'
  ];

  const communicationOptions = [
    { id: 'Email', label: 'Email', icon: Mail },
    { id: 'Scheduled video meeting', label: 'Scheduled video meeting', icon: Video },
    { id: 'Other', label: 'Other (written / walkthrough)', icon: MessageSquare },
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
      if (!formData.businessName.trim()) {
        errs.businessName = 'Please enter your business name.';
      }
      if (!formData.projectGoals.trim() || formData.projectGoals.trim().length < 10) {
        errs.projectGoals = 'Please share a brief overview of your project goals.';
      }
    }
    if (targetStep === 3) {
      if (!formData.name.trim()) {
        errs.name = 'Please enter your full name.';
      }
      if (!formData.email.trim()) {
        errs.email = 'Please enter your business email.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        errs.email = 'Please enter a valid email address.';
      }
      if (!formData.country.trim()) {
        errs.country = 'Please enter your country.';
      }
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2 && validateStep(2)) {
      setStep(3);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (formData.website_trap) {
      setSubmitted(true);
      return;
    }

    if (!validateStep(3)) return;

    setSubmitting(true);

    const industryLabel =
      formData.industry === 'Other' && formData.otherIndustry.trim()
        ? `Other (${formData.otherIndustry.trim()})`
        : formData.industry;

    const compiledDescription = [
      `Business: ${formData.businessName} (${industryLabel})`,
      formData.currentWebsite ? `Website: ${formData.currentWebsite}` : null,
      `Timeline: ${formData.timeline} | Country: ${formData.country}`,
      formData.businessDescription ? `About Business: ${formData.businessDescription}` : null,
      `Goals: ${formData.projectGoals}`,
      formData.requiredFeatures ? `Pages/Features: ${formData.requiredFeatures}` : null,
      formData.additionalInfo ? `Additional Info: ${formData.additionalInfo}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const payload = {
      timestamp: new Date().toISOString(),
      name: formData.name.trim(),
      email: formData.email.trim(),
      company: formData.businessName.trim() || formData.currentWebsite.trim() || 'Not provided',
      service: formData.service,
      budget: formData.budget,
      contactMethod: formData.contactMethod,
      description: compiledDescription,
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
      service: 'Website Design & Development',
      industry: 'Plumbing',
      otherIndustry: '',
      currentWebsite: '',
      budget: '$400 – $750',
      timeline: '2–4 Weeks',
      businessName: '',
      businessDescription: '',
      projectGoals: '',
      requiredFeatures: '',
      additionalInfo: '',
      name: '',
      email: '',
      country: 'United States',
      contactMethod: 'Email',
      website_trap: ''
    });
    setStep(1);
    setSubmitted(false);
    setErrors({});
    setSubmitError('');
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-28 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark transition-colors duration-300 relative overflow-hidden">
      <div className="absolute -bottom-24 left-1/3 w-[520px] h-[360px] bg-accent/10 dark:bg-accent/15 rounded-full blur-[130px] pointer-events-none -z-0" />

      <div className="relative z-10 max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
                <span className="text-accent">&gt;</span>
                <span>Discuss Your Project</span>
                <span className="text-accent">&lt;</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading leading-[1.1]">
                Tell us about your{' '}
                <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.12em]">
                  project
                </span>
              </h2>

              <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                We review every inquiry personally. If your project is a good fit, we&apos;ll follow up with the next steps, questions, or a tailored proposal.
              </p>
            </div>

            {/* What Happens Next */}
            <div className="studio-card p-5 sm:p-6 space-y-4">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-ink dark:text-white block pb-2 border-b border-border dark:border-border-dark">
                What Happens After Submission
              </span>

              <div className="space-y-4">
                {[
                  {
                    num: '01',
                    title: 'Personal Review',
                    desc: 'Nafiz reviews your business details, current website (if any), and project goals.'
                  },
                  {
                    num: '02',
                    title: 'Async Follow-Up or Call',
                    desc: 'We communicate via email, written discussions, recorded walkthroughs, or a scheduled call—whichever fits you best.'
                  },
                  {
                    num: '03',
                    title: 'Clear Scope & Proposal',
                    desc: 'You receive transparent deliverables, timeline expectations, and a tailored quote.'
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

            {/* Direct Email Card */}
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

          {/* RIGHT COLUMN: 3-STEP PROJECT INQUIRY WIZARD */}
          <div className="lg:col-span-7">
            <div className="studio-card overflow-hidden">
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
                  <div className="py-6 space-y-6 animate-fade-in text-center">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <div className="space-y-2">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                        Inquiry Received
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-heading">
                        Thank you, {formData.name}.
                      </h3>
                      <p className="text-sm text-muted dark:text-muted-dark max-w-md mx-auto leading-relaxed">
                        We review every inquiry personally. If your project is a good fit, we&apos;ll follow up at <strong className="text-ink dark:text-white">{formData.email}</strong> via {formData.contactMethod.toLowerCase()} with next steps, questions, or a tailored proposal.
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-paper dark:bg-paper-subtleDark border border-border dark:border-border-dark max-w-md mx-auto text-left text-xs space-y-1.5">
                      <p><strong>Service:</strong> {formData.service}</p>
                      <p><strong>Industry:</strong> {formData.industry}</p>
                      <p><strong>Budget:</strong> {formData.budget}</p>
                      <p><strong>Timeline:</strong> {formData.timeline}</p>
                    </div>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs font-medium text-muted hover:text-ink dark:hover:text-white underline underline-offset-4"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    {/* Wizard Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border dark:border-border-dark">
                      <div>
                        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-accent">
                          Step 0{step} of 03
                        </span>
                        <h3 className="text-xl font-extrabold text-ink dark:text-white font-heading">
                          {step === 1 && 'Project Scope'}
                          {step === 2 && 'Project Brief'}
                          {step === 3 && 'Contact Information'}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {[
                          { num: 1, label: 'Scope' },
                          { num: 2, label: 'Brief' },
                          { num: 3, label: 'Contact' },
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

                    {/* STEP 1 — PROJECT SCOPE */}
                    {step === 1 && (
                      <div className="space-y-5 animate-fade-in">
                        <div className="space-y-2">
                          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            Service Required <span className="text-red-500">*</span>
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {serviceOptions.map((svc) => (
                              <button
                                key={svc}
                                type="button"
                                onClick={() => setFormData((prev) => ({ ...prev, service: svc }))}
                                className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                                  formData.service === svc
                                    ? 'border-accent bg-accent/10 text-accent dark:text-accent-dark ring-1 ring-accent/25'
                                    : 'border-border dark:border-border-dark bg-paper/50 dark:bg-paper-subtleDark/50 text-ink/80 dark:text-gray-300 hover:border-accent/40'
                                }`}
                              >
                                {svc}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            Business Industry <span className="text-red-500">*</span>
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {industryOptions.map((ind) => (
                              <button
                                key={ind}
                                type="button"
                                onClick={() => setFormData((prev) => ({ ...prev, industry: ind }))}
                                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                                  formData.industry === ind
                                    ? 'border-accent bg-ink text-white dark:bg-accent'
                                    : 'border-border dark:border-border-dark bg-paper/50 dark:bg-paper-subtleDark/50 text-muted hover:border-accent/40'
                                }`}
                              >
                                {ind}
                              </button>
                            ))}
                          </div>
                          {formData.industry === 'Other' && (
                            <input
                              type="text"
                              name="otherIndustry"
                              value={formData.otherIndustry}
                              onChange={handleChange}
                              placeholder="Please specify your industry (e.g. Dental Clinic, Real Estate, Retail)"
                              className="mt-2 w-full px-4 py-2.5 rounded-xl text-sm border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 focus:border-accent"
                            />
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="currentWebsite" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            Current Website URL (Optional)
                          </label>
                          <input
                            id="currentWebsite"
                            type="text"
                            name="currentWebsite"
                            value={formData.currentWebsite}
                            onChange={handleChange}
                            placeholder="https://yourbusiness.com"
                            className="w-full px-4 py-3 rounded-xl text-sm border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 focus:border-accent focus:ring-2 focus:ring-accent/20"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label htmlFor="budget" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                              Approximate Budget (USD)
                            </label>
                            <select
                              id="budget"
                              name="budget"
                              value={formData.budget}
                              onChange={handleChange}
                              className="w-full px-3.5 py-3 rounded-xl text-sm border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-ink dark:text-white focus:border-accent"
                            >
                              {budgetOptions.map((b) => (
                                <option key={b} value={b}>{b}</option>
                              ))}
                            </select>
                          </div>

                          <div className="space-y-1.5">
                            <label htmlFor="timeline" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                              Desired Launch Timeline
                            </label>
                            <select
                              id="timeline"
                              name="timeline"
                              value={formData.timeline}
                              onChange={handleChange}
                              className="w-full px-3.5 py-3 rounded-xl text-sm border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-ink dark:text-white focus:border-accent"
                            >
                              {timelineOptions.map((t) => (
                                <option key={t} value={t}>{t}</option>
                              ))}
                            </select>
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

                    {/* STEP 2 — PROJECT BRIEF */}
                    {step === 2 && (
                      <div className="space-y-4 animate-fade-in">
                        <div className="space-y-1.5">
                          <label htmlFor="businessName" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            Business Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="businessName"
                            type="text"
                            name="businessName"
                            value={formData.businessName}
                            onChange={handleChange}
                            placeholder="e.g. NorthStar Plumbing Co."
                            className={`w-full px-4 py-3 rounded-xl text-sm border bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 ${
                              errors.businessName ? 'border-red-500' : 'border-border dark:border-border-dark focus:border-accent'
                            }`}
                          />
                          {errors.businessName && <p className="text-xs text-red-500">{errors.businessName}</p>}
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="businessDescription" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            Business Description
                          </label>
                          <input
                            id="businessDescription"
                            type="text"
                            name="businessDescription"
                            value={formData.businessDescription}
                            onChange={handleChange}
                            placeholder="Briefly describe what your business does and where you operate"
                            className="w-full px-4 py-3 rounded-xl text-sm border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 focus:border-accent"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="projectGoals" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            Project Goals <span className="text-red-500">*</span>
                          </label>
                          <textarea
                            id="projectGoals"
                            name="projectGoals"
                            rows="3"
                            value={formData.projectGoals}
                            onChange={handleChange}
                            placeholder="What do you want this website or update to achieve?"
                            className={`w-full px-4 py-3 rounded-xl text-sm border bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 ${
                              errors.projectGoals ? 'border-red-500' : 'border-border dark:border-border-dark focus:border-accent'
                            }`}
                          />
                          {errors.projectGoals && <p className="text-xs text-red-500">{errors.projectGoals}</p>}
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="requiredFeatures" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            Required Pages or Features
                          </label>
                          <input
                            id="requiredFeatures"
                            type="text"
                            name="requiredFeatures"
                            value={formData.requiredFeatures}
                            onChange={handleChange}
                            placeholder="e.g. Service pages, quote form, menu, tour booking inquiry"
                            className="w-full px-4 py-3 rounded-xl text-sm border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 focus:border-accent"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="additionalInfo" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            Additional Information (Optional)
                          </label>
                          <textarea
                            id="additionalInfo"
                            name="additionalInfo"
                            rows="2"
                            value={formData.additionalInfo}
                            onChange={handleChange}
                            placeholder="Any reference sites, content readiness notes, or questions?"
                            className="w-full px-4 py-3 rounded-xl text-sm border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 focus:border-accent"
                          />
                        </div>

                        <div className="pt-2 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl border border-border dark:border-border-dark text-xs font-semibold text-ink dark:text-gray-200 hover:border-accent"
                          >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Back</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent"
                          >
                            <span>Continue to Contact Info</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 3 — CONTACT INFORMATION */}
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
                              placeholder="Your full name"
                              className={`w-full px-4 py-3 rounded-xl text-sm border bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 ${
                                errors.name ? 'border-red-500' : 'border-border dark:border-border-dark focus:border-accent'
                              }`}
                            />
                            {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                          </div>

                          <div className="space-y-1.5">
                            <label htmlFor="email" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                              Business Email <span className="text-red-500">*</span>
                            </label>
                            <input
                              id="email"
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="you@yourbusiness.com"
                              className={`w-full px-4 py-3 rounded-xl text-sm border bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 ${
                                errors.email ? 'border-red-500' : 'border-border dark:border-border-dark focus:border-accent'
                              }`}
                            />
                            {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label htmlFor="currentWebsiteStep3" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                              Website (Optional)
                            </label>
                            <input
                              id="currentWebsiteStep3"
                              type="text"
                              name="currentWebsite"
                              value={formData.currentWebsite}
                              onChange={handleChange}
                              placeholder="https://yourbusiness.com"
                              className="w-full px-4 py-3 rounded-xl text-sm border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 focus:border-accent"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label htmlFor="country" className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                              Country <span className="text-red-500">*</span>
                            </label>
                            <input
                              id="country"
                              type="text"
                              name="country"
                              value={formData.country}
                              onChange={handleChange}
                              placeholder="e.g. United States, UK, Canada, Australia"
                              className={`w-full px-4 py-3 rounded-xl text-sm border bg-paper dark:bg-paper-subtleDark text-ink dark:text-white placeholder:text-muted/60 ${
                                errors.country ? 'border-red-500' : 'border-border dark:border-border-dark focus:border-accent'
                              }`}
                            />
                            {errors.country && <p className="text-xs text-red-500">{errors.country}</p>}
                          </div>
                        </div>

                        <div className="space-y-2">
                          <label className="block text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                            Preferred Communication Method
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {communicationOptions.map((m) => {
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
                                  <span className="text-left">{m.label}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="flex items-start gap-2 text-[11px] text-muted dark:text-muted-dark leading-normal">
                          <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                          <span>
                            We store only the details needed to review and respond to your inquiry. Read our{' '}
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
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-xl border border-border dark:border-border-dark text-xs font-semibold text-ink dark:text-gray-200 hover:border-accent"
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
                              <span>Sending Inquiry...</span>
                            ) : (
                              <>
                                <span>Send Project Inquiry</span>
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
