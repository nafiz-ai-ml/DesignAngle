import React from 'react';
import ServicesSection from '../components/ServicesSection';
import ProjectEstimator from '../components/ProjectEstimator';
import ApproachSection from '../components/ApproachSection';
import FaqSection from '../components/FaqSection';
import { ArrowLeft, Building2, ShoppingBag, Cpu, HeartPulse, Home, GraduationCap, ArrowRight } from 'lucide-react';

export default function ServicesPage({ onNavigate, onSelectServiceForEstimator, onApplyEstimate, onOpenContact }) {
  const industries = [
    {
      icon: Cpu,
      name: 'SaaS & Tech Startups',
      desc: 'High-converting product sites, waitlists, and interactive web applications.'
    },
    {
      icon: ShoppingBag,
      name: 'E-Commerce & Retail',
      desc: 'Fast WooCommerce and custom storefronts built for mobile checkout.'
    },
    {
      icon: Building2,
      name: 'B2B, Consulting & Agencies',
      desc: 'Authority websites, case-study hubs, and automated lead-capture funnels.'
    },
    {
      icon: HeartPulse,
      name: 'Healthcare & Wellness',
      desc: 'Accessible, trustworthy clinic websites with seamless appointment booking.'
    },
    {
      icon: Home,
      name: 'Real Estate & Architecture',
      desc: 'Visual property showcases, portfolio galleries, and inquiry routing.'
    },
    {
      icon: GraduationCap,
      name: 'Education & Digital Media',
      desc: 'Course platforms, content hubs, and clean membership portals.'
    }
  ];

  return (
    <div className="pt-24 sm:pt-28 bg-paper dark:bg-paper-dark min-h-screen transition-colors duration-300">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        {/* Services Page Hero */}
        <div className="max-w-3xl mx-auto text-center space-y-4 pt-8 pb-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            <span className="text-accent">&gt;</span>
            <span>Complete Service Suite</span>
            <span className="text-accent">&lt;</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading leading-[1.1]">
            Web design, development &amp;{' '}
            <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.1em]">
              care
            </span>{' '}
            for every industry.
          </h1>
          <p className="text-base sm:text-lg text-muted dark:text-muted-dark leading-relaxed">
            Whether you need a fresh WordPress website, a custom React web application, a full redesign, or reliable monthly maintenance—we deliver with fixed-scope clarity.
          </p>
        </div>
      </div>

      {/* Interactive 6-Service Explorer */}
      <ServicesSection
        onSelectServiceForEstimator={onSelectServiceForEstimator}
        onOpenContact={onOpenContact}
      />

      {/* Industries We Serve */}
      <section className="py-16 sm:py-20 border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark">
        <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
              <span className="text-accent">&gt;</span>
              <span>Industries We Serve</span>
              <span className="text-accent">&lt;</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-heading">
              Built for ambitious teams across{' '}
              <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.1em]">
                all sectors
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((ind) => {
              const Icon = ind.icon;
              return (
                <div key={ind.name} className="studio-card studio-card-hover p-6 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-extrabold text-ink dark:text-white font-heading">
                    {ind.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted dark:text-muted-dark leading-relaxed">
                    {ind.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent transition-all"
            >
              <span>Discuss Your Industry &amp; Goals</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      <ApproachSection onOpenContact={onOpenContact} />

      <ProjectEstimator
        onApplyEstimate={(data) => {
          onApplyEstimate(data);
          onNavigate('contact');
        }}
      />

      <FaqSection onOpenContact={onOpenContact} />
    </div>
  );
}
