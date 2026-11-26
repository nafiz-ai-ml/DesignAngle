import React, { useState, useEffect } from 'react';
import { X, ExternalLink, CheckCircle, ArrowRight, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';

export default function CaseStudyModal({ project, onClose, onOpenContact }) {
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  useEffect(() => {
    setActiveImgIdx(0);
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [project, onClose]);

  if (!project) return null;

  const screenshots = project.screenshots && project.screenshots.length > 0 ? project.screenshots : [project.image];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark p-5 sm:p-9 shadow-2xl space-y-7 my-auto">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 p-2.5 rounded-xl border border-border dark:border-border-dark text-muted hover:text-ink dark:hover:text-white bg-paper dark:bg-paper-subtleDark transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3 pr-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-accent/10 dark:bg-accent/20 text-accent dark:text-accent-dark text-xs font-bold uppercase tracking-wider font-mono">
              {project.category}
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
              {project.badge}
            </span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border dark:border-border-dark text-xs font-semibold text-ink dark:text-white hover:border-accent hover:text-accent transition-colors"
              >
                <span>{project.liveUrl.replace('https://', '')}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-ink dark:text-white font-heading leading-tight">
            {project.title}
          </h2>

          <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Interactive Screenshot Gallery */}
        <div className="space-y-3">
          <div className="relative rounded-2xl overflow-hidden border border-border dark:border-border-dark bg-paper-subtle dark:bg-paper-subtleDark">
            <img
              src={screenshots[activeImgIdx]}
              alt={`${project.title} screenshot ${activeImgIdx + 1}`}
              className="w-full max-h-[420px] object-contain mx-auto bg-white dark:bg-ink-deep"
            />

            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setActiveImgIdx((activeImgIdx - 1 + screenshots.length) % screenshots.length)}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-paper-card/90 dark:bg-paper-cardDark/90 border border-border dark:border-border-dark shadow-md hover:border-accent"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImgIdx((activeImgIdx + 1) % screenshots.length)}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-paper-card/90 dark:bg-paper-cardDark/90 border border-border dark:border-border-dark shadow-md hover:border-accent"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          {screenshots.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {screenshots.map((src, idx) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  className={`w-20 h-14 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    activeImgIdx === idx
                      ? 'border-accent ring-2 ring-accent/25'
                      : 'border-border dark:border-border-dark opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={src} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Metadata Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-paper dark:bg-paper-subtleDark border border-border dark:border-border-dark text-xs">
          <div>
            <span className="text-muted block">Client / Context</span>
            <span className="font-semibold text-ink dark:text-gray-100">{project.client}</span>
          </div>
          <div>
            <span className="text-muted block">Industry</span>
            <span className="font-semibold text-ink dark:text-gray-100">{project.industry}</span>
          </div>
          <div>
            <span className="text-muted block">Role</span>
            <span className="font-semibold text-ink dark:text-gray-100">{project.role}</span>
          </div>
          <div>
            <span className="text-muted block">Type</span>
            <span className="font-semibold text-accent dark:text-accent-dark">{project.conceptLabel}</span>
          </div>
        </div>

        {/* Key Highlights */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="p-3.5 rounded-xl border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-center space-y-1">
              <p className="text-lg sm:text-xl font-extrabold text-ink dark:text-white font-heading">
                {m.value}
              </p>
              <p className="text-[11px] text-muted dark:text-muted-dark font-medium">
                {m.label}
              </p>
            </div>
          ))}
        </div>

        {/* Challenge & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
              The Challenge
            </h3>
            <p className="text-sm text-muted dark:text-muted-dark leading-relaxed">
              {project.challenge}
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-accent dark:text-accent-dark">
              Solution &amp; Engineering
            </h3>
            <p className="text-sm text-muted dark:text-muted-dark leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
            Key Features &amp; Deliverables
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {project.keyFeatures.map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2.5 p-3 rounded-xl bg-paper dark:bg-paper-subtleDark text-xs sm:text-sm text-ink/90 dark:text-gray-200">
                <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="space-y-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted block">
            Technology Stack
          </span>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-lg border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-xs font-mono font-medium text-ink dark:text-gray-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Disclosure Note */}
        <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-800 dark:text-emerald-300 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
          <p>{project.disclaimer}</p>
        </div>

        {/* Bottom CTA */}
        <div className="pt-4 border-t border-border dark:border-border-dark flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted dark:text-muted-dark">
            Want a similar website or web app built for your business?
          </p>
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border dark:border-border-dark text-xs font-semibold text-ink dark:text-gray-200 hover:border-accent"
              >
                <span>Visit Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => {
                onClose();
                if (onOpenContact) onOpenContact();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-semibold btn-tactile-accent transition-all"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
