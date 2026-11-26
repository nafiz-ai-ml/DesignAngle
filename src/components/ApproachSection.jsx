import React, { useState } from 'react';
import { processData } from '../data/processData';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ApproachSection({ onOpenContact }) {
  const [activeStep, setActiveStep] = useState(0);
  const current = processData[activeStep];
  const nextIndex = (activeStep + 1) % processData.length;

  return (
    <section id="approach" className="py-20 md:py-28 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark transition-colors duration-300 overflow-hidden">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            <span className="text-accent">&gt;</span>
            <span>Process</span>
            <span className="text-accent">&lt;</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading">
            A collaborative{' '}
            <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.1em]">
              approach
            </span>
          </h2>
        </div>

        {/* AGNOS-STYLE CURVED ARC DIAL CONTAINER */}
        <div className="max-w-4xl mx-auto studio-card p-6 sm:p-10 md:p-14 relative overflow-hidden">
          {/* Subtle top-right & top-left step buttons for quick desktop/mobile navigation */}
          <div className="flex items-center justify-between mb-6 relative z-20">
            <button
              type="button"
              onClick={() => setActiveStep((activeStep - 1 + processData.length) % processData.length)}
              aria-label="Previous phase"
              className="p-2.5 rounded-xl border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-ink dark:text-gray-200 hover:border-accent transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {processData.map((p, idx) => (
                <button
                  key={p.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`px-3 py-1 rounded-lg text-[11px] font-mono font-bold transition-all ${
                    activeStep === idx
                      ? 'bg-accent text-white shadow-sm'
                      : 'text-muted hover:text-ink dark:hover:text-white'
                  }`}
                >
                  {p.step}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActiveStep(nextIndex)}
              aria-label="Next phase"
              className="p-2.5 rounded-xl border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-ink dark:text-gray-200 hover:border-accent transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Curved Dome Dial */}
          <div className="relative pt-8 pb-6 sm:pt-12 sm:pb-8 flex flex-col items-center text-center">
            {/* Large Subtle Curved Arc Ring */}
            <div
              className="hidden sm:block absolute top-4 left-1/2 -translate-x-1/2 w-[660px] h-[660px] rounded-full border-2 border-border/80 dark:border-border-dark/90 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 50% 0%, rgba(91, 92, 226, 0.05), transparent 55%)'
              }}
            />

            {/* Top Center Active Step Badge */}
            <div className="relative z-10 flex flex-col items-center mb-6">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-muted mb-1.5">
                STEP
              </span>
              <div className="w-11 h-11 rounded-xl bg-accent text-white font-mono font-extrabold text-sm flex items-center justify-center shadow-accent-glow">
                {current.step}
              </div>
            </div>

            {/* Right Curve Interactive Next Node (Rotated Diamond like Agnos) */}
            <button
              type="button"
              onClick={() => setActiveStep(nextIndex)}
              title={`Jump to ${processData[nextIndex].title}`}
              className="hidden md:flex absolute right-8 top-32 z-20 w-10 h-10 rounded-xl bg-paper-card dark:bg-paper-subtleDark border border-border dark:border-border-dark shadow-tactile items-center justify-center rotate-45 hover:border-accent hover:scale-110 transition-all cursor-pointer group"
            >
              <span className="-rotate-45 font-mono text-xs font-bold text-muted group-hover:text-accent">
                {processData[nextIndex].step}
              </span>
            </button>

            {/* Center Content */}
            <div key={current.step} className="relative z-10 max-w-lg mx-auto space-y-4 animate-fade-in">
              <h3 className="text-2xl sm:text-4xl font-extrabold text-ink dark:text-white font-heading tracking-tight">
                {current.title}
              </h3>

              <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                {current.description}
              </p>

              {/* Monospace Tags Strip */}
              <div className="pt-2 pb-1 flex flex-wrap items-center justify-center gap-2 text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-ink/70 dark:text-gray-300">
                <span>{current.tagline}</span>
                <span className="text-accent">•</span>
                <span className="text-emerald-600 dark:text-emerald-400">{current.deliverable}</span>
              </div>

              {/* Client Role Hint */}
              <p className="text-xs text-muted dark:text-muted-dark bg-paper dark:bg-paper-subtleDark px-4 py-2 rounded-xl border border-border/70 dark:border-border-dark inline-block">
                <strong className="text-ink dark:text-gray-200">Your role:</strong> {current.clientRole}
              </p>

              {/* Primary CTA */}
              <div className="pt-3">
                <a
                  href="#contact"
                  onClick={(e) => {
                    if (onOpenContact) {
                      e.preventDefault();
                      onOpenContact();
                    }
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent transition-all"
                >
                  <span>Start your project</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom 01/05 Counter & Dot Indicator */}
          <div className="relative z-10 pt-4 flex flex-col items-center gap-2">
            <span className="text-xs font-mono font-bold text-ink/75 dark:text-gray-300">
              {current.step}/0{processData.length}
            </span>
            <div className="flex items-center gap-1.5">
              {processData.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Select step ${idx + 1}`}
                  onClick={() => setActiveStep(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeStep === idx ? 'w-5 bg-accent' : 'w-2 bg-border dark:bg-border-dark hover:bg-accent/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
