import React from 'react';
import { ShieldCheck, FileText, Cookie, AlertTriangle, ArrowLeft, Mail } from 'lucide-react';

export default function LegalPage({ docType, onNavigate }) {
  const legalDocs = [
    { id: 'privacy-policy', label: 'Privacy Policy', icon: ShieldCheck },
    { id: 'terms', label: 'Terms & Conditions', icon: FileText },
    { id: 'cookie-policy', label: 'Cookie & Analytics Policy', icon: Cookie },
    { id: 'disclaimer', label: 'Disclaimer & Concept Notice', icon: AlertTriangle },
  ];

  const currentDoc = legalDocs.find((d) => d.id === docType) || legalDocs[0];
  const Icon = currentDoc.icon;

  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28 bg-paper dark:bg-paper-dark min-h-screen transition-colors duration-300">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-accent mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Sidebar: Legal Document Switcher */}
          <aside className="lg:col-span-4 space-y-3 lg:sticky lg:top-28">
            <div className="studio-card p-4 sm:p-5 space-y-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-muted block px-2 pb-1">
                Legal Documentation
              </span>
              {legalDocs.map((doc) => {
                const DocIcon = doc.icon;
                const isActive = doc.id === currentDoc.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => onNavigate(doc.id)}
                    className={`w-full px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2.5 transition-all text-left ${
                      isActive
                        ? 'bg-accent text-white shadow-sm'
                        : 'text-ink/80 dark:text-gray-300 hover:bg-paper dark:hover:bg-paper-subtleDark'
                    }`}
                  >
                    <DocIcon className="w-4 h-4 shrink-0" />
                    <span>{doc.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="p-5 rounded-2xl border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark text-xs text-muted dark:text-muted-dark space-y-2">
              <p className="font-bold text-ink dark:text-white font-heading">Legal &amp; Privacy Questions</p>
              <p>For data access, deletion requests, or contract clarifications:</p>
              <a
                href="mailto:legal@designangle.agency"
                className="inline-flex items-center gap-1.5 text-accent font-semibold hover:underline"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>legal@designangle.agency</span>
              </a>
            </div>
          </aside>

          {/* Right Content: Full Legal Document */}
          <article className="lg:col-span-8 studio-card p-6 sm:p-10 lg:p-12 space-y-6">
            <div className="space-y-3 pb-6 border-b border-border dark:border-border-dark">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-accent/10 text-accent text-xs font-mono font-bold uppercase tracking-wider">
                <Icon className="w-3.5 h-3.5" />
                <span>Official Policy</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-heading">
                {currentDoc.label}
              </h1>
              <p className="text-xs font-mono text-muted dark:text-muted-dark">
                Effective Date: November 2026 • Applies to DesignAngle Agency Services &amp; Website
              </p>
            </div>

            {currentDoc.id === 'privacy-policy' && (
              <div className="space-y-5 text-sm text-muted dark:text-muted-dark leading-relaxed">
                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">1. Information We Collect</h2>
                <p>
                  DesignAngle collects personal information strictly when you voluntarily submit a project inquiry or communicate with us via email. This includes your name, work email address, optional company/website URL, service interests, approximate budget range, and project description.
                </p>

                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">2. How We Use Your Data</h2>
                <p>Your submitted information is used exclusively to:</p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>Review your project requirements and assess mutual fit.</li>
                  <li>Respond to your inquiry and schedule a discovery call if appropriate.</li>
                  <li>Prepare scoped proposals and deliver contracted consulting/development services.</li>
                </ul>
                <p>
                  We <strong>never sell, rent, or share</strong> your personal or business inquiry data with third-party marketers or data brokers.
                </p>

                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">3. Data Retention &amp; Security</h2>
                <p>
                  We retain inquiry records only as long as necessary to follow up on business discussions or maintain active client records. All data is transmitted over HTTPS and protected using least-privilege access controls.
                </p>

                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">4. International Rights (GDPR / CCPA)</h2>
                <p>
                  Whether you are located in the United States, United Kingdom, European Union, Canada, or Australia, you have the right to request a copy of your data, ask for corrections, or request permanent deletion by contacting <code>privacy@designangle.agency</code>.
                </p>
              </div>
            )}

            {currentDoc.id === 'terms' && (
              <div className="space-y-5 text-sm text-muted dark:text-muted-dark leading-relaxed">
                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">1. Scope of Services</h2>
                <p>
                  DesignAngle provides website design and development (primarily WordPress + Elementor or modern static builds), custom web applications/client portals, workflow automation integrations, and ongoing website care.
                </p>

                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">2. Proposals &amp; Statements of Work</h2>
                <p>
                  Using our website, Scope Estimator, or ROI Calculator does not create a binding contract. Every paid engagement is governed by a mutually signed Statement of Work (SOW) specifying exact deliverables, milestones, payment schedule, and scope boundaries.
                </p>

                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">3. Intellectual Property Ownership</h2>
                <p>
                  Upon full payment of all agreed project invoices, the client receives 100% ownership of bespoke visual designs, approved copy, and custom application code created specifically for their project. Underlying open-source software (such as WordPress, React, or third-party plugins) remains governed by its respective licenses.
                </p>

                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">4. Third-Party Dependencies</h2>
                <p>
                  Workflow automations and integrations (such as CRM syncing, Calendly, or email delivery) depend on third-party APIs, plan limits, and account permissions maintained by the client.
                </p>

                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">5. Limitation of Liability</h2>
                <p>
                  While DesignAngle performs rigorous quality assurance before launch, we do not guarantee specific search engine rankings, traffic volumes, or revenue outcomes.
                </p>
              </div>
            )}

            {currentDoc.id === 'cookie-policy' && (
              <div className="space-y-5 text-sm text-muted dark:text-muted-dark leading-relaxed">
                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">1. How DesignAngle Uses Storage &amp; Cookies</h2>
                <p>
                  We keep our website lightweight and privacy-first. We do not run invasive ad-retargeting pixels or third-party behavioral tracking scripts without consent.
                </p>

                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">2. Essential Local Preferences</h2>
                <p>
                  We use browser <code>localStorage</code> strictly for essential user experience preferences:
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li><code>designangle-theme</code>: Remembers whether you selected Light Mode or Dark Mode.</li>
                  <li><code>designangle_inquiries</code>: Temporarily preserves your local inquiry confirmation state.</li>
                </ul>

                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">3. Privacy-Conscious Analytics</h2>
                <p>
                  When aggregate analytics are active, we measure anonymized page views and CTA interactions only—we never log or send personal contact form message contents to any analytics provider.
                </p>
              </div>
            )}

            {currentDoc.id === 'disclaimer' && (
              <div className="space-y-5 text-sm text-muted dark:text-muted-dark leading-relaxed">
                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">1. Concept &amp; Benchmark Portfolio Transparency</h2>
                <p>
                  In strict accordance with DesignAngle&apos;s Brand Integrity Policy, any self-initiated concept projects or architectural benchmarks displayed on our website (such as <em>Opus Advisory</em>, <em>Strata Flow</em>, or our UX analysis of <em>Outbid.lol</em>) are clearly labelled as Concept Projects or Live Experiment Studies. They are presented to demonstrate design and engineering capability and are not represented as paid client endorsements.
                </p>

                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">2. Illustrative Estimators &amp; Calculators</h2>
                <p>
                  The figures generated by our Interactive Planning Engine and Conversion ROI Calculator are illustrative planning estimates only. Actual project pricing, timelines, and business outcomes are determined during formal discovery and scoping.
                </p>

                <h2 className="text-lg font-bold text-ink dark:text-white font-heading">3. No Unverified Guarantees</h2>
                <p>
                  DesignAngle does not guarantee specific Google rankings, lead quantities, or revenue multiples. We focus on measurable clarity, technical quality, and reliable execution.
                </p>
              </div>
            )}
          </article>
        </div>
      </div>
    </div>
  );
}
