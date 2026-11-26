import React, { useEffect } from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';

export function PrivacyModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark p-6 sm:p-10 shadow-2xl space-y-6 my-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Privacy Policy"
          className="absolute top-5 right-5 p-2 rounded-xl border border-border dark:border-border-dark text-muted hover:text-ink dark:hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 text-accent dark:text-accent-dark">
          <ShieldCheck className="w-5 h-5" />
          <span className="text-xs font-bold uppercase tracking-wider font-heading">Legal & Compliance</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-heading">
          Privacy Policy — DesignAngle
        </h2>

        <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-muted dark:text-muted-dark space-y-4 leading-relaxed">
          <p><strong>Last Updated:</strong> November 2026</p>

          <h3 className="text-base font-bold text-ink dark:text-white font-heading">1. Introduction</h3>
          <p>
            DesignAngle ("we," "our," or "the agency") respects your privacy and is committed to protecting the personal data of our prospective clients and website visitors. This Privacy Policy explains what information we collect, why we collect it, and how your data is handled in compliance with international privacy standards (including GDPR and CCPA guidelines).
          </p>

          <h3 className="text-base font-bold text-ink dark:text-white font-heading">2. Information We Collect</h3>
          <p>
            We collect personal information solely when you voluntarily provide it through our website inquiry forms or direct email correspondence:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Name and work email address.</li>
            <li>Company name and website URL (optional).</li>
            <li>Service interest, budget preferences, and project requirements.</li>
            <li>Technical device logs (IP address, browser user-agent) strictly for security and anti-abuse filtering.</li>
          </ul>

          <h3 className="text-base font-bold text-ink dark:text-white font-heading">3. How We Use Your Information</h3>
          <p>
            Your information is used strictly to:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Review and respond to your consulting or development inquiry.</li>
            <li>Schedule discovery video calls and deliver personalized proposals.</li>
            <li>Maintain communication during contracted client engagements.</li>
          </ul>
          <p>
            We <strong>never sell, lease, or monetize</strong> your contact data or submitted project details to third-party advertisers or data brokers.
          </p>

          <h3 className="text-base font-bold text-ink dark:text-white font-heading">4. Data Storage and Security</h3>
          <p>
            Inquiry records are stored securely with restricted access limited to authorized project architects. We implement standard encryption in transit (HTTPS) and least-privilege security controls.
          </p>

          <h3 className="text-base font-bold text-ink dark:text-white font-heading">5. Your Legal Rights</h3>
          <p>
            You have the right to request access to your personal data, request correction of inaccurate records, or ask for total deletion of your inquiry record from our systems at any time. Simply email us at <code>privacy@designangle.agency</code>.
          </p>
        </div>

        <div className="pt-4 border-t border-border dark:border-border-dark flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-ink dark:bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}

export function TermsModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark p-6 sm:p-10 shadow-2xl space-y-6 my-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Terms of Service"
          className="absolute top-5 right-5 p-2 rounded-xl border border-border dark:border-border-dark text-muted hover:text-ink dark:hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2.5 text-accent dark:text-accent-dark">
          <FileText className="w-5 h-5" />
          <span className="text-xs font-bold uppercase tracking-wider font-heading">Operating Terms</span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-heading">
          Terms of Service — DesignAngle
        </h2>

        <div className="prose dark:prose-invert max-w-none text-xs sm:text-sm text-muted dark:text-muted-dark space-y-4 leading-relaxed">
          <p><strong>Effective Date:</strong> November 2026</p>

          <h3 className="text-base font-bold text-ink dark:text-white font-heading">1. Agency Services</h3>
          <p>
            DesignAngle provides digital design, WordPress & modern web application development, workflow automations, and ongoing website care for consultants and professional service practices.
          </p>

          <h3 className="text-base font-bold text-ink dark:text-white font-heading">2. Project Scoping and Proposals</h3>
          <p>
            All client work is governed by an agreed written Statement of Work (SOW) detailing exact deliverables, acceptance milestones, payment terms, and timelines. Initial website inquiries and discovery sessions do not constitute a binding engagement until an SOW is signed.
          </p>

          <h3 className="text-base font-bold text-ink dark:text-white font-heading">3. Intellectual Property Rights</h3>
          <p>
            Upon full settlement of all project invoices, the client receives 100% intellectual property ownership of the custom website design, written content delivered, and bespoke application code created for the engagement. Open-source frameworks (WordPress, React) remain subject to their respective open-source licenses.
          </p>

          <h3 className="text-base font-bold text-ink dark:text-white font-heading">4. Integrity and Representations</h3>
          <p>
            DesignAngle strictly adheres to honest representation: we do not claim bespoke WordPress plugin/theme engineering or certifications that are not independently verified, nor do we fabricate client statistics.
          </p>

          <h3 className="text-base font-bold text-ink dark:text-white font-heading">5. Questions and Notices</h3>
          <p>
            Inquiries regarding these operating terms may be directed to <code>legal@designangle.agency</code>.
          </p>
        </div>

        <div className="pt-4 border-t border-border dark:border-border-dark flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-ink dark:bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-colors"
          >
            Close Terms
          </button>
        </div>
      </div>
    </div>
  );
}
