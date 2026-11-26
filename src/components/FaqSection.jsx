import React, { useState } from 'react';
import { faqData } from '../data/faqData';
import { Plus, ArrowRight, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

export default function FaqSection({ onOpenContact }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-16 sm:py-20 md:py-28 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark transition-colors duration-300">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center space-y-4 mb-12 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
              <span className="text-accent">&gt;</span>
              <span>FAQ</span>
              <span className="text-accent">&lt;</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading">
              Frequently asked{' '}
              <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.1em]">
                questions
              </span>
            </h2>
            <p className="text-sm sm:text-lg text-muted dark:text-muted-dark leading-relaxed">
              Straightforward answers on how we work, scope, and support businesses across every industry.
            </p>
          </div>
        </Reveal>

        <div className="max-w-3xl mx-auto space-y-3.5">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;
            const num = String(index + 1).padStart(2, '0');
            return (
              <Reveal key={index} delay={index * 45}>
                <div
                  className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-accent/45 bg-paper-card dark:bg-paper-cardDark shadow-tactile ring-1 ring-accent/10'
                      : 'border-border dark:border-border-dark bg-paper-card/85 dark:bg-paper-cardDark/85 hover:border-accent/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent group"
                  >
                    <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                      <span
                        className={`font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg shrink-0 transition-colors duration-300 ${
                          isOpen
                            ? 'bg-accent text-white shadow-sm'
                            : 'bg-paper dark:bg-paper-subtleDark text-muted border border-border dark:border-border-dark group-hover:text-accent'
                        }`}
                      >
                        {num}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-ink dark:text-white font-heading leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300 ${
                        isOpen
                          ? 'bg-accent/15 border-accent/40 text-accent rotate-45'
                          : 'bg-paper dark:bg-paper-subtleDark border-border dark:border-border-dark text-muted group-hover:border-accent/40 group-hover:text-accent rotate-0'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </div>
                  </button>

                  {/* Smooth CSS Grid Accordion Transition (Animates both Open & Close) */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1">
                        {/* Modern Styled Answer Card */}
                        <div className="rounded-2xl bg-gradient-to-br from-paper via-paper to-accent/[0.04] dark:from-paper-subtleDark dark:via-paper-subtleDark dark:to-accent/[0.08] border border-border/80 dark:border-border-dark border-l-4 border-l-accent p-4 sm:p-5 space-y-2.5">
                          <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-accent dark:text-accent-dark">
                            <Sparkles className="w-3 h-3" />
                            <span>DesignAngle Answer</span>
                          </div>
                          <p className="text-xs sm:text-[14.5px] text-ink/85 dark:text-gray-200 leading-[1.7] font-normal">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={120}>
          <div className="mt-10 text-center">
            <p className="text-xs sm:text-sm text-muted dark:text-muted-dark">
              Still have a specific question?{' '}
              <a
                href="#contact"
                onClick={(e) => {
                  if (onOpenContact) {
                    e.preventDefault();
                    onOpenContact();
                  }
                }}
                className="text-accent dark:text-accent-dark font-semibold hover:underline inline-flex items-center gap-1"
              >
                <span>Ask us directly</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
