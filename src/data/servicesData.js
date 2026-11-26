export const servicesData = [
  {
    id: 'website-design',
    tag: 'UI/UX & Brand',
    title: 'Website Design',
    headline: 'Bespoke, conversion-focused website design tailored to your brand and audience.',
    description: 'We craft clean, high-trust visual interfaces and user journeys for businesses across every industry—from SaaS startups and e-commerce brands to local service leaders and corporate firms.',
    whoIsItFor: 'Businesses launching a new brand, product, or digital presence that want a distinct, modern look instead of a generic template.',
    problemsSolved: [
      'Generic, forgettable visual identity that fails to differentiate your brand',
      'Confusing navigation where visitors cannot find key offers or pricing',
      'Low mobile usability and cramped layouts on smartphones',
      'Weak call-to-action hierarchy that leaves traffic unconverted'
    ],
    deliverables: [
      'Information architecture, sitemap, and wireframe planning',
      'Custom responsive UI/UX design for desktop, tablet, and mobile',
      'Consistent typography, color tokens, and reusable component system',
      'Conversion-led landing page layouts and clear CTA flows',
      'Accessibility contrast and semantic heading structure checks',
      'Design handover and implementation-ready style guide'
    ],
    notIncluded: 'Ongoing monthly content publishing or paid ad management unless separately arranged.',
    timeline: '2–4 weeks depending on page count',
    techIcons: [
      { src: '/logo_icon/visual-studio-code.svg', name: 'UI System', invert: false },
      { src: '/logo_icon/javascript.svg', name: 'Interactive', invert: false }
    ]
  },
  {
    id: 'website-development',
    tag: 'Full-Stack Web',
    title: 'Website Development',
    headline: 'Fast, scalable, and cleanly engineered websites built for real-world performance.',
    description: 'We turn designs into production-ready websites using modern frontend and backend technologies—optimized for Core Web Vitals, SEO structure, security, and smooth integrations.',
    whoIsItFor: 'Companies, startups, and growing organizations that need reliable, fast-loading websites with custom functionality, APIs, or CMS flexibility.',
    problemsSolved: [
      'Slow page speeds and bloated code hurting Google rankings and conversions',
      'Broken responsive states across browsers and mobile viewports',
      'Disconnected contact forms, booking tools, and CRM pipelines',
      'Fragile setups that break whenever content is updated'
    ],
    deliverables: [
      'Clean semantic HTML/CSS/JavaScript or React / Next.js build',
      'CMS integration or headless content setup for easy updates',
      'Form validation, spam protection, and authenticated email delivery',
      'Technical SEO setup (meta tags, Open Graph, XML sitemap, schema)',
      'Core Web Vitals and image optimization (WebP/AVIF)',
      '40-point cross-device QA and production deployment'
    ],
    notIncluded: 'Third-party hosting or domain registration fees.',
    timeline: '3–6 weeks depending on scope',
    techIcons: [
      { src: '/logo_icon/nextdotjs.svg', name: 'Next.js', invert: true },
      { src: '/logo_icon/javascript.svg', name: 'JavaScript', invert: false }
    ]
  },
  {
    id: 'wordpress-web-design',
    tag: 'CMS & WooCommerce',
    title: 'WordPress Web Design',
    headline: 'Flexible, easy-to-manage WordPress & Elementor websites built without bloat.',
    description: 'We plan, design, and configure conversion-focused WordPress websites using Elementor and carefully vetted plugins—giving your team full control over pages, blogs, and products.',
    whoIsItFor: 'Businesses, agencies, e-commerce stores, and service providers who want the flexibility of WordPress with a refined, custom agency finish.',
    problemsSolved: [
      'Clunky pre-made themes full of unused scripts and slow load times',
      'Difficult backend layouts that require a developer for every text edit',
      'Plugin conflicts, security gaps, and poor mobile formatting',
      'Unoptimized checkout or lead-capture forms'
    ],
    deliverables: [
      'Lightweight WordPress setup and clean Elementor Global Site Settings',
      'Custom responsive page templates (Home, Services, Portfolio, Contact)',
      'WooCommerce or booking/lead-capture plugin integration',
      'On-page SEO configuration and caching/performance setup',
      'Security hardening, automated backup setup, and SSL verification',
      'Video walkthrough so your team can edit content effortlessly'
    ],
    notIncluded: 'Bespoke proprietary PHP plugin engineering unless separately scoped.',
    timeline: '2–5 weeks depending on page count',
    techIcons: [
      { src: '/logo_icon/icons8-wordpress-94.png', name: 'WordPress', invert: false },
      { src: '/logo_icon/javascript.svg', name: 'JS', invert: false }
    ]
  },
  {
    id: 'custom-web-application',
    tag: 'Portals & SaaS',
    title: 'Custom Web Application',
    headline: 'Purpose-built web apps, client portals, and dashboards tailored to your workflow.',
    description: 'When off-the-shelf software or standard CMS plugins cannot handle your business logic, we engineer secure, scalable web applications with React, Next.js, Node.js, and modern databases.',
    whoIsItFor: 'Growing businesses, SaaS founders, and operational teams needing custom client portals, booking engines, internal dashboards, or interactive tools.',
    problemsSolved: [
      'Manual spreadsheets and scattered emails slowing down operations',
      'Off-the-shelf SaaS tools charging high per-seat fees without fitting your workflow',
      'Lack of real-time dashboards or self-service portals for your customers',
      'Data silos between your website, database, and external APIs'
    ],
    deliverables: [
      'Technical discovery, scope specification, and database architecture',
      'Role-based authentication and secure user access control',
      'Interactive React / Next.js frontend and Node.js API endpoints',
      'Client portals, intake workflows, or custom KPI dashboards',
      'Server-side input validation and third-party API integrations',
      'Production cloud deployment, documentation, and handover'
    ],
    notIncluded: 'Third-party cloud database or API subscription costs.',
    timeline: '5–10 weeks scoped through discovery',
    techIcons: [
      { src: '/logo_icon/nextdotjs.svg', name: 'Next.js', invert: true },
      { src: '/logo_icon/nodejs.svg', name: 'Node.js', invert: false }
    ]
  },
  {
    id: 'website-redesign',
    tag: 'Modernize & Convert',
    title: 'Website Redesign',
    headline: 'Transform your outdated website into a modern, high-converting digital asset.',
    description: 'We audit your existing site to uncover why visitors leave, then rebuild the messaging hierarchy, visual design, mobile UX, and speed—preserving your existing SEO equity.',
    whoIsItFor: 'Established businesses whose current website looks dated, loads slowly, or no longer reflects the quality of their products and services.',
    problemsSolved: [
      'High bounce rates caused by dated aesthetics and cluttered layouts',
      'Poor mobile experience frustrating over half of your visitors',
      'Outdated messaging that no longer matches your current offers',
      'Slow Core Web Vitals hurting both user trust and search visibility'
    ],
    deliverables: [
      'Full UX, speed, and conversion audit of your current website',
      'Restructured navigation and outcome-focused page hierarchy',
      'Modern visual refresh with dark/light or brand-aligned design tokens',
      'URL mapping and 301 redirect plan to protect existing SEO rankings',
      'Updated lead forms, CRM hooks, and analytics tracking',
      'Zero-downtime staging build and smooth production cutover'
    ],
    notIncluded: 'Rewriting large multi-hundred-page legacy archives unless scoped.',
    timeline: '3–5 weeks depending on site size',
    techIcons: [
      { src: '/logo_icon/icons8-wordpress-94.png', name: 'WordPress', invert: false },
      { src: '/logo_icon/nextdotjs.svg', name: 'Next.js', invert: true }
    ]
  },
  {
    id: 'website-maintenance',
    tag: 'Care & Security',
    title: 'Website Maintenance',
    headline: 'Proactive updates, daily backups, security monitoring, and ongoing support.',
    description: 'Keep your website fast, secure, and error-free year-round. We handle core/plugin updates, staging tests, uptime monitoring, and quick design or content adjustments.',
    whoIsItFor: 'Business owners and teams who want peace of mind knowing a dedicated technical partner keeps their website healthy and protected.',
    problemsSolved: [
      'Sites breaking unexpectedly after automatic WordPress or plugin updates',
      'Security vulnerabilities, malware risks, and contact form spam',
      'Gradual speed degradation as unoptimized images and scripts pile up',
      'No reliable developer on call for quick edits or emergencies'
    ],
    deliverables: [
      'Weekly managed WordPress core, theme, and plugin updates',
      'Daily automated off-site cloud backups with tested restoration',
      '24/7 uptime monitoring and immediate incident response',
      'Monthly speed, broken-link, and form-delivery verification checks',
      'Security hardening and spam protection tuning',
      'Dedicated monthly support hours for content or layout updates'
    ],
    notIncluded: 'Full website rebuilds or major new web application modules.',
    timeline: 'Ongoing monthly care plan',
    techIcons: [
      { src: '/logo_icon/visual-studio-code.svg', name: 'QA & Care', invert: false },
      { src: '/logo_icon/icons8-wordpress-94.png', name: 'WordPress', invert: false }
    ]
  }
];
