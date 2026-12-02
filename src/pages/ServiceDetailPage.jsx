import React from 'react';
import { servicesData } from '../data/servicesData';
import { pricingCategories } from '../data/pricingData';
import { ArrowLeft, ArrowRight, Check, AlertCircle, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';

export default function ServiceDetailPage({ serviceSlug, onNavigate, onSelectPackage }) {
  const service = servicesData.find((s) => s.slug === serviceSlug) || servicesData[0];
  const pricingSection = pricingCategories.find((c) => c.id === service.id);
  const otherServices = servicesData.filter((s) => s.id !== service.id);

  const handleChoose = (pkg) => {
    if (onSelectPackage) {
      onSelectPackage({
        service: service.title.replace(' (GEO)', ''),
        budget: pkg ? pkg.price : service.startingPrice,
        goals: pkg
          ? `Interested in ${pkg.name} (${pkg.prefix} ${pkg.price}) for ${service.title}.`
          : `Interested in ${service.title}.`,
      });
    }
    onNavigate('contact');
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-paper dark:bg-paper-dark min-h-screen transition-colors duration-300">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted pt-4 pb-8">
          <button type="button" onClick={() => onNavigate('home')} className="hover:text-accent">
            Home
          </button>
          <span>/</span>
          <button type="button" onClick={() => onNavigate('services')} className="hover:text-accent">
            Services
          </button>
          <span>/</span>
          <span className="text-ink dark:text-white font-semibold">{service.title}</span>
        </nav>

        {/* Service Hero */}
        <div className="max-w-3xl space-y-5 pb-12 border-b border-border dark:border-border-dark">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-lg border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark text-[11px] font-mono font-bold uppercase tracking-wider text-accent">
              {service.tag}
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-mono font-semibold">
              {service.startingPrice}
            </span>
            <span className="text-xs font-mono text-muted">{service.timeline}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-ink dark:text-white font-heading leading-[1.1]">
            {service.title}
          </h1>

          <p className="text-base sm:text-xl text-muted dark:text-muted-dark leading-relaxed">
            {service.headline}
          </p>

          <p className="text-sm sm:text-base text-muted dark:text-muted-dark leading-relaxed">
            {service.description}
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleChoose(null)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-accent hover:bg-accent-hover text-white text-sm font-semibold btn-tactile-accent transition-all"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-border dark:border-border-dark bg-paper-card dark:bg-paper-cardDark text-ink dark:text-white text-sm font-semibold hover:border-accent transition-all"
            >
              <span>View Pricing Packages</span>
            </button>
          </div>
        </div>

        {/* Problems & Deliverables */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12">
            <div className="lg:col-span-5 space-y-6">
              <div className="studio-card p-6 space-y-3">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                  Who This Is For
                </h2>
                <p className="text-sm text-muted dark:text-muted-dark leading-relaxed">
                  {service.whoIsItFor}
                </p>
              </div>

              <div className="studio-card p-6 space-y-3">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-ink dark:text-white">
                  Common Problems Solved
                </h2>
                <ul className="space-y-2.5">
                  {service.problemsSolved.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted dark:text-muted-dark">
                      <AlertCircle className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-900 dark:text-amber-200 space-y-1.5">
                <p className="font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Approach &amp; Expectations</span>
                </p>
                <p className="leading-relaxed">{service.platformsNote}</p>
              </div>
            </div>

            <div className="lg:col-span-7 studio-card p-6 sm:p-8 space-y-5">
              <h2 className="text-xl font-extrabold text-ink dark:text-white font-heading pb-3 border-b border-border dark:border-border-dark">
                Possible Deliverables
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.deliverables.map((item) => (
                  <div
                    key={item}
                    className="p-3.5 rounded-xl bg-paper dark:bg-paper-subtleDark border border-border/70 dark:border-border-dark flex items-start gap-2.5 text-xs sm:text-sm text-ink/90 dark:text-gray-200"
                  >
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-border dark:border-border-dark text-xs text-muted dark:text-muted-dark">
                <strong className="text-ink dark:text-white">Not Included by Default:</strong> {service.notIncluded}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Service-Specific Pricing Tiers */}
        {pricingSection && (
          <Reveal>
            <div className="py-12 border-t border-border dark:border-border-dark space-y-8">
              <div className="space-y-1">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-accent">
                  {pricingSection.billingType}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-heading">
                  {service.title} Packages
                </h2>
                <p className="text-xs sm:text-sm text-muted dark:text-muted-dark">
                  {pricingSection.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {pricingSection.packages.map((pkg) => (
                  <div
                    key={pkg.name}
                    className={`rounded-3xl p-6 flex flex-col justify-between ${
                      pkg.featured
                        ? 'bg-paper-card dark:bg-paper-cardDark border-2 border-accent shadow-elevated'
                        : 'studio-card studio-card-hover'
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-extrabold text-ink dark:text-white font-heading">{pkg.name}</h3>
                        <span className="text-[10px] font-mono text-muted">{pkg.prefix}</span>
                      </div>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-3xl font-extrabold text-ink dark:text-white font-heading">{pkg.price}</span>
                        <span className="text-xs font-mono text-muted">{pkg.period === '/month' ? '/month' : 'one-time'}</span>
                      </div>
                      <p className="text-xs text-muted dark:text-muted-dark">{pkg.summary}</p>
                      <ul className="space-y-2 pt-3 border-t border-border dark:border-border-dark">
                        {pkg.features.map((f) => (
                          <li key={f} className="flex items-start gap-2 text-xs text-ink/85 dark:text-gray-200">
                            <Check className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleChoose(pkg)}
                      className="mt-6 w-full py-3 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-semibold btn-tactile-accent"
                    >
                      {pkg.cta}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        )}

        {/* Explore Other Services */}
        <div className="pt-12 border-t border-border dark:border-border-dark space-y-6">
          <h3 className="text-lg font-extrabold text-ink dark:text-white font-heading">
            Other Services at DesignAngle
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherServices.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onNavigate(`service-${other.id}`)}
                className="studio-card studio-card-hover p-5 text-left space-y-2"
              >
                <span className="text-[10px] font-mono font-bold uppercase text-accent">{other.startingPrice}</span>
                <h4 className="text-base font-bold text-ink dark:text-white font-heading">{other.title}</h4>
                <p className="text-xs text-muted dark:text-muted-dark line-clamp-2">{other.headline}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
