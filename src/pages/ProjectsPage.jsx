import React from 'react';
import PortfolioSection from '../components/PortfolioSection';
import ProjectEstimator from '../components/ProjectEstimator';
import { ArrowLeft } from 'lucide-react';

export default function ProjectsPage({ onNavigate, onSelectProject, onApplyEstimate }) {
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
      </div>

      <PortfolioSection onSelectProject={onSelectProject} />
      <ProjectEstimator
        onApplyEstimate={(data) => {
          onApplyEstimate(data);
          onNavigate('contact');
        }}
      />
    </div>
  );
}
