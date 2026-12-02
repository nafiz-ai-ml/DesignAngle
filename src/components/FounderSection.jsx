import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function FounderSection({ onOpenContact }) {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-28 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark transition-colors duration-300">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="studio-card p-7 sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Portrait Card */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left space-y-4">
              <div className="relative rounded-3xl overflow-hidden border border-border dark:border-border-dark shadow-tactile bg-gradient-to-br from-accent to-indigo-700 w-64 h-72 sm:w-72 sm:h-80 group">
                <img
                  src="/assets/nafiz.png"
                  alt="Nafiz — Founder of DesignAngle"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  width="288"
                  height="320"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-white">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Direct Founder Collaboration
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-ink dark:text-white font-heading">
                  Nafiz
                </h3>
                <p className="text-xs font-mono font-semibold text-accent dark:text-accent-dark uppercase tracking-wider">
                  Founder — DesignAngle
                </p>
              </div>
            </div>

            {/* Right: Philosophy & Communication */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-border dark:border-border-dark bg-paper dark:bg-paper-subtleDark text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
                <span className="text-accent">&gt;</span>
                <span>About DesignAngle</span>
                <span className="text-accent">&lt;</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink dark:text-white font-heading leading-tight">
                A focused, founder-led agency built on{' '}
                <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.1em]">
                  clarity.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                DesignAngle is a founder-led digital agency focused on helping plumbing, construction, restaurant, tourism, and other service businesses build clear, reliable websites. You collaborate directly with Nafiz from discovery to launch—without layers of account managers.
              </p>

              <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
                We serve clients across the United States, United Kingdom, Canada, Australia, and other international markets using structured asynchronous communication—clear written updates, recorded screen walkthroughs, and scheduled calls when helpful.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  { title: 'Async-Friendly Updates', desc: 'Written milestones & recorded screen walkthroughs.' },
                  { title: 'Transparent Pricing', desc: 'Starting prices & clear scope before work begins.' },
                  { title: 'Practical Tech', desc: 'WordPress & Elementor or custom builds when needed.' },
                  { title: 'Strict Integrity', desc: 'No fake client logos, metrics, or guaranteed rankings.' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-3.5 rounded-2xl bg-paper dark:bg-paper-subtleDark border border-border/80 dark:border-border-dark flex items-start gap-2.5 text-xs sm:text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    <div>
                      <strong className="text-ink dark:text-white block">{item.title}</strong>
                      <span className="text-muted dark:text-muted-dark text-xs">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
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
                  <span>Discuss Your Project With Nafiz</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
