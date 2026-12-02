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
    id: 'northstar-plumbing-concept',
    slug: 'northstar-plumbing-concept',
    title: 'NorthStar Plumbing Co. — Local Service & Emergency Dispatch Website',
    category: 'Plumbing',
    projectType: 'Concept / Demo Project',
    industry: 'Plumbing',
    badge: 'Concept Project',
    liveUrl: null,
    isConcept: true,
    conceptLabel: 'Concept Project — Independently Designed & Developed by DesignAngle',
    summary:
      'A conversion-focused service website concept designed for residential and commercial plumbing companies needing rapid click-to-call access, clear service-area coverage, and quote request flows.',
    client: 'Concept Demo — Plumbing Industry',
    role: 'Information Architecture, UI/UX Design & WordPress Blueprint',
    challenge:
      'Homeowners dealing with leaks or water heater failures leave websites that hide phone numbers, lack clear service area lists, or load slowly on mobile data.',
    solution:
      'Structured an urgent-action layout with prominent mobile click-to-call triggers, dedicated service pages (drain cleaning, water heaters, leak repair), local service-area clarity, and a fast quote request form.',
    keyFeatures: [
      'Above-the-fold click-to-call & emergency service indicator',
      'Dedicated service pages for repairs, installations & maintenance',
      'Clear city & neighborhood service area coverage section',
      'Low-friction quote request form with service type selector',
      'Schema.org LocalBusiness & Service structure'
    ],
    deliverables: [
      'Conversion wireframe & page hierarchy',
      'Responsive desktop & mobile UI system',
      'Service & quote intake structure',
      'On-page local SEO & schema blueprint'
    ],
    techStack: ['WordPress', 'Elementor', 'Schema.org', 'Responsive UI'],
    image: null,
    screenshots: [],
    disclosure:
      'Concept Project — Independently Designed & Developed by DesignAngle. Created to demonstrate recommended structure for plumbing businesses; not a commissioned client engagement.'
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
    id: 'bistro-hearth-restaurant-concept',
    slug: 'bistro-hearth-restaurant-concept',
    title: 'Hearth & Olive — Mobile-First Restaurant & Reservation Experience',
    category: 'Restaurant',
    projectType: 'Concept / Demo Project',
    industry: 'Restaurant',
    badge: 'Concept Project',
    liveUrl: null,
    isConcept: true,
    conceptLabel: 'Concept Project — Independently Designed & Developed by DesignAngle',
    summary:
      'An inviting, mobile-first restaurant website concept built around scannable HTML menus, clear opening hours, location directions, and direct table reservation links.',
    client: 'Concept Demo — Restaurant Industry',
    role: 'UI/UX Design, Mobile Menu Architecture & Hospitality UX',
    challenge:
      'Many restaurant websites force mobile visitors to pinch-and-zoom heavy PDF menus and bury opening hours or reservation buttons.',
    solution:
      'Created a fast, structured dining experience with tabbed HTML menus (Starters, Mains, Drinks), instant hours and map access, and prominent reservation and private-event inquiry routes.',
    keyFeatures: [
      'Fast, mobile-readable tabbed HTML menus (no clunky PDFs)',
      'Clear opening hours, address & one-tap map directions',
      'Prominent table reservation link integration',
      'Private dining & catering inquiry form'
    ],
    deliverables: [
      'Mobile-first hospitality UI design',
      'Structured HTML menu & dietary tag system',
      'Reservation & private event inquiry flow',
      'Local SEO & Restaurant Schema blueprint'
    ],
    techStack: ['WordPress', 'Elementor', 'Schema.org', 'Mobile UX'],
    image: null,
    screenshots: [],
    disclosure:
      'Concept Project — Independently Designed & Developed by DesignAngle. Created to demonstrate recommended structure for restaurants; not a commissioned client engagement.'
  },
  {
    id: 'horizon-trails-tourism-concept',
    slug: 'horizon-trails-tourism-concept',
    title: 'Horizon Trails — Tour Operator & Destination Package Platform',
    category: 'Tourism',
    projectType: 'Concept / Demo Project',
    industry: 'Tourism',
    badge: 'Concept Project',
    liveUrl: null,
    isConcept: true,
    conceptLabel: 'Concept Project — Independently Designed & Developed by DesignAngle',
    summary:
      'A destination-focused tour operator website concept featuring organized tour packages, day-by-day itinerary layouts, and low-friction group or custom trip booking inquiries.',
    client: 'Concept Demo — Tourism Industry',
    role: 'Product Architecture, Visual Design & Booking Inquiry UX',
    challenge:
      'Travelers comparing tour operators struggle when itineraries are unclear, pricing inclusions are hidden, or inquiry forms fail to capture group size and travel dates.',
    solution:
      'Built an editorial destination layout with clean tour package cards, expandable day-by-day itineraries, transparent inclusions/exclusions, and a tailored trip inquiry form.',
    keyFeatures: [
      'Scannable tour package cards with duration & group details',
      'Expandable day-by-day itinerary & inclusions breakdown',
      'Destination highlight sections with responsive visual framing',
      'Custom tour & booking inquiry form with date and group fields'
    ],
    deliverables: [
      'Tour catalog & itinerary page architecture',
      'Responsive destination & package UI',
      'Booking inquiry workflow',
      'SEO & structured tour metadata'
    ],
    techStack: ['WordPress', 'Elementor', 'Responsive UI', 'Technical SEO'],
    image: null,
    screenshots: [],
    disclosure:
      'Concept Project — Independently Designed & Developed by DesignAngle. Created to demonstrate recommended structure for tourism businesses; not a commissioned client engagement.'
  }
];
