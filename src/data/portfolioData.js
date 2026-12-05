export const portfolioCategories = [
  'All',
  'Plumbing',
  'Construction',
  'Restaurant',
  'Tourism',
  'Other Projects',
  'Products & Platforms'
];

export const portfolioData = [
  {
    id: 'roktofinder',
    slug: 'roktofinder',
    title: 'RoktoFinder — Blood Donation Platform for Bangladesh',
    category: 'Products & Platforms',
    projectType: 'Products & Platforms',
    industry: 'Healthcare & Civic Tech',
    badge: 'Product / Platform',
    liveUrl: 'https://roktofinder.com',
    isConcept: false,
    conceptLabel: 'Independently Built Community Platform',
    summary:
      'A nationwide blood donor discovery platform built to help families in Bangladesh locate verified blood donors rapidly during emergencies—complete with QR-verified donor ID cards and print-ready certificates.',
    client: 'RoktoFinder (Bangladesh)',
    role: 'Product Architecture, UI/UX Design & Full-Stack Development',
    challenge:
      'During medical emergencies in Bangladesh, patients and families struggle to find matching blood donors quickly. Requests are scattered across random social posts with unverified contact details.',
    solution:
      'Engineered a fast, mobile-first donor discovery platform with location and blood-group filtering, plus a Verified Digital Donor ID Card & A4 Certificate generator featuring scannable QR verification and privacy controls.',
    keyFeatures: [
      'Instant blood group & district/area donor search',
      'Verified Digital Donor ID Card generator (Front, Back & Social Story)',
      '300 DPI PNG & Print-Ready PDF + Official A4 Certificate export',
      'Unique scannable QR code on every card for identity verification',
      'Donor achievement badges and built-in Privacy Mode toggle',
      'Full Bengali typography with Light & Dark theme support'
    ],
    deliverables: [
      'End-to-end product architecture & responsive UI',
      'High-speed frontend with TanStack & Tailwind CSS',
      'Supabase database, auth & donor verification flows',
      'Dynamic 300 DPI card & PDF certificate rendering engine'
    ],
    techStack: ['TypeScript', 'Node.js', 'Bun', 'TanStack', 'Supabase', 'Tailwind CSS'],
    image: '/project/roktofinder/1.png',
    screenshots: [
      '/project/roktofinder/1.png',
      '/project/roktofinder/2.png',
      '/project/roktofinder/3.png',
      '/project/roktofinder/4.png',
      '/project/roktofinder/5.png'
    ],
    disclosure:
      'Self-initiated live community platform built to help people find verified blood donors in Bangladesh.'
  },
  {
    id: 'rankup',
    slug: 'rankup',
    title: 'Rankup — Paid Public Leaderboard & 7-Day Visibility Platform',
    category: 'Products & Platforms',
    projectType: 'Products & Platforms',
    industry: 'SaaS & Product Discovery',
    badge: 'Product / Platform',
    liveUrl: null,
    isConcept: false,
    conceptLabel: 'Independently Built Platform',
    summary:
      'A transparent public product leaderboard where products rank strictly by what they pay—with zero auth friction, instant Paddle checkout, and 7 days of live visibility.',
    client: 'Rankup Platform',
    role: 'Product Design, Next.js Architecture & Payment Ledger Engineering',
    challenge:
      'Traditional startup directories bury new products behind opaque algorithms, long approval queues, and multi-step account onboarding.',
    solution:
      'Built a frictionless, zero-auth leaderboard powered by Next.js, TypeScript, and Supabase with real-time Paddle ledger syncing and a 15-minute boost protection window.',
    keyFeatures: [
      'Zero-auth submission flow with instant Paddle checkout',
      'Real-time mathematical leaderboard ordering across 20+ categories',
      '7 days of active leaderboard visibility before daily archival',
      '15-minute Boost Window to reclaim #1 if outbid',
      'Live Today Board, All-Time Board & Daily Archive views',
      'Clean Light & Dark mode interface'
    ],
    deliverables: [
      'Next.js & TypeScript full-stack application',
      'Real-time Supabase leaderboard & archival ledger',
      'Paddle webhook integration & rank calculation',
      'Responsive dashboard navigation & theme system'
    ],
    techStack: ['Next.js', 'TypeScript', 'Node.js', 'Supabase', 'Paddle', 'Tailwind CSS'],
    image: '/project/rankup/1.png',
    screenshots: [
      '/project/rankup/1.png'
    ],
    disclosure:
      'Independent software product engineered with Next.js, Supabase, and Paddle.'
  },
  {
    id: 'airconditionerbuyer',
    slug: 'airconditionerbuyer',
    title: 'AirConditionerBuyer — Used AC, Furniture & Scrap Buyer (Saudi Arabia)',
    category: 'Other Projects',
    projectType: 'Client Project',
    industry: 'Local Services & Used Appliances (Saudi Arabia)',
    badge: 'Client Project',
    liveUrl: 'https://airconditionerbuyer.com',
    isConcept: false,
    conceptLabel: 'Client Website Delivery',
    summary:
      'A clear, Arabic RTL WordPress website built for a used air conditioner, furniture, and scrap buying business serving Jubail and surrounding areas in Saudi Arabia.',
    client: 'AirConditionerBuyer (Saudi Arabia)',
    role: 'Arabic RTL Web Design, WordPress & Elementor Development',
    challenge:
      'Local sellers in Saudi Arabia with used ACs, home furniture, or commercial scrap needed a fast, trustworthy Arabic website to confirm service coverage in Jubail and contact the buyer immediately.',
    solution:
      'Designed and built a clean Arabic RTL WordPress + Elementor site with structured service-area sections, scannable property tags, and a floating WhatsApp, Phone Call, and Instagram dock.',
    keyFeatures: [
      'Native Arabic RTL typography and clean editorial section hierarchy',
      'Clear Jubail service-area coverage across homes, villas, offices & warehouses',
      'Floating 1-tap WhatsApp, Direct Call & Instagram contact dock',
      'Mobile-friendly Elementor layout for local sellers',
      'On-page local SEO structure for used AC, furniture & scrap queries'
    ],
    deliverables: [
      'Custom Arabic RTL WordPress + Elementor layout',
      'Mobile-first responsive design & sticky contact dock',
      'On-page local SEO & asset optimization',
      'Production deployment on live domain'
    ],
    techStack: ['WordPress', 'Elementor', 'Arabic RTL', 'Local SEO'],
    image: '/project/airconditonerbuyer/1.png',
    screenshots: [
      '/project/airconditonerbuyer/1.png',
      '/project/airconditonerbuyer/2.png',
      '/project/airconditonerbuyer/3.png'
    ],
    disclosure:
      'Client website delivered for a local used appliance, furniture, and scrap buyer in Saudi Arabia.'
  },
  {
    id: 'apexflow-plumbing-demo',
    slug: 'apexflow-plumbing',
    title: 'ApexFlow Plumbing — Licensed Residential & Commercial Plumbing Demo',
    category: 'Plumbing',
    projectType: 'Concept / Demo Project',
    industry: 'Plumbing',
    badge: 'Live Demo',
    liveUrl: '/plumbing/',
    isConcept: true,
    conceptLabel: 'Concept Project — Independently Designed & Developed by DesignAngle',
    summary:
      'A multi-page plumbing demo website built for residential and commercial plumbing companies needing emergency dispatch visibility, dedicated service pages, service-area coverage, and quote request forms.',
    client: 'Demo Site — Plumbing Industry',
    role: 'UI/UX Design, Multi-Page Architecture & Frontend Development',
    challenge:
      'Homeowners dealing with leaks or water heater failures leave websites that hide contact routes, lack clear service area lists, or feel untrustworthy on mobile.',
    solution:
      'Built a complete 9-page plumbing demo featuring emergency dispatch indicators, service pages, project gallery, service-area breakdowns, and quote request flows.',
    keyFeatures: [
      '9 complete responsive pages (Home, Services, Areas, Projects, Gallery, Contact)',
      'Clear service-area coverage & licensing presentation',
      'Project showcase for bathroom, kitchen & commercial plumbing',
      'Dedicated quote & contact forms'
    ],
    deliverables: [
      'Multi-page responsive HTML, CSS & JavaScript build',
      'Service & project gallery templates',
      'Mobile-friendly navigation & quote intake',
      'Hosted live at /plumbing/'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    image: '/plumbing/assets/images/hero-plumber.jpg',
    screenshots: [
      '/plumbing/assets/images/hero-plumber.jpg',
      '/plumbing/assets/images/project-bathroom.jpg',
      '/plumbing/assets/images/project-kitchen.jpg',
      '/plumbing/assets/images/project-commercial.jpg',
      '/plumbing/assets/images/about-team.jpg'
    ],
    disclosure:
      'Concept Project — Independently Designed & Developed by DesignAngle. Built as a live industry demo for plumbing businesses; not a commissioned client engagement.'
  },
  {
    id: 'ironridge-construction-concept',
    slug: 'ironridge-construction-concept',
    title: 'IronRidge Builders — Commercial & Residential Contractor Showcase',
    category: 'Construction',
    projectType: 'Concept / Demo Project',
    industry: 'Construction',
    badge: 'Concept Project',
    liveUrl: null,
    isConcept: true,
    conceptLabel: 'Concept Project — Independently Designed & Developed by DesignAngle',
    summary:
      'A clean, authority-led contractor website concept designed to organize completed construction projects, trade capabilities, and structured project estimate inquiries.',
    client: 'Concept Demo — Construction Industry',
    role: 'UX Architecture, Brand Positioning & Portfolio Structure',
    challenge:
      'Construction firms often rely on outdated photo galleries with no project context, making it hard for commercial or residential clients to assess capability before requesting a bid.',
    solution:
      'Designed an editorial contractor layout featuring filterable project case cards (scope, timeline, location), clear capability breakdowns, and a multi-field project estimate inquiry flow.',
    keyFeatures: [
      'Filterable project portfolio showcasing scope & build type',
      'Dedicated service breakdowns for renovations & commercial builds',
      'Credibility-focused company overview & safety process section',
      'Structured project bid & estimate request form'
    ],
    deliverables: [
      'Contractor sitemap & portfolio architecture',
      'Responsive project gallery & detail template',
      'Project inquiry & bid intake form',
      'Technical SEO & performance layout'
    ],
    techStack: ['WordPress', 'Elementor', 'Custom CSS', 'Technical SEO'],
    image: null,
    screenshots: [],
    disclosure:
      'Concept Project — Independently Designed & Developed by DesignAngle. Created to demonstrate recommended structure for construction companies; not a commissioned client engagement.'
  },
  {
    id: 'ember-sage-restaurant-demo',
    slug: 'ember-and-sage',
    title: 'Ember & Sage — Modern Wood-Fired Kitchen & Bar Demo',
    category: 'Restaurant',
    projectType: 'Concept / Demo Project',
    industry: 'Restaurant',
    badge: 'Live Demo',
    liveUrl: '/restaurant/',
    isConcept: true,
    conceptLabel: 'Concept Project — Independently Designed & Developed by DesignAngle',
    summary:
      'A 12-page hospitality and restaurant demo website featuring interactive food menus, online ordering with cart functionality, table reservations, food detail views, and a photo gallery.',
    client: 'Demo Site — Restaurant Industry',
    role: 'UI/UX Design, Hospitality Architecture & Frontend Development',
    challenge:
      'Many restaurant websites force mobile diners to pinch-and-zoom heavy PDF menus and bury opening hours, online ordering, or table reservation buttons.',
    solution:
      'Built a complete 12-page restaurant experience (Ember & Sage) with filterable HTML menus, interactive ordering cart, table reservation flow, and responsive editorial styling.',
    keyFeatures: [
      '12 complete pages (Home, Menu, Order, Reservation, Food Details, Gallery, Blog)',
      'Interactive menu filtering & online order cart flow',
      'Dedicated table reservation & contact pages',
      'Mobile-first hospitality layout & typography'
    ],
    deliverables: [
      'Multi-page responsive HTML, CSS & JavaScript build',
      'Interactive menu, cart & reservation modules',
      'Mobile-friendly navigation & gallery',
      'Hosted live at /restaurant/'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80'
    ],
    disclosure:
      'Concept Project — Independently Designed & Developed by DesignAngle. Built as a live industry demo for restaurants; not a commissioned client engagement.'
  },
  {
    id: 'ember-sage-bd-restaurant-demo',
    slug: 'ember-and-sage-bd',
    title: 'Ember & Sage BD — Bengali Restaurant & Online Ordering Demo (Dhaka)',
    category: 'Restaurant',
    projectType: 'Concept / Demo Project',
    industry: 'Restaurant',
    badge: 'Live Demo (Bengali)',
    liveUrl: '/restaurant-bd/',
    isConcept: true,
    conceptLabel: 'Concept Project — Independently Designed & Developed by DesignAngle',
    summary:
      'A 12-page Bengali-language restaurant demo website tailored for dining brands in Dhaka (Banani), featuring interactive food menus, online order cart, table reservations, and mobile-first typography.',
    client: 'Demo Site — Restaurant Industry (Bangladesh)',
    role: 'Bengali UI/UX Design, Hospitality Architecture & Frontend Development',
    challenge:
      'Local restaurants in Bangladesh often rely solely on social media posts or third-party delivery apps without a dedicated Bengali website for direct reservations and brand storytelling.',
    solution:
      'Built a complete 12-page Bengali restaurant demo using Anek Bangla & Hind Siliguri typography, interactive menu filtering, online cart ordering, and a table reservation system.',
    keyFeatures: [
      '12 complete Bengali-language pages (Home, Menu, Order, Reservation, Gallery, Blog)',
      'Custom Bengali typography (Anek Bangla & Hind Siliguri)',
      'Interactive menu filtering & online order cart flow',
      'Dedicated table reservation & Banani location contact pages'
    ],
    deliverables: [
      'Multi-page responsive Bengali HTML, CSS & JavaScript build',
      'Interactive menu, cart & reservation modules',
      'Mobile-first hospitality UI & gallery',
      'Hosted live at /restaurant-bd/'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Bengali Typography'],
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    screenshots: [
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80'
    ],
    disclosure:
      'Concept Project — Independently Designed & Developed by DesignAngle. Built as a live Bengali-language industry demo for restaurants in Bangladesh; not a commissioned client engagement.'
  },
  {
    id: 'solstice-voyages-demo',
    slug: 'solstice-voyages',
    title: 'Solstice Voyages — Curated Travel & Tourism Agency Demo',
    category: 'Tourism',
    projectType: 'Concept / Demo Project',
    industry: 'Tourism',
    badge: 'Live Demo',
    liveUrl: '/travel-agency/',
    isConcept: true,
    conceptLabel: 'Concept Project — Independently Designed & Developed by DesignAngle',
    summary:
      'A multi-page travel agency & tour operator demo website featuring destination highlights, curated tour packages, service detail pages, visual galleries, and a dedicated booking inquiry flow.',
    client: 'Demo Site — Tourism Industry',
    role: 'UI/UX Design, Destination Storytelling & Frontend Development',
    challenge:
      'Travelers comparing tour operators struggle when itineraries are unclear, destinations lack visual appeal, or booking inquiry forms feel cluttered.',
    solution:
      'Built an 11-page travel & tourism demo featuring floating pill navigation, editorial serif typography, destination galleries, service details, and a streamlined booking page.',
    keyFeatures: [
      '11 complete responsive pages (Home, Services, Service Details, Booking, Gallery, Blog)',
      'Destination showcases (Swiss Alps, Kyoto, Coastal Sanctuary, Morocco)',
      'Dedicated tour booking & contact pages',
      'Editorial typography & mobile-first menu'
    ],
    deliverables: [
      'Multi-page responsive HTML, CSS & JavaScript build',
      'Tour package & itinerary templates',
      'Booking & inquiry flow',
      'Hosted live at /travel-agency/'
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    image: '/travel-agency/assets/images/hero-ocean-resort.jpg',
    screenshots: [
      '/travel-agency/assets/images/hero-ocean-resort.jpg',
      '/travel-agency/assets/images/swiss-alps.jpg',
      '/travel-agency/assets/images/kyoto-ryokan.jpg',
      '/travel-agency/assets/images/coastal-sanctuary.jpg',
      '/travel-agency/assets/images/morocco-desert.jpg',
      '/travel-agency/assets/images/eco-mountain-lodge.jpg'
    ],
    disclosure:
      'Concept Project — Independently Designed & Developed by DesignAngle. Built as a live industry demo for travel and tourism businesses; not a commissioned client engagement.'
  }
];
