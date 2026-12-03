import React, { useState } from 'react';
import { portfolioData, portfolioCategories } from '../data/portfolioData';
import { ArrowUpRight, ExternalLink, Layers, ShieldCheck } from 'lucide-react';
import Reveal from './Reveal';

export default function PortfolioSection({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All'
      ? portfolioData
      : portfolioData.filter((p) => p.category.toLowerCase() === activeFilter.toLowerCase());

  return (
    <section id="work" className="py-16 sm:py-20 md:py-28 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark transition-colors duration-300">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            <span className="text-accent">&gt;</span>
            <span>Portfolio &amp; Work</span>
            <span className="text-accent">&lt;</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading">
            Crafted with{' '}
            <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.1em]">
              purpose
            </span>
          </h2>
          <p className="text-sm sm:text-lg text-muted dark:text-muted-dark leading-relaxed">
            Client websites, independent software products, and industry concept demos—each clearly labelled with zero fabricated claims.
          </p>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Client projects, products, and concept demos are clearly distinguished.</span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 sm:mb-12">
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-ink text-white dark:bg-accent dark:text-white btn-tactile'
                  : 'bg-paper-card dark:bg-paper-cardDark text-ink/75 dark:text-gray-300 border border-border dark:border-border-dark hover:border-accent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="space-y-8">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 70}>
              <div className="studio-card studio-card-hover p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center group">
                {/* Left Column */}
                <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-accent/10 dark:bg-accent/20 text-accent dark:text-accent-dark text-[10px] font-mono font-bold uppercase tracking-wider">
                        {project.category}
                      </span>
                      <span
                        className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider ${
                          project.isConcept
                            ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                            : 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                        }`}
                      >
                        {project.projectType}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-heading leading-tight group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>

                    {project.isConcept && (
                      <p className="text-[11px] font-mono text-amber-700 dark:text-amber-300 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20">
                        {project.conceptLabel}
                      </p>
                    )}

                    <div className="space-y-1 text-xs text-muted dark:text-muted-dark pt-0.5">
                      <p>
                        Industry: <strong className="text-ink dark:text-gray-200">{project.industry}</strong>
                      </p>
                      <p>
                        Role: <strong className="text-ink dark:text-gray-200">{project.role}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-xs sm:text-sm text-muted dark:text-muted-dark leading-relaxed">
                      {project.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg bg-paper dark:bg-paper-subtleDark border border-border/80 dark:border-border-dark text-[11px] font-mono text-ink/80 dark:text-gray-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs sm:text-sm font-semibold btn-tactile-accent transition-all"
                      >
                        <span>
                          {project.screenshots.length > 0
                            ? `View Case Study (${project.screenshots.length} Screens)`
                            : 'View Project Details'}
                        </span>
                        <ArrowUpRight className="w-4 h-4" />
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-border dark:border-border-dark text-xs sm:text-sm font-semibold text-ink dark:text-gray-200 hover:border-accent hover:text-accent transition-all"
                        >
                          <span>{project.liveUrl.startsWith('/') ? 'Open Live Demo' : 'Visit Live Site'}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Column: Screenshot or Industry Concept Preview */}
                <div className="lg:col-span-7">
                  <div
                    onClick={() => onSelectProject(project)}
                    className="cursor-pointer rounded-2xl border border-border dark:border-border-dark bg-paper-subtle/70 dark:bg-paper-subtleDark p-2.5 sm:p-3.5 shadow-tactile overflow-hidden group-hover:border-accent/40 transition-all"
                  >
                    <div className="flex items-center justify-between px-2 pb-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-400/80"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
                      </div>
                      <span className="text-[10px] font-mono text-muted truncate max-w-[220px]">
                        {project.liveUrl ? project.liveUrl.replace('https://', '') : `${project.slug}.designangle`}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-accent font-semibold">
                        <Layers className="w-3 h-3" />
                        <span>{project.screenshots.length > 0 ? project.screenshots.length : 'Demo'}</span>
                      </span>
                    </div>

                    {project.image ? (
                      <div className="rounded-xl overflow-hidden border border-border/70 dark:border-border-dark bg-white dark:bg-ink-deep aspect-[16/10]">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                          loading="lazy"
                        />
                      </div>
                    ) : (
                      <div className="rounded-xl border border-border/70 dark:border-border-dark bg-paper-card dark:bg-paper-cardDark aspect-[16/10] p-6 sm:p-8 flex flex-col justify-between">
                        <div className="flex items-center justify-between">
                          <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-700 dark:text-amber-300 text-[10px] font-mono font-bold uppercase">
                            Concept Blueprint • {project.industry}
                          </span>
                          <span className="text-[10px] font-mono text-muted">Click to inspect</span>
                        </div>
                        <div className="space-y-3 my-auto">
                          <p className="text-lg sm:text-2xl font-extrabold text-ink dark:text-white font-heading leading-snug">
                            {project.title.split('—')[0].trim()}
                          </p>
                          <div className="grid grid-cols-2 gap-2.5">
                            {project.keyFeatures.slice(0, 4).map((feat) => (
                              <div key={feat} className="p-2.5 rounded-xl bg-paper dark:bg-paper-subtleDark border border-border/70 dark:border-border-dark text-[11px] text-muted dark:text-gray-300 line-clamp-2">
                                {feat}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
