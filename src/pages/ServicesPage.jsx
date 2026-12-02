import React from 'react';
import ServicesSection from '../components/ServicesSection';
import IndustriesSection from '../components/IndustriesSection';
import PricingIntroSection from '../components/PricingIntroSection';
import ApproachSection from '../components/ApproachSection';
import FaqSection from '../components/FaqSection';
import { ArrowLeft } from 'lucide-react';

export default function ServicesPage({ onNavigate, onOpenContact, onSelectIndustryForContact }) {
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

        <div className="max-w-3xl mx-auto text-center space-y-4 pt-8 pb-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark shadow-subtle text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-muted dark:text-muted-dark">
            <span className="text-accent">&gt;</span>
            <span>Services</span>
            <span className="text-accent">&lt;</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading leading-[1.1]">
            Focused web services for{' '}
            <span className="font-serif italic font-normal text-accent dark:text-accent-dark text-[1.1em]">
              dependable
            </span>{' '}
            growth.
          </h1>
          <p className="text-base sm:text-lg text-muted dark:text-muted-dark leading-relaxed">
            Website Design &amp; Development is our core offering—supported by Website Redesign, AI Visibility (GEO), and Website Maintenance &amp; Security.
          </p>
        </div>
      </div>

      <ServicesSection onOpenContact={onOpenContact} onNavigate={onNavigate} />
      <IndustriesSection onSelectIndustryForContact={onSelectIndustryForContact} />
      <PricingIntroSection onNavigate={onNavigate} />
      <ApproachSection onOpenContact={onOpenContact} />
      <FaqSection onOpenContact={onOpenContact} />
    </div>
  );
}
