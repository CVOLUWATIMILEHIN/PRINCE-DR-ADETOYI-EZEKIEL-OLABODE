export const EXECUTIVE_IDENTITY = {
  fullName: 'Prince Dr. Adetoyi Ezekiel Olabode',
  shortName: 'Prince Dr. Adetoyi E. Olabode',
  monogram: 'AEO',
  designationLine: 'FORMER COMMISSIONER  ·  ENTREPRENEUR  ·  AGRIBUSINESS LEADER',
  heroHeadline: 'Leadership That Builds Institutions. Enterprise That Creates Impact.',
  heroIntroduction:
    'Prince Dr. Adetoyi Ezekiel Olabode is a business leader, agribusiness entrepreneur and former Commissioner for Agriculture and Food Security in Ekiti State, with over 28 years of experience across enterprise development, public administration and agricultural transformation.',
  headlineTitles: 'Public Sector Leader · Agribusiness Executive · Entrepreneur · Governance & Investment',
  cvTitles: 'Group Chief Executive Officer | Executive Vice President | Agribusiness & Food Industry Leader',
  supportingStatement:
    'Advancing Agricultural Transformation, Enterprise Development and Sustainable Economic Growth.',
  location: 'Lagos, Nigeria',
  email: 'bodeadetoyi@gmail.com',
  website: 'valueingredientsltd.ng',
  websiteUrl: 'https://valueingredientsltd.ng',
  phone: '+234 803 322 5333',
  phoneHref: 'tel:+2348033225333',
  languages: ['English', 'Yoruba'],
  referencesNote: 'Available on request',
} as const;

export const SITE_CREDITS = {
  label: 'Powered by',
  brandName: (import.meta.env.VITE_POWERED_BY_NAME as string | undefined)?.trim() || 'CV by Vincent',
  portfolioUrl:
    (import.meta.env.VITE_POWERED_BY_URL as string | undefined)?.trim() ||
    'https://oluwatimilehinc.vercel.app/',
} as const;

export type SocialPlatform = 'linkedin' | 'facebook' | 'x' | 'instagram';

export interface SocialLinkItem {
  id: SocialPlatform;
  label: string;
  url: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/olabode-adetoyi-12927a150/',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/olabode.adetoyi',
  },
  {
    id: 'x',
    label: 'X',
    url: 'https://x.com/PrinceOlabode4',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/olabode.adetoyi/',
  },
];

export interface StatMetric {
  id: string;
  target: number;
  prefix?: string;
  suffix?: string;
  label: string;
  context: string;
}

export const LEADERSHIP_METRICS: StatMetric[] = [
  {
    id: 'years',
    target: 28,
    suffix: '+',
    label: 'Years of Leadership Experience',
    context: 'Agribusiness, enterprise founding & public administration',
  },
  {
    id: 'companies',
    target: 2,
    label: 'Companies Founded & Scaled',
    context: 'Hi-Nutrients Int. Ltd (ADM) & Value Ingredients Ltd',
  },
  {
    id: 'personnel',
    target: 980,
    label: 'Public-Sector Personnel Led',
    context: 'Across nine departments & four agencies in Ekiti State',
  },
  {
    id: 'investment',
    target: 300,
    prefix: 'US$',
    suffix: 'M+',
    label: 'Investor Commitments Attracted',
    context: 'Mobilised to Ekiti State agriculture (2020–2022)',
  },
  {
    id: 'investors',
    target: 20,
    suffix: '+',
    label: 'Investors Engaged',
    context: 'Including Caledonian Farms, Agbeyewa Farms & Ellah Lakes',
  },
  {
    id: 'students',
    target: 1500,
    suffix: '+',
    label: 'Tertiary Students Reached Annually',
    context: 'Through Ekiti North annual bursary support since 2014',
  },
];

export interface LeadershipArea {
  index: string;
  title: string;
  summary: string;
  to: string;
  linkLabel: string;
}

export const AREAS_OF_LEADERSHIP: LeadershipArea[] = [
  {
    index: '01',
    title: 'Public Administration',
    summary:
      'Directed 980 civil servants across nine departments and four MDAs as Honourable Commissioner for Agriculture and Food Security, Ekiti State.',
    to: '/public-service',
    linkLabel: 'Public Service Record',
  },
  {
    index: '02',
    title: 'Agricultural Transformation',
    summary:
      'Supervised 20,000 hectares of cleared farmland, clonal gardens for cocoa, oil palm and cashew, and distribution of 200,000+ improved cocoa seedlings.',
    to: '/public-service',
    linkLabel: 'Ekiti Initiatives',
  },
  {
    index: '03',
    title: 'Investment Promotion',
    summary:
      'Attracted over US$300 million in investor commitments across 20+ agribusiness partners and led a landmark foreign direct investment sale to Neovia (later ADM).',
    to: '/public-service',
    linkLabel: 'Investment Record',
  },
  {
    index: '04',
    title: 'Enterprise Development',
    summary:
      'Founded and scaled two market-leading Nigerian agribusiness enterprises — Hi-Nutrients International Ltd and Value Ingredients Ltd (RC 1114747).',
    to: '/enterprise',
    linkLabel: 'Enterprise Portfolio',
  },
  {
    index: '05',
    title: 'Corporate Governance',
    summary:
      'Served on investment, university, and statutory boards including Fountain Holdings Ltd, Fountain Agrar Board, and Venite University Governing Council.',
    to: '/governance',
    linkLabel: 'Board & Committees',
  },
  {
    index: '06',
    title: 'Youth Development',
    summary:
      'Funded annual tertiary bursaries reaching 1,500+ students since 2014, trained 300+ agricultural youths, and mentored entrepreneurs via TEEP and Lagos Business School.',
    to: '/community',
    linkLabel: 'Community Impact',
  },
];

export const CORE_COMPETENCIES: string[] = [
  'Enterprise leadership and P&L ownership',
  'Mergers and acquisitions',
  'Foreign direct investment and investor relations',
  'Board formation and governance',
  'Team building and workforce leadership',
  'Brand development and product certification',
  'Agro-processing and value-chain development (farm to fork)',
  'Public-private partnerships',
  'Public policy and government relations',
  'Mentorship and capacity building',
];

export const MANAGEMENT_STRENGTHS = [
  {
    title: 'Operational Excellence',
    description:
      'Applies best business practice to raise efficiency, reduce operating cost and increase productivity, delivering to tight timescales and within budget.',
  },
  {
    title: 'Business Growth',
    description:
      'Proven record of growing an enterprise from start-up to market leadership, directing and coordinating all aspects of operations in alignment with institutional policy.',
  },
  {
    title: 'Brand & Market Execution',
    description:
      'Successful product launches and end-to-end execution of marketing strategy, building NAFDAC-registered brands that became household names across Nigeria.',
  },
  {
    title: 'Stakeholder & Investor Relations',
    description:
      'Builds and maintains long-term relationships with investors, donors, development partners and government, unlocking strategic capital and partnership opportunities.',
  },
  {
    title: 'People Development',
    description:
      'Develops training packages and capacity-building programmes for management teams, registered animal scientists, beneficiaries and young professionals.',
  },
  {
    title: 'Executive Communication',
    description:
      'Develops policy frameworks and institutional collateral; experienced public speaker, author, and resource person at Lagos Business School.',
  },
];

export interface CareerMilestone {
  period: string;
  role: string;
  institution: string;
  summary: string;
}

export const CAREER_TIMELINE: CareerMilestone[] = [
  {
    period: 'Oct 2022 – Present',
    role: 'Founder, CEO / Managing Director',
    institution: 'Value Ingredients Ltd, Lagos & Ekiti (RC 1114747)',
    summary:
      'Leading a NAFDAC-certified food-processing company producing retail-ready staples under the Value brand for Nigerian supermarket and diaspora markets.',
  },
  {
    period: 'Aug 2020 – Oct 2022',
    role: 'Honourable Commissioner, Agriculture & Food Security',
    institution: 'Ekiti State Government',
    summary:
      'Managed 980 personnel across nine departments and four MDAs; attracted US$300M+ in investor commitments, led 20,000 ha land development, established the Special Agricultural Processing Zone, and authored Ekiti State’s new agricultural policy.',
  },
  {
    period: 'June 2018',
    role: 'Landmark Foreign Direct Investment Divestment',
    institution: 'Hi-Nutrients International Ltd to Neovia (France, later ADM)',
    summary:
      'Led the sale of a majority stake on 18 June 2018 — the first foreign direct investment of its kind brought into Nigeria’s livestock sector by an individual entrepreneur.',
  },
  {
    period: '2004 – 2020',
    role: 'Founder & Chief Executive Officer',
    institution: 'Hi-Nutrients International Ltd (now Hi-Nutrients by ADM USA)',
    summary:
      'Built Nigeria’s leading vitamin-mineral premix business serving poultry, livestock and aquaculture; created and patented the HI-MIX brand with 12+ NAFDAC-registered products and recruited 200+ employees.',
  },
  {
    period: '1994 – 2003',
    role: 'Academic & Executive Foundation',
    institution: 'University of Ilorin · University of Ibadan · Lagos Business School',
    summary:
      'Earned B.Agric. (Hons) in 1994 and M.Sc. Animal Science in 1998, followed by the Senior Management Programme at Lagos Business School (Pan-Atlantic University) in 2003.',
  },
];

export const EDUCATION_PROGRAMMES = [
  {
    institution: 'Harvard Business School',
    credential: 'Agribusiness Seminar',
    year: 'January 2019',
    category: 'Executive Education',
  },
  {
    institution: 'European-American University',
    credential: 'Honorary Doctorate in Business Management and Entrepreneurship',
    year: '2019',
    category: 'Honorary Recognition',
  },
  {
    institution: 'Federal University Oye-Ekiti (FUOYE)',
    credential: 'PhD Studies',
    year: 'Postgraduate Research',
    category: 'Doctoral Studies',
  },
  {
    institution: 'Lagos Business School (Pan-Atlantic University)',
    credential: 'Enterprise Development Centre — Entrepreneurship',
    year: '2015',
    category: 'Executive Education',
  },
  {
    institution: 'Lagos Business School (Pan-Atlantic University)',
    credential: 'Senior Management Programme (SMP)',
    year: '2003',
    category: 'Executive Education',
  },
  {
    institution: 'University of Stellenbosch Business School (South Africa)',
    credential: 'Executive Management Programme',
    year: 'Executive Programme',
    category: 'International Executive',
  },
  {
    institution: 'Texas A&M University (USA)',
    credential: 'Executive Programme',
    year: 'Executive Programme',
    category: 'International Executive',
  },
  {
    institution: 'University of Ibadan',
    credential: 'M.Sc. Animal Science',
    year: '1998',
    category: 'Postgraduate Degree',
  },
  {
    institution: 'University of Ilorin',
    credential: 'B.Agric. (Hons)',
    year: '1994',
    category: 'Undergraduate Degree',
  },
  {
    institution: 'Redeemed Christian Church of God Bible College, Lagos',
    credential: 'Alumni',
    year: 'Leadership & Ethics',
    category: 'Alumni Network',
  },
];

export const INTERNATIONAL_COUNTRIES: string[] = [
  'United States',
  'United Kingdom',
  'France',
  'Germany',
  'United Arab Emirates',
  'South Africa',
  'Malaysia',
  'Morocco',
  'Ethiopia',
  'Ghana',
  'Benin',
  'Brazil',
  'South Korea',
  'Qatar',
  'Australia',
  'Canada',
  'Kenya',
  'Netherlands',
  'Belgium',
];

export type PublicServiceCategory =
  | 'All'
  | 'Investment & Infrastructure'
  | 'Production & Farmers'
  | 'Policy & Partnerships'
  | 'Youth & Inclusion';

export interface PublicServicePillar {
  number: string;
  title: string;
  category: Exclude<PublicServiceCategory, 'All'>;
  metric: string;
  summary: string;
  details: string[];
}

export const PUBLIC_SERVICE_PILLARS: PublicServicePillar[] = [
  {
    number: '01',
    title: 'Agricultural Investment Promotion',
    category: 'Investment & Infrastructure',
    metric: 'US$300M+ · 20+ Investors',
    summary:
      'Attracted more than 20 agribusiness investors to Ekiti State with the Governor’s support, mobilising over US$300 million in investment commitments.',
    details: [
      'Supported large-scale cocoa and agribusiness investments by Caledonian Farms, Agbeyewa Farms, and Ellah Lakes.',
      'Applied private-sector public-private partnership discipline to investor onboarding and state agribusiness facilitation.',
    ],
  },
  {
    number: '02',
    title: 'Agricultural Land Development',
    category: 'Investment & Infrastructure',
    metric: '20,000 Hectares',
    summary:
      'Supervised the clearing of 20,000 hectares of agricultural land and its structured allocation to verified agribusiness investors.',
    details: [
      'Accelerated investor readiness by unlocking contiguous agricultural estates across Ekiti State.',
      'Reactivated dormant farm estates to restore commercial production capacity.',
    ],
  },
  {
    number: '03',
    title: 'Special Agricultural Processing Zone',
    category: 'Investment & Infrastructure',
    metric: 'Chairman & Lead Strategist',
    summary:
      'Established and led strategic development of the Ekiti State Special Agricultural Processing Zone (SAPZ) to drive local value addition.',
    details: [
      'Served as Chairman and Lead Strategist for the Special Agricultural Processing Zone.',
      'Positioned Ekiti State as an industrial agro-processing corridor for cocoa, food staples, and export crops.',
    ],
  },
  {
    number: '04',
    title: 'Ekiti Agro-Cargo Airport Strategy',
    category: 'Investment & Infrastructure',
    metric: 'Committee Chairman',
    summary:
      'Led commercial agricultural strategy for the Ekiti Agro-Cargo Airport to link state produce directly to national and export markets.',
    details: [
      'Chaired the Ekiti State Agro-Cargo Airport Committee.',
      'Served as Lead Strategist for the export-crop committee, overseeing top-crop enumeration and enlistment for export.',
    ],
  },
  {
    number: '05',
    title: 'Agricultural Production & Clonal Gardens',
    category: 'Production & Farmers',
    metric: 'Cocoa · Oil Palm · Cashew',
    summary:
      'Established modern clonal gardens for improved varieties of cocoa, oil palm, and cashew to strengthen long-term tree-crop yields.',
    details: [
      'Collaborated with the Cross River State Cocoa Board, Ikom, on institutional best practices for cocoa estate management.',
      'Laid multi-decade genetic and nursery foundations for smallholder and commercial tree-crop growers.',
    ],
  },
  {
    number: '06',
    title: 'Direct Farmer Support',
    category: 'Production & Farmers',
    metric: '200,000+ Seedlings',
    summary:
      'Distributed over 200,000 improved cocoa seedlings free to farmers alongside free agrochemicals to sustain productivity and farm incomes.',
    details: [
      'Targeted direct input intervention for cocoa farmers across Ekiti State.',
      'Supported Ekiti State’s recognition as best-performing state in agriculture and agribusiness in the South-West in 2021.',
    ],
  },
  {
    number: '07',
    title: 'Youth Agribusiness Development',
    category: 'Youth & Inclusion',
    metric: '300+ Youths Trained',
    summary:
      'Supported structured agribusiness training for over 300 young people in partnership with leading national and international institutions.',
    details: [
      'Delivered training alongside YEASA, IITA, IFAD, AFRICARISE, and Afe Babalola University (ABUAD).',
      'Chaired Youths in Commercial Agriculture Development (YCAD), Ekiti State.',
    ],
  },
  {
    number: '08',
    title: 'Agricultural Policy & Long-Term Planning',
    category: 'Policy & Partnerships',
    metric: '2022–2050 Plan',
    summary:
      'Authored Ekiti State’s new agricultural policy and contributed directly to the Ekiti State Development Plan 2022–2050.',
    details: [
      'Served on the Development Plan 2022–2050 Drafting Committee.',
      'Supported Ease of Doing Business reforms as a member of the Ease of Doing Business Steering Committee.',
    ],
  },
  {
    number: '09',
    title: 'International Development Partnerships',
    category: 'Policy & Partnerships',
    metric: 'USAID & LAPDO',
    summary:
      'Worked with USAID and LAPDO to design and align a five-year agricultural development policy for Ekiti State.',
    details: [
      'Built enduring institutional partnerships with multilateral agencies, donor bodies, and research institutes.',
      'Supported the State’s COVID-19 Resource Mobilisation Committee during pandemic recovery.',
    ],
  },
  {
    number: '10',
    title: 'Flagship Commodities & Inclusive Programmes',
    category: 'Youth & Inclusion',
    metric: 'Multi-Sector Initiatives',
    summary:
      'Relaunched Ekiti rice through the Rice Pyramid, co-managed Ikun Dairy Farms, commissioned Nigeria’s largest private snail farm, and advanced women in agriculture.',
    details: [
      'Relaunched local rice value chains through the Ekiti Rice Pyramid.',
      'Commissioned the largest private snail farm in Nigeria and co-managed Ikun Dairy Farms.',
      'Worked with women in agriculture to deepen gender inclusion across agribusiness programmes.',
    ],
  },
];

export const PUBLIC_SERVICE_TIMELINE = [
  {
    phase: 'August 2020',
    title: 'Appointment & Institutional Alignment',
    detail:
      'Appointed Honourable Commissioner for Agriculture and Food Security, Ekiti State Government; assumed executive leadership over 980 personnel across nine departments and four MDAs.',
  },
  {
    phase: '2020 – 2021',
    title: 'Investment Mobilisation & Land Development',
    detail:
      'Supervised clearing of 20,000 hectares for investor allocation, attracted 20+ investors representing US$300M+ in commitments, and supported cocoa projects with Caledonian Farms, Agbeyewa Farms, and Ellah Lakes.',
  },
  {
    phase: '2021',
    title: 'National Agribusiness Recognition & Value Chains',
    detail:
      'Ekiti State named best-performing state in agriculture and agribusiness in the South-West (2021); relaunched Ekiti Rice Pyramid, distributed 200,000+ improved cocoa seedlings, and expanded clonal gardens.',
  },
  {
    phase: '2021 – October 2022',
    title: 'Infrastructure Strategy & Policy Legacy',
    detail:
      'Led strategy for the Special Agricultural Processing Zone and Ekiti Agro-Cargo Airport, authored Ekiti State’s new agricultural policy, partnered with USAID & LAPDO on a five-year policy, and contributed to the Ekiti State Development Plan 2022–2050.',
  },
];

export interface ValueProduct {
  id: string;
  name: string;
  packSize: string;
  category: 'Core Retail Range' | 'Extended Product Line';
  description: string;
  badgeNote: string;
}

export const VALUE_INGREDIENTS_PRODUCTS: ValueProduct[] = [
  {
    id: 'poundo-yam',
    name: 'Value Poundo Yam',
    packSize: '1kg Pouch',
    category: 'Core Retail Range',
    description: 'Super-fine, smooth pounded-yam flour processed for consistent swallow meals.',
    badgeNote: 'NAFDAC Certified · Premium Quality Guaranteed',
  },
  {
    id: 'plantain-flour',
    name: 'Value Unripe Plantain Flour',
    packSize: '1kg Pouch',
    category: 'Core Retail Range',
    description: 'Wholesome unripe plantain flour hygienically processed from Nigerian farms.',
    badgeNote: 'NAFDAC Certified · Premium Quality Guaranteed',
  },
  {
    id: 'garri',
    name: 'Value Garri',
    packSize: '1kg Pouch',
    category: 'Core Retail Range',
    description: 'Super-fine, smooth garri packaged for modern supermarket and diaspora retail.',
    badgeNote: 'NAFDAC Certified · Premium Quality Guaranteed',
  },
  {
    id: 'fufu-flour',
    name: 'Value Fufu Flour',
    packSize: '1kg Pouch',
    category: 'Core Retail Range',
    description: 'Odourless fufu flour, super-fine and smooth, engineered for convenience and quality.',
    badgeNote: 'NAFDAC Certified · Premium Quality Guaranteed',
  },
  {
    id: 'ogi',
    name: 'Value Ogi',
    packSize: '500g Pouch',
    category: 'Core Retail Range',
    description: 'Wholesome yellow corn pap processed to consistent retail-ready standards.',
    badgeNote: 'NAFDAC Certified · Premium Quality Guaranteed',
  },
  {
    id: 'plantain-chips',
    name: 'Plantain Chips',
    packSize: 'Retail Packaged',
    category: 'Extended Product Line',
    description: 'Value-added Nigerian plantain snack line under Value Ingredients Ltd.',
    badgeNote: 'Value Ingredients Ltd · RC 1114747',
  },
  {
    id: 'yam-flour',
    name: 'Yam Flour',
    packSize: 'Retail Packaged',
    category: 'Extended Product Line',
    description: 'Hygienically processed yam flour expanding farm-to-fork domestic staple offerings.',
    badgeNote: 'Value Ingredients Ltd · RC 1114747',
  },
];

export type GovernanceCategory =
  | 'All'
  | 'Corporate & Investment Boards'
  | 'Academic & Statutory'
  | 'Government Chairmanships & Committees'
  | 'Industry Associations';

export interface GovernanceRole {
  role: string;
  organization: string;
  category: Exclude<GovernanceCategory, 'All'>;
  context: string;
}

export const GOVERNANCE_ROLES: GovernanceRole[] = [
  {
    role: 'Director',
    organization: 'Fountain Holdings Ltd',
    category: 'Corporate & Investment Boards',
    context: 'Investment arm of the Ekiti State Government.',
  },
  {
    role: 'Director',
    organization: 'Fountain Duck Nig. Ltd',
    category: 'Corporate & Investment Boards',
    context: 'Board director overseeing commercial agribusiness and investment governance.',
  },
  {
    role: 'Board Member',
    organization: 'Fountain Agrar Board',
    category: 'Corporate & Investment Boards',
    context: 'Fountain Holdings subsidiary / NNPC Biofuel agribusiness initiative.',
  },
  {
    role: 'Member, Governing Council',
    organization: 'Venite University, Iloro-Ekiti',
    category: 'Academic & Statutory',
    context: 'Institutional university governance and strategic academic oversight.',
  },
  {
    role: 'University Ambassador (Honorary)',
    organization: 'Bamidele Olumilua University of Education, Science and Technology (BOUESTI), Ikere-Ekiti',
    category: 'Academic & Statutory',
    context: 'Appointed April 2026 (Ref: BOUESTI/RO/141/VOL.IV/79) to promote university reputation, strategic partnerships, advisory support, and academic inspiration.',
  },
  {
    role: 'Chairman',
    organization: 'Special Agricultural Processing Zone (SAPZ), Ekiti State',
    category: 'Government Chairmanships & Committees',
    context: 'Chaired and served as Lead Strategist for agro-industrial zone development.',
  },
  {
    role: 'Chairman',
    organization: 'Ekiti State Agro-Cargo Airport Committee',
    category: 'Government Chairmanships & Committees',
    context: 'Led export-crop enumeration, enlistment, and commercial aviation agribusiness strategy.',
  },
  {
    role: 'Chairman',
    organization: 'Youths in Commercial Agriculture Development (YCAD), Ekiti State',
    category: 'Government Chairmanships & Committees',
    context: 'Oversaw state youth commercial agriculture participation and enterprise pathways.',
  },
  {
    role: 'Member',
    organization: 'Ekiti State Economic Development Council',
    category: 'Government Chairmanships & Committees',
    context: 'High-level economic policy, investment promotion, and state development strategy.',
  },
  {
    role: 'Member',
    organization: 'Ease of Doing Business Steering Committee',
    category: 'Government Chairmanships & Committees',
    context: 'Supported regulatory and administrative reforms to attract private capital.',
  },
  {
    role: 'Member',
    organization: 'Ekiti State Development Plan 2022–2050 Drafting Committee',
    category: 'Government Chairmanships & Committees',
    context: 'Authored agricultural policy inputs for Ekiti State’s 28-year development blueprint.',
  },
  {
    role: 'Member',
    organization: 'Ekiti State Transition Committee',
    category: 'Government Chairmanships & Committees',
    context: 'Governance continuity and executive transition advisory.',
  },
  {
    role: 'Member',
    organization: 'COVID-19 Resource Mobilisation Committee',
    category: 'Government Chairmanships & Committees',
    context: 'Supported emergency state resource mobilisation and allocation.',
  },
  {
    role: 'Member',
    organization: 'Ekiti State Boundary Commission',
    category: 'Academic & Statutory',
    context: 'Statutory state commission membership.',
  },
  {
    role: 'Member',
    organization: 'Ekiti NYSC Board',
    category: 'Academic & Statutory',
    context: 'State oversight board for National Youth Service Corps administration.',
  },
  {
    role: 'Inter-State Collaboration',
    organization: 'Cross River State Cocoa Board, Ikom',
    category: 'Academic & Statutory',
    context: 'Collaborated on institutional models for the management of cocoa estates.',
  },
  {
    role: 'National Vice President (South-West) & Chairman, South-West',
    organization: 'Poultry Association of Nigeria (PAN)',
    category: 'Industry Associations',
    context: '2017 to date; previously Chairman (2015–2017) and Vice Chairman, Lagos State Chapter.',
  },
  {
    role: '3rd Vice President & Fellow',
    organization: 'Fisheries Society of Nigeria',
    category: 'Industry Associations',
    context: 'Executive leadership and distinguished fellowship in Nigeria’s aquaculture sector.',
  },
];

export const PROFESSIONAL_MEMBERSHIPS = [
  'Registered Animal Scientist, Nigerian Institute of Animal Science (NIAS)',
  'Fellow, Institute of Agribusiness Management of Nigeria',
  'Fellow, Institute of Brand Management of Nigeria',
  'Fellow, Fisheries Society of Nigeria',
  'Member, Lagos Chamber of Commerce',
  'Member, Manufacturers Association of Nigeria (MAN)',
  'Member, National Association of Chambers of Commerce, Industry, Mines and Agriculture (NACCIMA)',
  'Member, All Farmers Association of Nigeria',
  'Member, Catfish Farmers Association of Nigeria (CAFAN)',
  'Member, Pig Farmers Association of Nigeria',
  'Member, Nigeria 50 (50 Fastest Growing Companies)',
];

export type AwardEra = 'All' | '2021–2026' | '2018–2019' | '2015–2017' | '2013–2014' | '2007–2012';

export interface AwardItem {
  year: string;
  era: Exclude<AwardEra, 'All'>;
  title: string;
  issuer: string;
  highlight?: boolean;
  note?: string;
}

export interface RecentUpdateStatement {
  kicker: string;
  title: string;
  subtitle: string;
  attribution: string;
  awardHighlight: string;
  paragraphs: string[];
  highlights: { label: string; detail: string }[];
}

export const RECENT_FACILITY_UPDATE: RecentUpdateStatement = {
  kicker: 'LATEST NEWS & VISITATION · ADO-EKITI',
  title: 'Former Ekiti Governor Dr. Kayode Fayemi Tours Value Ingredients Ltd',
  subtitle:
    'During an official visit to the Ado-Ekiti processing premises, Dr. Fayemi commended Value Ingredients Ltd’s integrated farm-to-market operations, youth employment impact, and Prince Dr. Adetoyi Ezekiel Olabode’s Ekiti Industrialist of the Year Award.',
  attribution: 'News & Official Visitations · Ado-Ekiti, Ekiti State',
  awardHighlight: 'Ekiti Industrialist of the Year Award',
  paragraphs: [
    'Former Governor of Ekiti State, Dr. Kayode Fayemi, toured Value Ingredients Ltd’s processing premises in Ado-Ekiti to inspect its integrated agricultural value chain — from company-owned farms across the state to packaged yam flour, gaari, fufu, and cassava flakes prepared for domestic and international markets.',
    'Highlighting Prince Dr. Adetoyi Ezekiel Olabode’s transition from public policy to enterprise execution, Dr. Fayemi recalled landmark projects delivered during his tenure as Commissioner for Agriculture and Food Security — including Ikun Dairy Farm (with Promasidor Ltd), Agbeyewa Farms, outgrower schemes, and foundational SAPZ work continued under the Oyebanji administration.',
  ],
  highlights: [
    {
      label: 'Facility Operations',
      detail: 'Farm-to-market processing in Ado-Ekiti backed by state-wide farms',
    },
    {
      label: 'Local & Export Staples',
      detail: 'Yam flour, gaari, fufu, cassava flakes & Value Ogi cartons',
    },
    {
      label: 'Recent Recognition',
      detail: 'Winner, Ekiti Industrialist of the Year Award',
    },
  ],
};

export const LANDMARK_AWARDS: AwardItem[] = [
  {
    year: '22 Dec 2026',
    era: '2021–2026',
    title: 'Ekiti Industrialist of the Year Award',
    issuer: 'Kayegbo Media — Kayegbo International Event Magazine (Ado-Ekiti)',
    highlight: true,
    note: 'Formally invested on 22 December 2026 in recognition of the ₦2.7B+ Value Ingredients Ltd investment, local job creation, and agricultural industrialisation in Ekiti State.',
  },
  {
    year: '1 Oct 2026',
    era: '2021–2026',
    title: 'Ekiti Builder Leadership Award',
    issuer:
      'The Editorial Board of Kayegbo Media — Publishers of Kayegbo International Events Magazine (Kayegbo Media at 30 · Ekiti @ 30, 1996–2026)',
    highlight: true,
    note: 'Conferred in recognition of patriotism, outstanding achievements, and immense contributions to the development of Ekiti State. Signed by Chief Solomon Morakinyo Ogunniyi (Publisher) and Life Patron Aare Afe Babalola, CON, SAN.',
  },
  {
    year: '16 Apr 2026',
    era: '2021–2026',
    title: 'University Ambassador (Honorary)',
    issuer: 'Bamidele Olumilua University of Education, Science and Technology (BOUESTI), Ikere-Ekiti',
    highlight: true,
    note: 'Honoured at the 2nd Convocation Ceremony (Ref: BOUESTI/RO/141/VOL.IV/79, signed by Registrar Mrs. F.A. Adeusi) for distinguished achievements, exemplary leadership, and national and global development contributions.',
  },
  {
    year: '2021',
    era: '2021–2026',
    title: 'Top 100 CEOs in Nigeria',
    issuer: 'National Agribusiness Stakeholders & Investors Summit / Nigeria Farmers & Agribusiness Awards, Abuja',
    highlight: true,
    note: 'Awarded in the same year Ekiti State was named best-performing state in agriculture and agribusiness in the South-West.',
  },
  {
    year: '2019',
    era: '2018–2019',
    title: 'Honorary Doctorate in Business Management and Entrepreneurship',
    issuer: 'European-American University',
    highlight: true,
    note: 'Conferred in recognition of enterprise leadership and agribusiness value creation.',
  },
  {
    year: 'Nov 2018',
    era: '2018–2019',
    title: 'Fellow, Institute of Agribusiness Management of Nigeria',
    issuer: 'Institute of Agribusiness Management of Nigeria',
    highlight: true,
  },
  {
    year: 'Mar 2013',
    era: '2013–2014',
    title: 'Nigeria 50: Top 50 Fastest Growing Companies in Nigeria',
    issuer: 'Tony Elumelu Foundation & All World Network (Harvard Business School network, led by Prof. Michael Porter)',
    highlight: true,
    note: 'Honouring the growth trajectory of Hi-Nutrients International Ltd.',
  },
];

export const CHRONOLOGICAL_AWARDS: AwardItem[] = [
  // 2021-2026
  {
    year: '22 Dec 2026',
    era: '2021–2026',
    title: 'Ekiti Industrialist of the Year Award',
    issuer: 'Kayegbo Media — Kayegbo International Event Magazine (Ado-Ekiti)',
  },
  {
    year: '1 Oct 2026',
    era: '2021–2026',
    title: 'Ekiti Builder Leadership Award',
    issuer:
      'The Editorial Board of Kayegbo Media — Kayegbo International Events Magazine (Kayegbo @ 30 · Ekiti @ 30, 1996–2026 · Life Patron: Aare Afe Babalola, CON, SAN)',
  },
  {
    year: '16 Apr 2026',
    era: '2021–2026',
    title: 'University Ambassador (Honorary)',
    issuer: 'Bamidele Olumilua University of Education, Science and Technology (BOUESTI), Ikere-Ekiti — 2nd Convocation Ceremony (Ref: BOUESTI/RO/141/VOL.IV/79)',
  },
  {
    year: '2021',
    era: '2021–2026',
    title: 'Listed Among Top 100 CEOs in Nigeria',
    issuer: 'National Agribusiness Stakeholders and Investors Summit & Nigeria Farmers and Agribusiness Awards, Abuja (Ekiti State also named best-performing state in agriculture and agribusiness in the South-West)',
  },
  {
    year: '2021',
    era: '2021–2026',
    title: 'A.M. Agoro Entrepreneurship Lecture Series Award of Excellence',
    issuer: 'For building the agricultural value chain in Nigeria',
  },
  {
    year: '2021',
    era: '2021–2026',
    title: 'Epitome of Agriculture Recognition',
    issuer: 'Okanlanwon Presenter and Multimedia Concept',
  },
  // 2018-2019
  {
    year: '2019',
    era: '2018–2019',
    title: 'Conferment of Honorary Doctorate in Business Management and Entrepreneurship',
    issuer: 'European-American University',
  },
  {
    year: '2019',
    era: '2018–2019',
    title: 'Immense Contribution to the Development of Agriculture in Nigeria',
    issuer: 'Nigerian Association of Agricultural Students (NAAS)',
  },
  {
    year: '2019',
    era: '2018–2019',
    title: 'Entrepreneurship per Excellence',
    issuer: 'Federation of Ekiti State Students’ Union (FESSU)',
  },
  {
    year: '2019',
    era: '2018–2019',
    title: 'Most Influential Entrepreneur',
    issuer: 'Ekiti Most Beautiful Student',
  },
  {
    year: 'Nov 2018',
    era: '2018–2019',
    title: 'Fellow, Institute of Agribusiness Management of Nigeria',
    issuer: 'Institute of Agribusiness Management of Nigeria',
  },
  {
    year: '2018',
    era: '2018–2019',
    title: 'Best Personality in Humanitarian Services',
    issuer: 'National Youth Council of Nigeria, Abuja',
  },
  {
    year: '2018',
    era: '2018–2019',
    title: 'Role Model to Youth and Young Farmers',
    issuer: 'National Association of Agricultural Students, Obafemi Awolowo University',
  },
  {
    year: 'Sep 2018',
    era: '2018–2019',
    title: 'Meritorious Award of Recognition',
    issuer: 'Poultry Association of Nigeria, Lagos State Chapter',
  },
  {
    year: '2018',
    era: '2018–2019',
    title: 'Entrepreneur Award of Excellence',
    issuer: 'Apostolic Church',
  },
  // 2015-2017
  {
    year: 'Aug 2017',
    era: '2015–2017',
    title: 'Award of Excellence',
    issuer: 'Ekiti Youth Conflation',
  },
  {
    year: 'Jul 2017',
    era: '2015–2017',
    title: 'Trail Blazer Award',
    issuer: 'Association of Deans of Agriculture in Nigeria',
  },
  {
    year: '2017',
    era: '2015–2017',
    title: 'Moba Personality Award',
    issuer: 'Moba Community Recognition',
  },
  {
    year: '2015 & Jul 2016',
    era: '2015–2017',
    title: 'Fellowship Award',
    issuer: 'Fisheries Society of Nigeria',
  },
  {
    year: '2016',
    era: '2015–2017',
    title: 'Grand Patron',
    issuer: 'Federation of Otun Moba Students’ Union',
  },
  {
    year: '2016',
    era: '2015–2017',
    title: 'Distinguished Award',
    issuer: 'St. Peter’s Anglican Church, Otun Ekiti',
  },
  {
    year: 'Mar 2015',
    era: '2015–2017',
    title: 'Fellowship',
    issuer: 'Institute of Brand Management of Nigeria',
  },
  {
    year: '2015',
    era: '2015–2017',
    title: 'Outstanding Personality Award',
    issuer: 'Animal Science Association of Nigeria, Oyo State',
  },
  {
    year: '2015',
    era: '2015–2017',
    title: 'Pillar in the House of God',
    issuer: 'St. Peter’s Anglican Church Choir, Ekiti Diocese',
  },
  // 2013-2014
  {
    year: 'Sep 2014',
    era: '2013–2014',
    title: 'Gold Support Award for Sponsorship of Animal Science Programmes',
    issuer: 'Nigerian Institute of Animal Science (NIAS) and Animal Science Association of Nigeria (ASAN)',
  },
  {
    year: 'Aug 2014',
    era: '2013–2014',
    title: 'Prominent Personality Award',
    issuer: 'University of Ilorin NAAS',
  },
  {
    year: 'Jun 2014',
    era: '2013–2014',
    title: 'Distinguished Merit Award',
    issuer: 'Association of Deans of Agriculture in Nigerian Universities',
  },
  {
    year: 'Apr 2014',
    era: '2013–2014',
    title: 'Merit Award',
    issuer: 'Poultry Association of Nigeria, Ekiti Chapter',
  },
  {
    year: '2014',
    era: '2013–2014',
    title: 'African Quality Achievement Award — Best Quality Livestock Brand Company of the Year',
    issuer: 'African Quality Achievement Awards',
  },
  {
    year: '2014',
    era: '2013–2014',
    title: 'High Professional Competence Award',
    issuer: 'Nigerian Society for Animal Production',
  },
  {
    year: '2014',
    era: '2013–2014',
    title: 'Supporter Award',
    issuer: 'Nigerian Veterinary Medical Association',
  },
  {
    year: 'Mar 2013',
    era: '2013–2014',
    title: 'Nigeria 50: Top 50 Fastest Growing Companies in Nigeria',
    issuer: 'Tony Elumelu Foundation and All World Network (Harvard Business School network, led by Prof. Michael Porter)',
  },
  {
    year: '2013',
    era: '2013–2014',
    title: 'Best Livestock Feed Vitamin Premixes Manufacturing Company of the Year',
    issuer: 'Institute for Government Research and Leadership Technology, Abuja',
  },
  {
    year: '2013',
    era: '2013–2014',
    title: 'Corporate Award of Excellence for Quality Products',
    issuer: 'Poultry Association of Nigeria, Ogun State',
  },
  {
    year: '2013',
    era: '2013–2014',
    title: 'Farming Advice Digest (FAD) 132 Farming Hero Award',
    issuer: 'Farming Advice Digest',
  },
  {
    year: '2013',
    era: '2013–2014',
    title: 'Productivity Merit Award',
    issuer: 'Fisheries Society of Nigeria',
  },
  {
    year: '2013',
    era: '2013–2014',
    title: 'Award of Excellence',
    issuer: 'Nigerian Association of Agricultural Students, University of Ilorin',
  },
  {
    year: '2013',
    era: '2013–2014',
    title: 'Appreciation Award',
    issuer: 'Fountain of Greatness School',
  },
  // 2007-2012
  {
    year: '2012',
    era: '2007–2012',
    title: 'Outstanding Recognition Award',
    issuer: 'Poultry Association of Nigeria',
  },
  {
    year: '2010',
    era: '2007–2012',
    title: 'Distinguished Service Award as 3rd Vice President',
    issuer: 'Fisheries Society of Nigeria',
  },
  {
    year: 'Aug 2010',
    era: '2007–2012',
    title: 'Merit Award',
    issuer: 'University of Ibadan Animal Science Students’ Association',
  },
  {
    year: 'Nov 2009',
    era: '2007–2012',
    title: 'Diamond Award for Professional Excellence',
    issuer: 'Professional Excellence Recognition',
  },
  {
    year: 'Jun 2009',
    era: '2007–2012',
    title: 'Premix Company of the Year',
    issuer: 'Western Agric Farmer',
  },
  {
    year: 'Nov 2007',
    era: '2007–2012',
    title: 'Corporate Award of Excellence',
    issuer: 'Fisheries Society of Nigeria',
  },
];

export interface PublicationItem {
  id: string;
  title: string;
  subtitle?: string;
  year: string;
  availability: string;
  recognition?: string;
  description: string;
  amazonUrlPlaceholder: string | null;
}

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: 'mergers-2026',
    title: 'Mergers & Acquisitions Made Easy',
    subtitle: 'A Personal Experience',
    year: '2026',
    availability: 'Available on Amazon',
    description:
      'A first-hand executive account of preparing, negotiating, and completing a landmark cross-border merger and acquisition transaction — informed by Prince Dr. Adetoyi’s 18 June 2018 majority-stake divestment of Hi-Nutrients International Ltd to Neovia (France, later ADM).',
    amazonUrlPlaceholder: 'http://share.google/HHG99kfwm2slBJSDx',
  },
  {
    id: 'entrepreneur-2019',
    title: 'The Entrepreneur',
    year: '2019',
    availability: 'Published Monograph',
    recognition: 'Voted No. 9 Best Book in Nigeria by Channels TV Viewers',
    description:
      'Practical principles on enterprise creation, operational discipline, brand building, and sustaining business growth in Nigeria’s real sector — distilled from over two decades of founder-CEO experience.',
    amazonUrlPlaceholder: null,
  },
];
