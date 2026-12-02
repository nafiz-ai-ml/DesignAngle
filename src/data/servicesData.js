export const servicesData = [
  {
    id: 'website-design-development',
    slug: 'website-design-development',
    route: '/services/website-design-development',
    isPrimary: true,
    tag: 'Primary Service',
    title: 'Website Design & Development',
    shortTitle: 'Design & Development',
    headline: 'Professional, responsive, conversion-focused business websites built around your goals.',
    description:
      'We design and develop clear, trustworthy websites tailored to your brand and industry. Whether delivered on WordPress and Elementor for easy team editing or custom-built where appropriate, every site is structured to help your business get found and earn trust.',
    whoIsItFor:
      'Plumbing companies, construction contractors, restaurants, tour operators, and growing businesses that need a credible, mobile-ready website built to turn visitors into inquiries.',
    platformsNote:
      'WordPress and Elementor are our primary delivery platforms for business websites, giving you full control over pages and updates. Custom development is used when project requirements genuinely call for it.',
    problemsSolved: [
      'Outdated or generic websites that fail to build trust with new customers',
      'Confusing navigation where visitors cannot quickly find services, menus, or contact routes',
      'Broken or cramped layouts on smartphones where most local customers browse',
      'Missing or unreliable inquiry forms and click-to-call pathways'
    ],
    deliverables: [
      'Website strategy and discovery',
      'Sitemap and information architecture',
      'Custom UI/UX design',
      'Responsive desktop, tablet, and mobile layouts',
      'WordPress and Elementor development (or custom build when appropriate)',
      'Focused landing pages',
      'Contact and quote request forms',
      'Booking integration where scoped',
      'Basic technical and on-page SEO setup',
      'Performance optimization',
      'Cross-device testing',
      'Website launch and handover walkthrough'
    ],
    notIncluded:
      'Domain registration, hosting fees, paid third-party plugin licenses, and full copywriting unless explicitly scoped.',
    timeline: '2–6 weeks depending on page count and content readiness',
    startingPrice: 'From $400 (1-Yr Domain & Hosting Included)',
    techIcons: [
      { src: '/logo_icon/icons8-wordpress-94.png', name: 'WordPress', invert: false },
      { src: '/logo_icon/javascript.svg', name: 'JavaScript', invert: false }
    ]
  },
  {
    id: 'website-redesign',
    slug: 'website-redesign',
    route: '/services/website-redesign',
    isPrimary: false,
    tag: 'Specialist Service',
    title: 'Website Redesign',
    shortTitle: 'Website Redesign',
    headline: 'Transform outdated, poorly structured, or underperforming websites into modern digital experiences.',
    description:
      'If your current website looks dated, loads slowly, or frustrates mobile visitors, we audit what is holding it back and rebuild the visual design, navigation, and technical foundation while protecting your existing URL structure.',
    whoIsItFor:
      'Established businesses whose current website no longer reflects the quality of their work or fails to convert visitors into calls and inquiries.',
    platformsNote:
      'We evaluate your existing setup first and recommend the cleanest upgrade path—refreshing on WordPress/Elementor or migrating cleanly without unnecessary complexity.',
    problemsSolved: [
      'Dated visual design that creates doubt before a prospect ever contacts you',
      'Cluttered menus and buried service or booking information',
      'Poor mobile responsiveness and slow page loading',
      'Disorganized URLs or missing redirects during site updates'
    ],
    deliverables: [
      'Existing website audit',
      'UX and design assessment',
      'Visual redesign aligned with your brand',
      'Mobile responsiveness improvements',
      'Navigation and content structure improvements',
      'Performance improvements',
      'Technical SEO checks',
      'URL structure review',
      '301 redirects where required',
      'Cross-browser testing',
      'Controlled website launch'
    ],
    notIncluded:
      'Rewriting large multi-hundred-page legacy archives or third-party ad campaigns unless separately scoped.',
    timeline: '3–5 weeks depending on site size',
    startingPrice: 'From $350 (1-Yr Domain & Hosting Included)',
    techIcons: [
      { src: '/logo_icon/icons8-wordpress-94.png', name: 'WordPress', invert: false },
      { src: '/logo_icon/visual-studio-code.svg', name: 'UI Audit', invert: false }
    ]
  },
  {
    id: 'ai-visibility',
    slug: 'ai-visibility',
    route: '/services/ai-visibility',
    isPrimary: false,
    tag: 'Specialist Service (GEO)',
    title: 'AI Visibility (GEO)',
    shortTitle: 'AI Visibility (GEO)',
    headline: 'Improve how your brand, services, and information are discovered and understood in AI-powered search.',
    description:
      'Generative Engine Optimization (GEO) focuses on making your business website structurally clear, crawlable, and entity-consistent so modern AI-powered search and answer experiences can accurately interpret who you are and what you offer.',
    whoIsItFor:
      'Businesses that want clean technical structure, consistent brand and service information, and Schema.org markup so search engines and AI answer systems can parse their site reliably.',
    platformsNote:
      'Important transparency: AI search visibility depends on external platforms, their systems, available sources, and changing algorithms. We never promise guaranteed rankings, citations, or mentions in ChatGPT, Gemini, Perplexity, or other AI platforms.',
    problemsSolved: [
      'Inconsistent business, service, and location details across key pages',
      'Important service information trapped in images or unstructured layouts',
      'Missing or incomplete Schema.org structured data',
      'Technical crawlability or semantic heading issues that obscure page meaning'
    ],
    deliverables: [
      'AI visibility baseline assessment',
      'Website content and structure audit',
      'Entity and brand information consistency review',
      'Structured data / Schema.org implementation where appropriate',
      'Technical accessibility and crawlability review',
      'Content clarity and topical coverage improvements',
      'Relevant business information optimization',
      'Ongoing monitoring and reporting where agreed'
    ],
    notIncluded:
      'Guaranteed recommendations, rankings, or citations in ChatGPT, Gemini, Perplexity, or third-party AI platforms.',
    timeline: '1–3 weeks for audits & optimization; monthly options available',
    startingPrice: 'Audits from $150',
    techIcons: [
      { src: '/logo_icon/nextdotjs.svg', name: 'Structured Web', invert: true },
      { src: '/logo_icon/claude.svg', name: 'GEO Review', invert: false }
    ]
  },
  {
    id: 'website-maintenance',
    slug: 'website-maintenance',
    route: '/services/website-maintenance',
    isPrimary: false,
    tag: 'Ongoing Care',
    title: 'Website Maintenance & Security',
    shortTitle: 'Maintenance & Security',
    headline: 'Keep your business website updated, backed up, monitored, and technically maintained.',
    description:
      'Websites need consistent care after launch. Our maintenance plans handle scheduled WordPress core, theme, and plugin updates, regular backups, security checks, and minor content updates within clear business-hour support limits.',
    whoIsItFor:
      'Business owners who want a reliable technical partner to keep their website healthy, backed up, and up to date without managing updates themselves.',
    platformsNote:
      'Support is provided within stated business hours with defined monitoring frequency, backup retention, and included monthly maintenance hours—no exaggerated 24/7 human support claims.',
    problemsSolved: [
      'Broken layouts or plugin conflicts from unmonitored automatic updates',
      'Outdated WordPress core, themes, and plugins creating security risks',
      'Contact forms silently failing without anyone noticing',
      'Lack of tested backups when something goes wrong'
    ],
    deliverables: [
      'WordPress core, theme, and plugin updates',
      'Regular off-site backups according to plan retention',
      'Security checks and hardening',
      'Automated uptime monitoring',
      'Form functionality checks',
      'Basic technical troubleshooting',
      'Minor content updates within agreed monthly limits',
      'Recovery assistance according to the selected plan',
      'Monthly maintenance reports where included'
    ],
    notIncluded:
      'Full website redesigns, net-new custom features beyond monthly limits, or third-party hosting fees.',
    timeline: 'Ongoing monthly plans',
    startingPrice: 'From $99/month',
    techIcons: [
      { src: '/logo_icon/icons8-wordpress-94.png', name: 'WordPress', invert: false },
      { src: '/logo_icon/visual-studio-code.svg', name: 'Checks', invert: false }
    ]
  }
];
