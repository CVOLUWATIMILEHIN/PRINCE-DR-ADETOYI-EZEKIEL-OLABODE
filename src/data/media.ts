/**
 * Central media registry for Prince Dr. Adetoyi Ezekiel Olabode's Executive Digital Identity.
 *
 * Every photograph hosted under /images/... (served from /public/images) is an authentic
 * supplied asset organized by editorial category. Captions remain strictly factual and
 * non-fabricated; editable context notes can be updated directly here without altering layouts.
 */

export const OFFICIAL_CV = {
  href: '/Adetoyi_Olabode_Executive_CV.pdf',
  filename: 'Adetoyi_Olabode_Executive_CV.pdf',
  label: 'Download Executive CV',
} as const;

export const HERO_PORTRAIT_SOURCES = {
  webpSrcSet: '/images/hero/adetoyi-hero-720.webp 720w, /images/hero/adetoyi-hero-1080.webp 1080w',
  jpegSrcSet: '/images/hero/adetoyi-hero-720.jpg 720w, /images/hero/adetoyi-hero-1080.jpg 1080w',
  fallbackSrc: '/images/hero/adetoyi-hero-1080.jpg',
  sizes: '(min-width: 1024px) 520px, (min-width: 640px) 448px, 92vw',
  width: 1080,
  height: 1440,
  alt: 'Official high-resolution portrait of Prince Dr. Adetoyi Ezekiel Olabode in sky-blue traditional Yoruba agbada',
  caption: 'Prince Dr. Adetoyi Ezekiel Olabode — Official Executive Portrait',
} as const;

export interface MediaAsset {
  url: string | null;
  alt: string;
  caption: string;
  credit?: string;
  category?: string;
  suggestedPath?: string;
}

export const EXECUTIVE_PORTRAITS = {
  formalSuit: {
    url: '/images/hero/adetoyi-hero-1080.jpg',
    alt: 'Official high-resolution portrait of Prince Dr. Adetoyi Ezekiel Olabode in sky-blue traditional Yoruba agbada',
    caption: 'Prince Dr. Adetoyi Ezekiel Olabode — Official Executive Portrait',
    credit: 'Executive Office Archive',
  } as MediaAsset,
  traditionalRoyal: {
    url: '/images/portraits/leadership-seated-portrait.jpg',
    alt: 'High-resolution seated portrait of Prince Dr. Adetoyi Ezekiel Olabode in deep royal purple traditional attire',
    caption: 'Prince Dr. Adetoyi Ezekiel Olabode — Executive Leadership Portrait',
    credit: 'Executive Office Archive',
  } as MediaAsset,
  commissionerOffice: {
    url: '/images/portraits/commissioner-office-portrait.jpg',
    alt: 'Official portrait of Prince Dr. Adetoyi Ezekiel Olabode in sky-blue traditional agbada during his Ekiti State Commissioner tenure',
    caption: 'Official Portrait — Office of the Honourable Commissioner, Ekiti State',
    credit: 'Ekiti State Ministry of Agriculture & Food Security (2020–2022)',
  } as MediaAsset,
  ekitiOffice: {
    url: '/images/portraits/ekiti-office-portrait.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode in white embroidered traditional attire in his official office',
    caption: 'Executive Office Portrait — Ekiti State Public Service',
    credit: 'Official Ministry Archive',
  } as MediaAsset,
  leadershipSeated: {
    url: '/images/portraits/leadership-seated-portrait.jpg',
    alt: 'Seated portrait of Prince Dr. Adetoyi Ezekiel Olabode in deep royal purple traditional attire',
    caption: 'Prince Dr. Adetoyi Ezekiel Olabode — Leadership Portrait',
    credit: 'Personal Archive',
  } as MediaAsset,
  royalBlueAgbada: {
    url: '/images/portraits/royal-blue-agbada.jpg',
    alt: 'Full-length formal portrait of Prince Dr. Adetoyi Ezekiel Olabode in royal blue Yoruba agbada',
    caption: 'Formal Public Engagement — Ceremonial Attire',
    credit: 'Executive Archive',
  } as MediaAsset,
  tinapaVisit: {
    url: '/images/portraits/tinapa-executive-visit.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode during an executive visit at Tinapa',
    caption: 'Executive Business & Regional Visit — Tinapa',
    credit: 'Business & Leadership Archive',
  } as MediaAsset,
};

export const PUBLIC_SERVICE_MEDIA: Record<string, MediaAsset> = {
  ekitiRiceLaunch: {
    url: '/images/public-service/ekiti-rice-official-launch.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode and state officials holding branded Ekiti Rice bags during an official state rice promotion event',
    caption: 'Official Presentation of Ekiti Rice with State Leaders & Agricultural Stakeholders',
    credit: 'Ekiti State Ministry of Agriculture & Food Security',
    category: 'Policy & Flagship Initiatives',
  },
  governorEngagement: {
    url: '/images/public-service/ekiti-governor-engagement.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode addressing stakeholders alongside senior Ekiti State government leadership',
    caption: 'Official State Leadership Engagement During Ekiti State Tenure',
    credit: 'Ekiti State Government Archive',
    category: 'State Administration',
  },
  governmentMeeting: {
    url: '/images/public-service/ekiti-government-meeting.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode in an official seated government consultation in Ado-Ekiti',
    caption: 'Executive Consultation & Policy Briefing — Ekiti State Government',
    credit: 'Ekiti State Ministry of Agriculture & Food Security',
    category: 'State Administration',
  },
  investorDelegation: {
    url: '/images/public-service/ekiti-investor-delegation.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode hosting a visiting delegation of agricultural and institutional partners',
    caption: 'Hosting Visiting Institutional & Agribusiness Partners',
    credit: 'Ekiti State Ministry of Agriculture & Food Security',
    category: 'Investment & Partnerships',
  },
  leadershipDelegation: {
    url: '/images/public-service/ekiti-leadership-delegation.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode welcoming an official visiting delegation outside the ministry building',
    caption: 'Official Delegation Reception & Stakeholder Engagement',
    credit: 'Ekiti State Ministry of Agriculture & Food Security',
    category: 'Investment & Partnerships',
  },
  ministryWalkthrough: {
    url: '/images/public-service/ekiti-ministry-walkthrough.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode walking alongside senior Ekiti State government leadership during an official engagement',
    caption: 'Cabinet Coordination & Official State Engagement',
    credit: 'Ekiti State Government Archive',
    category: 'State Administration',
  },
  officeBriefing: {
    url: '/images/public-service/ekiti-office-briefing.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode conferring with senior state leadership at the entrance to an official briefing',
    caption: 'Executive Briefing with State Leadership',
    credit: 'Ekiti State Government Archive',
    category: 'State Administration',
  },
  policyRadioInterview: {
    url: '/images/public-service/ekiti-policy-radio-interview.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode participating in a live radio broadcast interview on agricultural policy',
    caption: 'Public Policy Broadcast & Media Engagement on State Agriculture',
    credit: 'Public Communications Archive',
    category: 'Public Engagement',
  },
  ceremonialPlanting: {
    url: '/images/public-service/ekiti-ceremonial-planting.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode participating in a ceremonial crop planting exercise with officials',
    caption: 'Ceremonial Planting Exercise Supporting Ekiti Agricultural Expansion',
    credit: 'Ekiti State Ministry of Agriculture & Food Security',
    category: 'Policy & Flagship Initiatives',
  },
  ekitiRiceOffice: {
    url: '/images/public-service/ekiti-rice-commissioner-office.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode presenting a branded bag of Ekiti Rice inside the Commissioner’s office',
    caption: 'Ekiti Rice Value-Chain Promotion — Office of the Commissioner',
    credit: 'Ekiti State Ministry of Agriculture & Food Security',
    category: 'Policy & Flagship Initiatives',
  },
  ministryInspection: {
    url: '/images/public-service/ekiti-ministry-inspection.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode inspecting livestock silage and agricultural machinery with visiting officials',
    caption: 'Technical Inspection of Livestock Feed & Agricultural Machinery',
    credit: 'Field Inspection Archive',
    category: 'Policy & Flagship Initiatives',
  },
};

export type FieldworkCategory =
  | 'All'
  | 'Mechanisation & Crops'
  | 'Commercial Livestock'
  | 'Value Chain & Farmers';

export interface FieldworkAsset extends MediaAsset {
  id: string;
  fieldCategory: Exclude<FieldworkCategory, 'All'>;
}

export const AGRICULTURAL_FIELDWORK_GALLERY: FieldworkAsset[] = [
  {
    id: 'tractor-launch',
    url: '/images/agricultural-fieldwork/tractor-mechanisation-launch.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode mounting a Massey Ferguson agricultural tractor during a mechanisation event',
    caption: 'Agricultural Mechanisation Deployment & Tractor Inspection',
    credit: 'Ekiti State Agricultural Development Archive',
    fieldCategory: 'Mechanisation & Crops',
  },
  {
    id: 'commercial-tractor',
    url: '/images/agricultural-fieldwork/commercial-farmland-tractor.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode operating a Case IH tractor across freshly prepared commercial farmland',
    caption: 'Hands-On Commercial Land Preparation & Tractor Operations',
    credit: 'Field Operations Archive',
    fieldCategory: 'Mechanisation & Crops',
  },
  {
    id: 'dairy-barn',
    url: '/images/agricultural-fieldwork/dairy-barn-inspection.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode inspecting jersey dairy cattle inside a commercial livestock barn',
    caption: 'Commercial Dairy Cattle Facility Inspection',
    credit: 'Livestock Development Archive',
    fieldCategory: 'Commercial Livestock',
  },
  {
    id: 'dairy-cattle-tour',
    url: '/images/agricultural-fieldwork/dairy-cattle-tour.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode observing young dairy calves alongside farm managers and delegation members',
    caption: 'Close-Up Assessment of Commercial Dairy Breeding Stock',
    credit: 'Livestock Development Archive',
    fieldCategory: 'Commercial Livestock',
  },
  {
    id: 'dairy-delegation',
    url: '/images/agricultural-fieldwork/dairy-farm-delegation.jpg',
    alt: 'Official delegation standing with Prince Dr. Adetoyi Ezekiel Olabode in front of a commercial dairy facility',
    caption: 'Official Delegation Visit to Commercial Dairy Operations',
    credit: 'Livestock Development Archive',
    fieldCategory: 'Commercial Livestock',
  },
  {
    id: 'rice-paddy',
    url: '/images/agricultural-fieldwork/rice-paddy-field-visit.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode wearing rubber boots while inspecting mature rice stalks in a paddy field',
    caption: 'Direct Field Assessment of Rice Cultivation',
    credit: 'Agricultural Field Archive',
    fieldCategory: 'Mechanisation & Crops',
  },
  {
    id: 'tree-crop-nursery',
    url: '/images/agricultural-fieldwork/tree-crop-seedling-nursery.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode holding improved tree-crop seedlings alongside agricultural stakeholders',
    caption: 'Tree-Crop Seedling Programme & Farmer Engagement',
    credit: 'Ekiti State Agricultural Development Archive',
    fieldCategory: 'Value Chain & Farmers',
  },
  {
    id: 'cassava-inspection',
    url: '/images/agricultural-fieldwork/cassava-farm-inspection.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode inspecting thriving cassava crops across an expansive commercial farm',
    caption: 'Commercial Cassava Plantation Field Inspection',
    credit: 'Agricultural Field Archive',
    fieldCategory: 'Mechanisation & Crops',
  },
  {
    id: 'maize-engagement',
    url: '/images/agricultural-fieldwork/maize-field-engagement.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode consulting with local farmers inside a mature maize farm',
    caption: 'On-Farm Stakeholder Consultation in Maize Production',
    credit: 'Farmer Outreach Archive',
    fieldCategory: 'Value Chain & Farmers',
  },
  {
    id: 'cassava-growers',
    url: '/images/agricultural-fieldwork/cassava-growers-association.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode beside the Nigeria Cassava Growers Association Office of the National President vehicle',
    caption: 'Collaboration with the Nigeria Cassava Growers Association',
    credit: 'Agribusiness Stakeholder Archive',
    fieldCategory: 'Value Chain & Farmers',
  },
  {
    id: 'ekiti-rice-production',
    url: '/images/agricultural-fieldwork/ekiti-rice-production.jpg',
    alt: 'Presentation of packaged Ekiti Rice alongside local agricultural producers',
    caption: 'Ekiti Rice Value Chain — Local Processing & Packaging',
    credit: 'Ekiti State Rice Initiative',
    fieldCategory: 'Value Chain & Farmers',
  },
  {
    id: 'crop-seedling',
    url: '/images/agricultural-fieldwork/crop-seedling-inspection.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode inspecting newly planted rice seedlings in the field',
    caption: 'Agronomic Inspection of Early-Stage Crop Growth',
    credit: 'Agricultural Field Archive',
    fieldCategory: 'Mechanisation & Crops',
  },
  {
    id: 'harvest-inspection',
    url: '/images/agricultural-fieldwork/harvest-field-inspection.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode inspecting processed forage with livestock stakeholders beside machinery',
    caption: 'Inspecting Processed Livestock Forage & Feed Quality',
    credit: 'Livestock Development Archive',
    fieldCategory: 'Commercial Livestock',
  },
  {
    id: 'produce-exhibition',
    url: '/images/agricultural-fieldwork/agricultural-produce-exhibition.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode holding a large harvested yam tuber at an outdoor agricultural exhibition',
    caption: 'Showcasing Local Harvest Yield at Agricultural Exhibition',
    credit: 'Farmer Engagement Archive',
    fieldCategory: 'Value Chain & Farmers',
  },
];

export const CREDENTIAL_AND_PRESS_MEDIA = {
  harvardCertificate: {
    url: '/images/awards-recognition/certificate-hbs-2019.jpg',
    alt: 'Official Harvard Business School certificate confirming Olabode E. Adetoyi completed the Agribusiness Seminar, January 13–16, 2019',
    caption: 'Harvard Business School — Agribusiness Seminar Certificate (January 13–16, 2019)',
    credit: 'Boston, Massachusetts · Signed by David E. Bell, Faculty Chair',
  } as MediaAsset,
  ekitiBuilderFeature: {
    url: '/images/awards-recognition/ekiti-builder-magazine-feature.jpg',
    alt: 'Kayegbo International Magazine editorial feature announcing Prince Dr. Adetoyi Ezekiel Olabode receiving the Ekiti Builder Leadership Award for Ekiti @ 30',
    caption: 'Ekiti Builder Leadership Award — Ekiti @ 30 (1996–2026)',
    credit: 'Editorial Board of Kayegbo International Magazine',
  } as MediaAsset,
  ekitiBuilderProfile: {
    url: '/images/awards-recognition/ekiti-builder-profile-feature.jpg',
    alt: 'Published executive brief profile featuring Prince Dr. Adetoyi Ezekiel Olabode and the Ekiti Builder Leadership Award trophy',
    caption: 'Published Executive Profile & Ekiti @ 30 Leadership Award Recognition',
    credit: 'Kayegbo International Publication',
  } as MediaAsset,
  agronigeriaHighflyers: {
    url: '/images/awards-recognition/agronigeria-highflyers-2021.jpg',
    alt: 'AgroNigeria Magazine Special Edition December 2021 cover titled Agro Highflyers: Profiling the 2021 Game Changers featuring Prince Dr. Adetoyi Ezekiel Olabode',
    caption: 'AgroNigeria Magazine Special Edition — Agro Highflyers: Profiling the 2021 Game Changers',
    credit: 'AgroNigeria · December 2021',
  } as MediaAsset,
  amAgoroPlaque: {
    url: '/images/awards-recognition/am-agoro-award-plaque-2021.jpg',
    alt: 'Crystal Award of Excellence plaque from the A.M. Agoro Entrepreneurship Lecture Series presented to Prince Dr. Adetoyi Ezekiel Olabode',
    caption: 'A.M. Agoro Entrepreneurship Lecture Series — Award of Excellence',
    credit: 'In recognition of efforts towards building the Agriculture Value Chain in Nigeria (2021)',
  } as MediaAsset,
  amAgoroInvitation: {
    url: '/images/awards-recognition/am-agoro-speaker-invitation-2021.jpg',
    alt: 'Official invitation letter inviting Prince Adetoyi Ezekiel Olabode as Keynote Speaker and Awardee at the 3rd A.M. Agoro Entrepreneurship Lecture Series with EDC Pan-Atlantic University',
    caption: 'Keynote Speaker & Awardee Invitation — 3rd A.M. Agoro Lecture Series (with EDC, Pan-Atlantic University)',
    credit: 'Theme: Agrotech — A Fusion of Agriculture and Technology · August 14, 2021, Lagos',
  } as MediaAsset,
  roleModelAwards: {
    url: '/images/awards-recognition/industry-award-presentation.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode photographed on the red carpet at the 23rd Anniversary Role Model Awards',
    caption: '23rd Anniversary Role Model Awards — Formal Recognition Ceremony',
    credit: 'Awards & Honours Archive',
  } as MediaAsset,
  executiveProfileSheet: {
    url: '/images/awards-recognition/executive-profile-sheet.jpg',
    alt: 'Executive summary profile sheet of Prince Dr. Adetoyi Ezekiel Olabode highlighting ventures, leadership, education and writing',
    caption: 'Official Executive Overview — Ventures, Public Service & Authorship',
    credit: 'Executive Office Dossier',
  } as MediaAsset,
};

export const ENTERPRISE_LEADERSHIP_MEDIA = {
  founderPortrait: {
    url: '/images/business-enterprise/founder-executive-portrait.jpg',
    alt: 'Portrait of Prince Dr. Adetoyi Ezekiel Olabode in Hi-Nutrients International branded attire',
    caption: 'Founder & CEO — Hi-Nutrients International Ltd Era',
    credit: 'Corporate Archive',
  } as MediaAsset,
  internationalEngagement: {
    url: '/images/events-conferences/international-leadership-engagement.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode in Hi-Nutrients corporate blazer attire during an international agribusiness engagement',
    caption: 'International Agribusiness Representation & Cross-Border Engagement',
    credit: 'Global Business Exposure Archive',
  } as MediaAsset,
  retailBenchmarking: {
    url: '/images/business-enterprise/retail-market-benchmarking.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode inspecting international fresh produce retail displays',
    caption: 'International Retail & Fresh Produce Value-Chain Benchmarking',
    credit: 'Global Agribusiness Exposure Archive',
  } as MediaAsset,
  culturalLeadershipVisit: {
    url: '/images/business-enterprise/corporate-leadership-visit.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode in traditional Isiagu attire during a regional business and cultural visit',
    caption: 'Pan-Nigerian Business & Cultural Leadership Engagement',
    credit: 'Executive Archive',
  } as MediaAsset,
};

export const EVENTS_CONFERENCES_MEDIA = {
  livestockTownhallPortrait: {
    url: '/images/events-conferences/livestock-townhall-portrait.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode attending the Livestock Farmers Town Hall Meeting',
    caption: 'Industry Leadership — Livestock Farmers Town Hall Meeting',
    credit: 'Agribusiness & Livestock Sector Archive',
  } as MediaAsset,
  livestockTownhallStage: {
    url: '/images/events-conferences/livestock-townhall-stage.jpg',
    alt: 'Main stage banner welcoming participants to the Livestock Farmers Town Hall Meeting',
    caption: 'Livestock Farmers Town Hall Meeting — Panel Stage',
    credit: 'Agribusiness & Livestock Sector Archive',
  } as MediaAsset,
  civicGathering: {
    url: '/images/events-conferences/civic-celebration-gathering.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode with family and civic dignitaries at a formal celebration',
    caption: 'Civic & Community Leadership Gathering',
    credit: 'Personal & Community Archive',
  } as MediaAsset,
};

export const COMMUNITY_IMPACT_MEDIA = {
  womenFarmersOutreach: {
    url: '/images/community-impact/women-farmers-field-outreach.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode crouching in a cassava farm with women farmers and agricultural stakeholders',
    caption: 'Field Engagement with Women Farmers & Rural Agricultural Stakeholders',
    credit: 'Community & Inclusion Archive',
  } as MediaAsset,
  stakeholderDialogue: {
    url: '/images/community-impact/community-stakeholder-dialogue.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode in candid discussion with community leaders and youth representatives',
    caption: 'Grassroots Consultation with Community Leaders & Stakeholders',
    credit: 'Community Engagement Archive',
  } as MediaAsset,
  communityFellowship: {
    url: '/images/community-impact/community-fellowship-event.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode at a community fellowship celebration with family and elders',
    caption: 'Community Fellowship & Civic Celebration',
    credit: 'Community Archive',
  } as MediaAsset,
};

export const PUBLICATION_MEDIA: Record<string, MediaAsset> = {
  'mergers-2026': {
    url: '/images/publications/mergers-acquisitions-amazon.jpg',
    alt: 'Official Amazon release artwork for Mergers and Acquisitions Made Easy: A Personal Experience by Olabode Adetoyi',
    caption: 'Mergers and Acquisitions Made Easy: A Personal Experience — Available on Amazon',
    credit: 'Authored by Olabode Adetoyi (2026)',
  },
  'entrepreneur-2019': {
    url: null,
    alt: 'Book cover placeholder for The Entrepreneur (2019) by Olabode Adetoyi',
    caption: 'The Entrepreneur (2019) — Voted No. 9 Best Book in Nigeria by Channels TV Viewers',
    suggestedPath: '/public/images/publications/the-entrepreneur-2019.jpg',
  },
};

export const VALUE_BRAND_SHOWCASE = {
  fullRangeLineup: {
    url: '/images/products/value-range-lineup.jpg',
    alt: 'Complete Value Ingredients Limited product range lineup showing Value Poundo Yam, Value Plantain Flour, Value Garri, Value Fufu Flour and Value Ogi',
    caption: 'Value Brand Retail Product Range — Value Ingredients Limited (RC 1114747)',
    credit: 'NAFDAC-Certified Packaged Staples',
  } as MediaAsset,
};

export const PRODUCT_MEDIA: Record<string, MediaAsset> = {
  'poundo-yam': {
    url: '/images/products/value-poundo-yam.jpg',
    alt: 'Value Poundo Yam 1kg stand-up pouch by Value Ingredients Limited',
    caption: 'Value Poundo Yam — 1kg Retail Pouch',
    credit: 'Value Ingredients Limited (RC 1114747)',
  },
  'plantain-flour': {
    url: '/images/products/value-plantain-flour.jpg',
    alt: 'Value Plantain Flour 1kg wholesome unripe plantain flour pouch by Value Ingredients Limited',
    caption: 'Value Unripe Plantain Flour — 1kg Retail Pouch',
    credit: 'Value Ingredients Limited (RC 1114747)',
  },
  garri: {
    url: '/images/products/value-garri.jpg',
    alt: 'Value Garri 1kg super fine and smooth pouch by Value Ingredients Limited',
    caption: 'Value Garri — 1kg Retail Pouch',
    credit: 'Value Ingredients Limited (RC 1114747)',
  },
  'fufu-flour': {
    url: '/images/products/value-fufu-flour.jpg',
    alt: 'Value Fufu Flour 1kg odourless fufu flour pouch by Value Ingredients Limited',
    caption: 'Value Fufu Flour — 1kg Retail Pouch',
    credit: 'Value Ingredients Limited (RC 1114747)',
  },
  ogi: {
    url: '/images/products/value-ogi.jpg',
    alt: 'Value Ogi 500g wholesome yellow corn pap pouch by Value Ingredients Limited',
    caption: 'Value Ogi — 500g Retail Pouch',
    credit: 'Value Ingredients Limited (RC 1114747)',
  },
  'plantain-chips': {
    url: null,
    alt: 'Plantain Chips product line by Value Ingredients Limited',
    caption: 'Plantain Chips — Extended Product Line',
    suggestedPath: '/public/images/products/value-plantain-chips.jpg',
  },
  'yam-flour': {
    url: null,
    alt: 'Yam Flour product line by Value Ingredients Limited',
    caption: 'Yam Flour — Extended Product Line',
    suggestedPath: '/public/images/products/value-yam-flour.jpg',
  },
};

export const VALUE_FACILITY_VISIT_GALLERY: MediaAsset[] = [
  {
    url: '/assets/aistudio/936711361_1800007951492000_6748301822425705067_n_ff59d767.jpg',
    alt: 'Group photograph outside the Value Ingredients Ltd premises in Ado-Ekiti with Dr. Kayode Fayemi, Former Governor of Ekiti State, Prince Dr. Adetoyi Ezekiel Olabode, and team members wearing branded Value product shirts',
    caption: 'Dr. Kayode Fayemi, Former Governor of Ekiti State, with Prince Dr. Adetoyi Ezekiel Olabode & Team — Value Ingredients Ltd, Ado-Ekiti',
    credit: 'Value Ingredients Ltd · Ado-Ekiti Facility Visit',
    category: 'Official Visit',
  },
  {
    url: '/assets/aistudio/935519323_1800007938158668_5437914412760106078_n_6c0f6859.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode leading a guided walkthrough of the main processing hall at Value Ingredients Ltd in Ado-Ekiti',
    caption: 'Guided Walkthrough of the Main Processing Hall',
    credit: 'Value Ingredients Ltd · Ado-Ekiti Facility Visit',
    category: 'Processing Operations',
  },
  {
    url: '/assets/aistudio/938307606_1800008008158661_2221805918502842722_n_45fdcff8.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode explaining the stainless-steel cyclone dryer and milling machinery at Value Ingredients Ltd',
    caption: 'Inspection of Industrial Drying & Milling Line',
    credit: 'Value Ingredients Ltd · Ado-Ekiti Facility Visit',
    category: 'Processing Operations',
  },
  {
    url: '/assets/aistudio/981905891_1800008001491995_5797629742113563524_n_feea4ed5.jpg',
    alt: 'Inspection of hydraulic dewatering press equipment at Value Ingredients Ltd in Ado-Ekiti',
    caption: 'Hydraulic Press & Dewatering Equipment Review',
    credit: 'Value Ingredients Ltd · Ado-Ekiti Facility Visit',
    category: 'Processing Operations',
  },
  {
    url: '/assets/aistudio/938689697_1800007968158665_3569983729322410254_n_e20c874b.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode presenting stainless-steel processing tanks inside Value Ingredients Ltd',
    caption: 'Stainless-Steel Processing & Fermentation Tanks',
    credit: 'Value Ingredients Ltd · Ado-Ekiti Facility Visit',
    category: 'Processing Operations',
  },
  {
    url: '/assets/aistudio/938410685_1800008024825326_7769855807113500046_n_31910d81.jpg',
    alt: 'Quality-control laboratory demonstration of moisture and analytical testing instruments at Value Ingredients Ltd',
    caption: 'Quality-Control & Analytical Testing Laboratory Briefing',
    credit: 'Value Ingredients Ltd · Ado-Ekiti Facility Visit',
    category: 'Quality Assurance',
  },
  {
    url: '/assets/aistudio/935986933_1800008064825322_6768718180104515125_n_bcccfbb5.jpg',
    alt: 'Presenting branded Value Ogi 20x500g retail shipping cartons inside the packaging warehouse at Value Ingredients Ltd',
    caption: 'Export & Retail Packaging Store — Branded Value Ogi (20 × 500g) Cartons',
    credit: 'Value Ingredients Ltd · Ado-Ekiti Facility Visit',
    category: 'Packaging & Export',
  },
  {
    url: '/assets/aistudio/936119466_1800007984825330_9045451406139130275_n_7c300fbc.jpg',
    alt: 'Prince Dr. Adetoyi Ezekiel Olabode addressing Dr. Kayode Fayemi, Former Governor of Ekiti State, alongside young employees at Value Ingredients Ltd in Ado-Ekiti',
    caption: 'Briefing Dr. Kayode Fayemi on Youth Employment & Local Value-Chain Operations',
    credit: 'Value Ingredients Ltd · Ado-Ekiti Facility Visit',
    category: 'Youth & Team',
  },
];

export const HOMEPAGE_EDITORIAL_STRIP: MediaAsset[] = [
  EXECUTIVE_PORTRAITS.ekitiOffice,
  AGRICULTURAL_FIELDWORK_GALLERY[2], // Commercial Dairy Barn Inspection
  AGRICULTURAL_FIELDWORK_GALLERY[1], // Commercial Farmland Tractor
  COMMUNITY_IMPACT_MEDIA.womenFarmersOutreach,
];
