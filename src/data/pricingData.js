export const domainHostingOffer = {
  headline: 'Get 1 Year of Domain & Hosting Included — At No Extra Cost.',
  subheadline:
    'Every eligible Website Design & Development and Website Redesign package includes one year of standard domain registration or renewal and website hosting. After the first year, the client is responsible for the applicable domain and hosting renewal costs.',
  terms: [
    'The first 12 months of eligible standard domain registration/renewal and standard website hosting are included at no extra charge.',
    'From the second year onward, domain and hosting renewal costs are paid directly by the client at standard provider rates.',
    'The included domain must be a standard, eligible domain extension (such as .com, .co.uk, .ca, or .com.au where eligible). Premium or unusually expensive domains are excluded.',
    'Business email hosting (such as Google Workspace or Microsoft 365), premium high-resource hosting, paid third-party plugins, and external SaaS subscriptions are excluded unless explicitly included in your proposal.',
    'Included hosting is sized appropriately for the agreed website scope—never misleadingly marketed as "unlimited" resources.',
    'Domains are registered in the client’s name or under an arrangement that preserves full client ownership and control.',
    'If you already own a domain, we can connect your existing domain to the included hosting or review renewal applicability once provider rules are confirmed.'
  ]
};

export const pricingCategories = [
  {
    id: 'website-design-development',
    title: 'Website Design & Development',
    billingType: 'One-Time Packages (Includes 1 Year Domain & Hosting)',
    includesDomainHosting: true,
    description:
      'Final project pricing depends on page count, required features, content readiness, integrations, and technical complexity. A detailed proposal is provided before work begins.',
    packages: [
      {
        name: 'Starter Website',
        price: '$400',
        prefix: 'Package price',
        period: 'one-time',
        summary: 'Designed for small businesses that need a professional, mobile-ready online presence.',
        featured: false,
        features: [
          'Up to 5 website pages',
          'Professional, responsive design',
          'Mobile, tablet, and desktop compatibility',
          'Essential business information sections',
          'Contact / quote request form',
          'Basic on-page SEO & performance optimization',
          'SSL setup where supported',
          'Website launch and deployment',
          '1 year of standard domain registration and hosting included'
        ],
        cta: 'Get Started'
      },
      {
        name: 'Growth Website',
        price: '$750',
        prefix: 'Package price',
        period: 'one-time',
        summary: 'For growing businesses that need a more comprehensive website with dedicated service pages.',
        featured: true,
        features: [
          'Up to 10 pages',
          'Custom UI/UX design',
          'Responsive development',
          'Dedicated service pages',
          'Enhanced contact and enquiry forms',
          'CMS integration where appropriate',
          'Basic SEO setup & analytics integration',
          'Performance optimization',
          '1 year of standard domain registration and hosting included'
        ],
        cta: 'Choose This Package'
      },
      {
        name: 'Advanced Website',
        price: '$1,200',
        prefix: 'Starting at',
        period: 'one-time',
        summary: 'For businesses requiring larger page structures, custom forms, or tailored integrations.',
        featured: false,
        features: [
          'More extensive page structures',
          'Advanced design requirements',
          'Additional functionality & custom forms',
          'Custom integrations & CMS features where appropriate',
          'Enhanced SEO and technical setup',
          'Expanded testing and quality assurance',
          '1 year of standard domain registration and hosting included (subject to agreed hosting requirements)'
        ],
        cta: 'Request a Custom Quote'
      }
    ]
  },
  {
    id: 'website-redesign',
    title: 'Website Redesign',
    billingType: 'One-Time Packages (Includes 1 Year Domain & Hosting)',
    includesDomainHosting: true,
    description:
      'Modernize outdated or underperforming websites while improving layout clarity, mobile usability, and technical SEO health.',
    packages: [
      {
        name: 'Essential Redesign',
        price: '$350',
        prefix: 'Package price',
        period: 'one-time',
        summary: 'For small businesses with outdated websites that need a modern visual and mobile update.',
        featured: false,
        features: [
          'Existing website review',
          'Redesign of up to 5 pages',
          'Responsive mobile improvements',
          'Modern UI/UX & navigation improvements',
          'Basic on-page SEO & performance checks',
          'Website launch support',
          '1 year of standard domain registration or renewal and hosting included'
        ],
        cta: 'Get Started'
      },
      {
        name: 'Growth Redesign',
        price: '$650',
        prefix: 'Package price',
        period: 'one-time',
        summary: 'For businesses that need a more comprehensive redesign and conversion-focused structure.',
        featured: true,
        features: [
          'Redesign of up to 10 pages',
          'Improved information architecture',
          'Custom UI/UX & responsive improvements',
          'Conversion-focused layouts',
          'Contact and enquiry form improvements',
          'Basic SEO & performance optimization',
          'Migration support where required',
          '1 year of standard domain registration or renewal and hosting included'
        ],
        cta: 'Choose This Package'
      },
      {
        name: 'Complete Redesign',
        price: '$1,000',
        prefix: 'Starting at',
        period: 'one-time',
        summary: 'For businesses that need an extensive website transformation and content restructuring.',
        featured: false,
        features: [
          'Larger website redesign scope',
          'Advanced UI/UX & content structure improvements',
          'Advanced functionality where required',
          'Technical, SEO & performance improvements',
          'Migration and launch support',
          '1 year of standard domain registration or renewal and hosting included (subject to agreed hosting requirements)'
        ],
        cta: 'Request a Custom Quote'
      }
    ]
  },
  {
    id: 'ai-visibility',
    title: 'AI Visibility (GEO)',
    billingType: 'One-Time Audits/Optimization & Monthly Monitoring',
    includesDomainHosting: false,
    description:
      'Improve structure, content clarity, and machine-readable Schema.org data. AI search visibility is an evolving area and platform recommendations or rankings cannot be guaranteed.',
    packages: [
      {
        name: 'AI Visibility Audit',
        price: '$150',
        prefix: 'One-time audit',
        period: 'one-time',
        summary: 'Initial diagnostic of how search crawlers and AI systems currently interpret your website.',
        featured: false,
        features: [
          'Initial AI visibility assessment',
          'Website structure review',
          'Business information consistency review',
          'Content and schema review',
          'Identified improvement opportunities',
          'Actionable audit report'
        ],
        cta: 'Get Started'
      },
      {
        name: 'AI Visibility Optimization',
        price: '$350',
        prefix: 'One-time setup',
        period: 'one-time',
        summary: 'Hands-on implementation of structured data, entity clarity, and FAQ/service improvements.',
        featured: true,
        features: [
          'Website content structure improvements',
          'Business entity information improvements',
          'Relevant Schema.org implementation',
          'FAQ and service content optimization',
          'Technical improvements where appropriate',
          'Implementation recommendations'
        ],
        cta: 'Choose This Package'
      },
      {
        name: 'Ongoing AI Visibility',
        price: '$250',
        prefix: 'Starting at',
        period: '/month',
        summary: 'Recurring monthly reviews, monitoring where measurable data exists, and ongoing optimization guidance.',
        featured: false,
        features: [
          'Periodic website reviews',
          'Content and structure recommendations',
          'AI visibility monitoring where measurable data is available',
          'Ongoing optimization recommendations',
          'Monthly progress summary'
        ],
        cta: 'Get Started'
      }
    ]
  },
  {
    id: 'website-maintenance',
    title: 'Website Maintenance & Security',
    billingType: 'Recurring Monthly Plans',
    includesDomainHosting: false,
    description:
      'Predictable monthly care with defined backup frequency, update management, support hours, and response expectations during standard business hours.',
    packages: [
      {
        name: 'Basic Care',
        price: '$99',
        prefix: 'Monthly plan',
        period: '/month',
        summary: 'Essential scheduled updates, weekly backups, and security checks for stable websites.',
        featured: false,
        features: [
          'Scheduled monthly core, theme & plugin updates',
          'Weekly off-site backups (14-day retention)',
          'Monthly security & malware scan checks',
          'Basic bug fixes within scope (up to 30 mins/mo)',
          'Email support during business hours (2-business-day target)'
        ],
        cta: 'Choose This Package'
      },
      {
        name: 'Business Care',
        price: '$199',
        prefix: 'Monthly plan',
        period: '/month',
        summary: 'Active health monitoring, daily backups, and minor content updates for growing businesses.',
        featured: true,
        features: [
          'Everything in Basic Care (bi-weekly updates)',
          'Daily off-site backups (30-day retention)',
          'Automated website health & uptime monitoring',
          'Monthly contact & enquiry form checks',
          'Up to 1.5 hours/mo for minor content edits & bug fixes',
          'Priority business-hours response (1-business-day target)'
        ],
        cta: 'Choose This Package'
      },
      {
        name: 'Advanced Care',
        price: '$349',
        prefix: 'Monthly plan',
        period: '/month',
        summary: 'Higher-touch maintenance hours, staging update testing, and priority recovery assistance.',
        featured: false,
        features: [
          'Everything in Business Care (weekly staging-tested updates)',
          'Daily off-site backups (60-day retention)',
          'Monthly performance & technical health report',
          'Up to 3 hours/mo for content updates & troubleshooting',
          'Priority recovery assistance within agreed business hours',
          'Additional work outside monthly hours quoted separately'
        ],
        cta: 'Choose This Package'
      }
    ]
  }
];

export const pricingRulesNotes = [
  'All prices are in USD and represent starting or base package prices. Final project pricing depends on website scope, required features, content, integrations, and technical complexity.',
  'One-time project packages and recurring monthly plans (Ongoing AI Visibility and Website Maintenance) are clearly separated.',
  'One year of standard domain registration/renewal and hosting is included with eligible Website Design & Development and Website Redesign packages. Renewal from year two onward is the client’s responsibility.',
  'Business email hosting, premium plugins, paid third-party services, and major new features outside the agreed scope are billed separately. Every plan includes defined revision rounds and support limits—never vague "unlimited" promises.'
];
