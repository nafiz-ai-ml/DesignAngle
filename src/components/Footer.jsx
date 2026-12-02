import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { Mail, MapPin, ShieldCheck } from 'lucide-react';

export default function Footer({ onNavigate }) {
  const { theme } = useTheme();

  // Official brand logos styled inside modern tactile studio pills with subtle brand hover accents
  const socialLinks = [
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com',
      hoverClass: 'hover:border-[#0A66C2]/50 hover:text-[#0A66C2] hover:bg-[#0A66C2]/10 dark:hover:text-[#3897F0]',
      svg: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      name: 'GitHub',
      href: 'https://github.com',
      hoverClass: 'hover:border-ink/40 hover:text-ink hover:bg-ink/5 dark:hover:border-white/40 dark:hover:text-white dark:hover:bg-white/10',
      svg: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: 'https://youtube.com',
      hoverClass: 'hover:border-[#FF0000]/50 hover:text-[#FF0000] hover:bg-[#FF0000]/10 dark:hover:text-[#FF4E45]',
      svg: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://instagram.com',
      hoverClass: 'hover:border-[#E4405F]/50 hover:text-[#E4405F] hover:bg-[#E4405F]/10 dark:hover:text-[#F56040]',
      svg: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
        </svg>
      ),
    },
    {
      name: 'X',
      href: 'https://x.com',
      hoverClass: 'hover:border-ink/40 hover:text-ink hover:bg-ink/5 dark:hover:border-white/40 dark:hover:text-white dark:hover:bg-white/10',
      svg: (
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://facebook.com',
      hoverClass: 'hover:border-[#1877F2]/50 hover:text-[#1877F2] hover:bg-[#1877F2]/10 dark:hover:text-[#4599FF]',
      svg: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      href: 'https://whatsapp.com',
      hoverClass: 'hover:border-[#25D366]/50 hover:text-[#128C7E] hover:bg-[#25D366]/10 dark:hover:text-[#25D366]',
      svg: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.828 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.188.109-1.906-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.141-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.266-.297.594-.375.797-.375.203 0 .391 0 .563.016.188.016.438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.141-.313.297-.141.594.172.297.781 1.281 1.672 2.078 1.156 1.031 2.125 1.344 2.422 1.5.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.141.266.094 1.719.813 2.016.953.297.156.484.219.563.344.078.125.078.734-.172 1.438z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="border-t border-border dark:border-border-dark bg-paper dark:bg-paper-dark pt-14 sm:pt-16 pb-10 sm:pb-12 transition-colors duration-300">
      <div className="max-w-content mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-border dark:border-border-dark">
          {/* Brand Column (4 cols) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-lg"
            >
              <img
                src={theme === 'dark' ? '/assets/designangle-horizontal-reverse.svg' : '/assets/designangle-horizontal-color.svg'}
                alt="DesignAngle"
                className="h-8 w-auto object-contain"
                width="160"
                height="32"
              />
            </button>

            <p className="text-sm text-muted dark:text-muted-dark max-w-sm leading-relaxed">
              DesignAngle helps plumbing, construction, restaurant, tourism, and other service businesses build clear, trustworthy websites and maintain them reliably.
            </p>

            {/* Modern Tactile Social Dock with Official Brand Logos & Floating Tooltips */}
            <div className="space-y-2.5 pt-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-muted dark:text-muted-dark block">
                Follow &amp; Connect
              </span>
              <div className="inline-flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-paper-subtle/70 dark:bg-paper-subtleDark/60 border border-border/80 dark:border-border-dark">
                {socialLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className={`group relative w-9 h-9 rounded-xl border border-border/80 dark:border-border-dark bg-paper-card dark:bg-paper-cardDark text-ink/75 dark:text-gray-300 shadow-subtle hover:-translate-y-1 hover:shadow-tactile flex items-center justify-center transition-all duration-200 ${item.hoverClass}`}
                  >
                    {/* Floating Modern Tooltip */}
                    <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md bg-ink dark:bg-white text-white dark:text-ink text-[10px] font-mono font-bold opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 whitespace-nowrap shadow-sm">
                      {item.name}
                    </span>
                    {item.svg}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Pages Column (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-ink/90 dark:text-gray-200">
              Pages
            </h4>
            <ul className="space-y-2.5 text-sm text-muted dark:text-muted-dark">
              <li>
                <button type="button" onClick={() => onNavigate('home')} className="hover:text-accent transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('services')} className="hover:text-accent transition-colors">
                  Services
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('pricing')} className="hover:text-accent transition-colors">
                  Pricing
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('projects')} className="hover:text-accent transition-colors">
                  Projects
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('about')} className="hover:text-accent transition-colors">
                  About
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('contact')} className="hover:text-accent transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services Column (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-ink/90 dark:text-gray-200">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-muted dark:text-muted-dark">
              <li>
                <button type="button" onClick={() => onNavigate('service-website-design-development')} className="hover:text-accent transition-colors text-left">
                  Website Design &amp; Development
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('service-website-redesign')} className="hover:text-accent transition-colors text-left">
                  Website Redesign
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('service-ai-visibility')} className="hover:text-accent transition-colors text-left">
                  AI Visibility (GEO)
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('service-website-maintenance')} className="hover:text-accent transition-colors text-left">
                  Website Maintenance &amp; Security
                </button>
              </li>
            </ul>
          </div>

          {/* Legal & Inquiries Column (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-ink/90 dark:text-gray-200">
              Inquiries &amp; Legal
            </h4>
            <a
              href="mailto:inquiries@designangle.agency"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent dark:text-accent-dark hover:underline"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>inquiries@designangle.agency</span>
            </a>
            <div className="text-xs text-muted dark:text-muted-dark flex items-start gap-1.5">
              <MapPin className="w-3.5 h-3.5 mt-0.5 text-accent shrink-0" />
              <span>Global Delivery (US, UK, CA, AU &amp; Europe)</span>
            </div>
            <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted dark:text-muted-dark">
              <button type="button" onClick={() => onNavigate('privacy-policy')} className="hover:text-accent underline-offset-4 hover:underline">
                Privacy Policy
              </button>
              <button type="button" onClick={() => onNavigate('terms')} className="hover:text-accent underline-offset-4 hover:underline">
                Terms &amp; Conditions
              </button>
              <button type="button" onClick={() => onNavigate('cookie-policy')} className="hover:text-accent underline-offset-4 hover:underline">
                Cookie Policy
              </button>
              <button type="button" onClick={() => onNavigate('disclaimer')} className="hover:text-accent underline-offset-4 hover:underline">
                Disclaimer
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted dark:text-muted-dark">
          <div>
            © {new Date().getFullYear()} DesignAngle. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <button type="button" onClick={() => onNavigate('privacy-policy')} className="hover:text-ink dark:hover:text-gray-200 underline-offset-4 hover:underline">
              Privacy
            </button>
            <button type="button" onClick={() => onNavigate('terms')} className="hover:text-ink dark:hover:text-gray-200 underline-offset-4 hover:underline">
              Terms
            </button>
            <button type="button" onClick={() => onNavigate('cookie-policy')} className="hover:text-ink dark:hover:text-gray-200 underline-offset-4 hover:underline">
              Cookies
            </button>
            <button type="button" onClick={() => onNavigate('disclaimer')} className="hover:text-ink dark:hover:text-gray-200 underline-offset-4 hover:underline">
              Disclaimer
            </button>
            <span className="inline-flex items-center gap-1 text-ink/70 dark:text-gray-300 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Zero Fabricated Claims</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
