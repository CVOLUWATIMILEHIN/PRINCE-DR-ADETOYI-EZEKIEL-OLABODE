import {
  EKITI_BUILDER_INVESTITURE_GALLERY,
  EWI_ADO_EKITI_VISIT_GALLERY,
  FAYEMI_PRODUCT_PRESENTATION_GALLERY,
  GOVERNOR_BAO_FACTORY_VISIT_GALLERY,
  INDUSTRIALIST_INVESTITURE_GALLERY,
  VALUE_FACILITY_VISIT_GALLERY,
  type MediaAsset,
} from './media';

export type NewsCategory = 'All' | 'Official Visits' | 'Awards & Honours';

export interface AttributedAddress {
  kicker: string;
  heading: string;
  speaker: string;
  role: string;
  note?: string;
  paragraphs: string[];
  closing?: string;
}

export interface NewsArticle {
  id: string;
  category: Exclude<NewsCategory, 'All'>;
  dateLabel: string;
  location: string;
  byline?: string;
  title: string;
  summary: string;
  readTime: string;
  featured?: boolean;
  leadImage?: MediaAsset;
  gallery?: MediaAsset[];
  galleryTitle?: string;
  paragraphs: string[];
  attributedAddress?: AttributedAddress;
  highlights: { label: string; detail: string }[];
  relatedLinks?: { label: string; to: string }[];
  externalLinks?: { label: string; href: string }[];
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  'All',
  'Official Visits',
  'Awards & Honours',
];

/**
 * News, Official Visitations & Updates Registry.
 * Add new updates to the top of this array to publish them automatically on /news.
 */
export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'ekiti-industrialist-of-the-year-award',
    category: 'Awards & Honours',
    dateLabel: '22 December 2026',
    location: 'Ado-Ekiti, Ekiti State',
    title:
      'Adetoyi Bags Industrialist of the Year 2026, Dedicates Award to God, BAO, JKF & Sons and Daughters of Ekiti',
    summary:
      'At a celebratory investiture in Ado-Ekiti organised by Kayegbo Media, Prince Dr. Adetoyi Ezekiel Olabode was formally honoured as Industrialist of the Year 2026 — dedicating the award to God, Governor Biodun Oyebanji (BAO), former Governor Dr. John Kayode Fayemi (JKF), and Ekiti indigenes worldwide, while pledging to expand Royal Value Foods to 10 products in the New Year.',
    readTime: '4 min read',
    featured: true,
    leadImage: INDUSTRIALIST_INVESTITURE_GALLERY[0],
    gallery: INDUSTRIALIST_INVESTITURE_GALLERY,
    galleryTitle: 'Investiture Ceremony, Trophy Presentation & Celebration',
    paragraphs: [
      'It was a day of joy, pride and celebration in Ado-Ekiti on 22 December 2026 as Prince Dr. Adetoyi Ezekiel Olabode, Chief Executive Officer of Value Ingredients Limited, was formally invested as the Kayegbo Media Industrialist of the Year 2026. Organised by the Editorial Board of Kayegbo Media, Publisher of Kayegbo International Event Magazine, the investiture attracted distinguished guests, friends, customers, and well-wishers celebrating an investment reshaping Ekiti State’s industrial story.',
      'In his acceptance speech, Prince Adetoyi dedicated the honour to God Almighty for granting him the grace to contribute to Ekiti State’s development and create employment for Ekiti people. He thanked Governor Biodun Oyebanji (BAO) and former Governor Dr. John Kayode Fayemi (JKF) for encouraging him to invest heavily at home just as he has in other states across Nigeria.',
      'Expressing gratitude to customers nationwide and abroad for patronising products processed from natural Ekiti-grown raw materials on his farms, Prince Adetoyi urged Ekiti indigenes in Nigeria and the diaspora to keep embracing the brand. He thanked Kayegbo Media for the encouragement, promised never to compromise on quality, and pledged to expand the line to 10 different products in the New Year.',
      'Reacting at the ceremony, Hon. Dapo Kolawole of Venite University commended Kayegbo Media’s publisher for recognising Prince Adetoyi’s investment in taking branded Ekiti agricultural products to the world, urging him to uphold the standard as the brand becomes the talk of the town. Mrs. Fosudo echoed his remarks — praising Kayegbo Media, applauding the over 50 management and staff members present for producing one of the finest food lines in the country, and calling on Ekiti residents to patronise locally made products to strengthen the state’s economy.',
      'The investiture closely follows Prince Adetoyi’s landmark courtesy visit to His Royal Majesty, Oba (Dr.) Rufus Adeyemo Adejugbe Aladesanmi III, the Ewi of Ado-Ekiti, where he presented the first five Royal Value Foods staples — Plantain Flour, Poundo Yam, Fufu Flour, Garri, and Ogi — to the delighted monarch, who recalled the closure of Odua Textile and hailed the revival of industrial manufacturing in Ado-Ekiti. Royal Value Foods is proudly Made in Ekiti, for the World.',
    ],
    attributedAddress: {
      kicker: 'KEYNOTE CITATION · KAYEGBO MEDIA',
      heading: '“We Did Not Choose Prince Adetoyi by Accident”',
      speaker: 'Chief Morakinyo Ogunniyi (Kayegbo)',
      role: 'Publisher, Kayegbo Media / Kayegbo International Event Magazine',
      note: 'Remarks delivered at the Industrialist of the Year 2026 investiture in Ado-Ekiti, 22 December 2026',
      paragraphs: [
        'We did not choose Prince Adetoyi by accident. We chose him because of his courage, his vision, and his unprecedented commitment to industrial development, agricultural processing, and job creation in Ekiti State.',
        'At a time when many are afraid to invest at home, Prince Adetoyi believed in Ekiti. He committed over ₦2.7 billion to this investment, and today, over 50 of our sons and daughters, predominantly indigenes of this state, have found employment through his vision.',
      ],
    },
    highlights: [
      {
        label: 'Honour & Date',
        detail: 'Kayegbo Media Industrialist of the Year 2026 · 22 December 2026, Ado-Ekiti',
      },
      {
        label: 'Dedication',
        detail: 'God Almighty, Gov. Biodun Oyebanji (BAO), Dr. John Kayode Fayemi (JKF) & Ekiti people',
      },
      {
        label: 'New Year Pledge',
        detail: 'Expansion of Royal Value Foods to 10 distinct products in the New Year',
      },
      {
        label: 'Guests & Tributes',
        detail: 'Chief Morakinyo Ogunniyi, Hon. Dapo Kolawole (Venite Univ.) & Mrs. Fosudo',
      },
    ],
    relatedLinks: [
      { label: 'Read the Ewi of Ado-Ekiti Visit', to: '/news#ewi-of-ado-ekiti-endorses-royal-value-foods' },
      { label: 'View Awards & Recognition Archive', to: '/recognition' },
      { label: 'Explore Value Ingredients Ltd', to: '/enterprise#value-ingredients' },
    ],
  },
  {
    id: 'ewi-of-ado-ekiti-endorses-royal-value-foods',
    category: 'Official Visits',
    dateLabel: '11 December 2026',
    location: 'Ado-Ekiti, Ekiti State',
    byline: 'Tope Ibitola Babatope',
    title:
      'Ewi of Ado-Ekiti Endorses Royal Value Foods, Commends ₦2.7 Billion Investment in Ekiti',
    summary:
      'During a courtesy visit to the palace in Ado-Ekiti, His Royal Majesty, Oba (Dr.) Rufus Adeyemo Adejugbe Aladesanmi III, warmly received the first five Royal Value Foods staples and commended Value Ingredients Ltd’s industrial investment and job creation in Ekiti State.',
    readTime: '3 min read',
    featured: true,
    leadImage: EWI_ADO_EKITI_VISIT_GALLERY[0],
    gallery: EWI_ADO_EKITI_VISIT_GALLERY,
    galleryTitle: 'Royal Courtesy Visit & Product Presentation',
    paragraphs: [
      'In a landmark visit highlighting the growing prospects of industrial development in Ekiti State, the Chief Executive Officer of Value Ingredients Limited, Prince Olabode Adetoyi, paid a courtesy visit to the revered Ewi of Ado-Ekiti, His Royal Majesty, Oba (Dr.) Rufus Adeyemo Adejugbe Aladesanmi III, to formally introduce the company’s products and reaffirm its commitment to agricultural processing and manufacturing in Ado-Ekiti.',
      'During the visit, Prince Olabode Adetoyi presented the first five products — Plantain Flour, Poundo Yam, Fufu Flour, Gaari, and Ogi — from the company’s Royal Value Foods brand to the monarch, who received them with great excitement and enthusiasm.',
      'Expressing his delight, the monarch described the occasion as another good day in his life, recalling that one of his saddest moments was the closure of Odua Textile, a once-thriving industrial establishment that provided employment for over 2,000 people.',
      'He commended Prince Adetoyi and his team for their courage, determination and confidence in Ekiti’s economic potential, particularly for committing over ₦2.7 billion to the investment, which has already created employment opportunities for over 50 people, predominantly indigenes of the state.',
      'The monarch expressed optimism about the company’s prospects, offering fervent prayers for its continued growth, expansion and success. He also prayed for God’s blessings, long life and prosperity for the CEO.',
      'The visit represents more than a product presentation; it signals the arrival of a new chapter in Ekiti’s industrial and agricultural development, where locally sourced agricultural produce can be transformed into finished products, creating jobs, stimulating economic activities and strengthening the local economy.',
      'With Royal Value Foods, the message is clear: industrial manufacturing and agricultural value addition have come to stay in Ado-Ekiti. Royal Value Foods is proudly Made in Ekiti, for the World.',
    ],
    highlights: [
      {
        label: 'Royal Host',
        detail: 'HRM Oba (Dr.) Rufus Adeyemo Adejugbe Aladesanmi III, Ewi of Ado-Ekiti',
      },
      {
        label: 'Products Presented',
        detail: 'Plantain Flour, Poundo Yam, Fufu Flour, Gaari & Ogi (Royal Value Foods)',
      },
      {
        label: 'Investment & Jobs Cited',
        detail: 'Over ₦2.7 billion investment · 50+ jobs created, predominantly Ekiti indigenes',
      },
      {
        label: 'Report By',
        detail: 'Tope Ibitola Babatope · 11 December 2026',
      },
    ],
    relatedLinks: [
      { label: 'Explore Value Ingredients Ltd', to: '/enterprise#value-ingredients' },
      { label: 'Community & Local Impact', to: '/community' },
    ],
  },
  {
    id: 'e-eleven-club-congratulates-adetoyi-industrialist-of-the-year-2026',
    category: 'Awards & Honours',
    dateLabel: 'Yuletide 2026',
    location: 'E-Eleven Club · Nigeria & Overseas',
    byline: 'Dr. Kemi Olatunbosun, General Secretary',
    title:
      'E-Eleven Club Congratulates Prince Olabode Adetoyi on Kayegbo Media Industrialist of the Year 2026 Award',
    summary:
      'On behalf of the Chairman, Executive Committee, and membership of E-Eleven Club, General Secretary Dr. Kemi Olatunbosun congratulated Prince Olabode Adetoyi and commended the quality and overseas acceptance of Royal Value Foods — particularly Value Ogi and odourless Fufu.',
    readTime: '2 min read',
    paragraphs: [
      'The E-Eleven Club has extended warm congratulations to its member, Prince Dr. Adetoyi Ezekiel Olabode, Chief Executive Officer of Value Ingredients Limited, on his recognition as Kayegbo Media Industrialist of the Year 2026.',
      'In a message signed by General Secretary Dr. Kemi Olatunbosun on behalf of the Chairman, Executive Committee, and entire membership, the club praised his entrepreneurial excellence, investment in Ekiti State, and commitment to job creation, while offering personal testimony to the positive reception of Royal Value Foods — especially Ogi and odourless Fufu — both in Nigeria and overseas.',
    ],
    attributedAddress: {
      kicker: 'CONGRATULATORY MESSAGE · E-ELEVEN CLUB',
      heading: 'Congratulations to Prince Olabode Adetoyi — Industrialist of the Year 2026',
      speaker: 'Dr. Kemi Olatunbosun',
      role: 'General Secretary, E-Eleven Club',
      note: 'Issued on behalf of the Chairman, Executive Committee, and entire membership of E-Eleven Club',
      paragraphs: [
        'On behalf of the Chairman, Executive Committee and entire membership of E-Eleven Club, we heartily congratulate our distinguished member, Prince Olabode Adetoyi, CEO of Value Ingredients Limited, on his well-deserved recognition as Kayegbo Media Industrialist of the Year 2026.',
        'We are immensely proud of you. You have continued to represent E-Eleven Club with distinction through your vision, entrepreneurial excellence, investment in Ekiti State, and commitment to job creation. This honour is a source of pride to us all.',
        'May God continue to enlarge your business, bless the works of your hands, and grant you greater opportunities for growth and outstanding achievements.',
        'I also wish to personally testify to the quality and acceptability of your products, both in Nigeria and abroad. I purchased some of them earlier this year and took a few along with me on a trip overseas. Those who tasted them were so impressed that they pleaded with me to bring more from Nigeria, particularly the Ogi and odourless Fufu. This is a testament to the quality of these products and their potential acceptance beyond our shores.',
        'I therefore encourage all E-Eleven members to patronise Royal Value Foods, especially this Yuletide season. The products are healthy, wholesome, and excellent for household consumption, Yuletide hampers, and gifts. They are beautifully packaged, highly presentable, and affordable.',
        'Tested and trusted! Let us support our own, promote excellence, and proudly showcase a Made-in-Ekiti brand.',
      ],
      closing: 'Once again, congratulations, Prince Adetoyi. We are proud of you, sir!',
    },
    highlights: [
      {
        label: 'Issuing Organisation',
        detail: 'E-Eleven Club (Chairman, Executive Committee & Membership)',
      },
      {
        label: 'Honour Cited',
        detail: 'Kayegbo Media Industrialist of the Year 2026',
      },
      {
        label: 'Products Highlighted',
        detail: 'Royal Value Foods — especially Ogi & odourless Fufu (Nigeria & overseas)',
      },
      {
        label: 'Signatory',
        detail: 'Dr. Kemi Olatunbosun, General Secretary',
      },
    ],
    relatedLinks: [
      { label: 'View Awards & Recognition Archive', to: '/recognition' },
      { label: 'Explore Value Ingredients Ltd', to: '/enterprise#value-ingredients' },
    ],
  },
  {
    id: 'ekiti-builder-leadership-award-investiture',
    category: 'Awards & Honours',
    dateLabel: '1 October 2026',
    location: 'Ekiti State',
    title:
      'Prince Dr. Adetoyi Ezekiel Olabode Honoured with the Ekiti Builder Leadership Award by Kayegbo Media',
    summary:
      'Presented by the Editorial Board of Kayegbo Media — publishers of Kayegbo International Events Magazine — to mark Kayegbo Media at 30 and Ekiti @ 30 (1996–2026), recognising patriotism, industrial leadership, public service, and educational philanthropy.',
    readTime: '4 min read',
    featured: true,
    leadImage: EKITI_BUILDER_INVESTITURE_GALLERY[0],
    gallery: EKITI_BUILDER_INVESTITURE_GALLERY,
    galleryTitle: 'Investiture Presentation & Official Award Plaque',
    paragraphs: [
      'On 1 October 2026, the Editorial Board of Kayegbo Media — publishers of Kayegbo International Events Magazine — conferred the Ekiti Builder Leadership Award on Prince Dr. Adetoyi Ezekiel Olabode in commemoration of both Kayegbo Media at 30 and Ekiti @ 30 (1996–2026). The framed plaque cites his “patriotism, outstanding achievements and immense contributions to the development of Ekiti State” and bears the signatures of Chief Solomon Morakinyo Ogunniyi, Publisher of Kayegbo Media, and Life Patron Aare Afe Babalola, CON, SAN.',
      'In his investiture address, Chief Ogunniyi spotlighted Prince Dr. Adetoyi’s more than 25 years of entrepreneurial leadership spanning Hi-Nutrients International Ltd (in partnership with ADM, USA) and Value Ingredients Ltd in Ado-Ekiti — highlighting its ₦2.5 billion food-processing expansion in 2023, 68 staff of Ekiti origin, local farmer empowerment, and export of packaged Nigerian staples to Canada, the United Kingdom, and the United States.',
      'The publisher’s citation also commended Prince Dr. Adetoyi’s public-service record as Honourable Commissioner for Agriculture and Food Security (2020–2022), his authorship of a 30-year Agricultural Development Plan for Ekiti State, and his philanthropic bursary programme benefiting over 1,500 indigenes across Moba, Ilejemeje, and Ido-Osi Local Government Areas since 2014.',
    ],
    attributedAddress: {
      kicker: 'OFFICIAL INVESTITURE ADDRESS',
      heading: 'Address by Chief Solomon Morakinyo Ogunniyi, Publisher, Kayegbo International Event Magazine',
      speaker: 'Chief Solomon Morakinyo Ogunniyi',
      role: 'Publisher, Kayegbo Media / Kayegbo International Events Magazine',
      note: 'Delivered at the investiture of Prince Dr. Adetoyi Ezekiel Olabode as recipient of the Ekiti Builder Leadership Award (Kayegbo Media at 30 · 1 October 2026)',
      paragraphs: [
        'Distinguished Ladies and Gentlemen, today is doubly significant for me. First, as an institution in my own right, and secondly, in my capacity as the Publisher of Kayegbo International Event Magazine — the foremost event publication — in commemoration of 30 years of my media outfit in Nigeria, I am honoured to present the Ekiti Builder Leadership Award to an illustrious son of Ekiti, Prince Dr. Adetoyi Ezekiel Olabode.',
        'This honour is well deserved. For over 25 years, Prince Adetoyi has been a distinguished entrepreneur, founding two reputable companies: Hi-Nutrients International Ltd in partnership with ADM, USA, and Value Ingredients Ltd.',
        'His love for Ekiti led him to establish Value Ingredients Ltd in Ado-Ekiti in 2013, which is involved in commercial farming. In 2023, he expanded into food processing with an investment of over ₦2.5 billion in Ekiti State, employing 68 staff of Ekiti origin.',
        'Today, his factory produces the globally accepted brand — Royal Value Foods — which is proudly promoting the Ekiti brand under the TASTE EKITI initiative to the world. These products include Royal Value Poundo Yam, Royal Value Unripe Plantain Flour, Royal Value Ogi Pap Powder, Royal Value Odourless Fufu, Royal Value Garri and Royal Value High Quality Cassava Flour. These products are already being exported to Canada, the UK and the USA.',
        'Beyond manufacturing, he has selected and empowered a good number of local farmers in Ekiti to produce for his factory, thereby boosting food production and rural livelihoods.',
        'Aside from his private sector exploits, Prince Adetoyi served Ekiti State meritoriously as Honourable Commissioner for Agriculture and Food Security between 2020 and 2022 under former Governor Dr. Kayode Fayemi. During his tenure, he wrote and developed a 30-year Agricultural Development Plan for Ekiti State and facilitated the coming of more than five major private investors into Ekiti agriculture.',
        'He is also a great philanthropist. Since 2014 till date, he has awarded bursaries to over 1,500 indigenes of Ekiti State from Moba, Ilejemeje and Ido-Osi Local Governments.',
        'Ekiti needs more men like Prince Dr. Adetoyi Ezekiel Olabode to develop our dear State. On this note, and with joy in our hearts, we present the Ekiti Builder Leadership Award to him.',
      ],
      closing: 'Congratulations! Thank you and God bless Ekiti State.',
    },
    highlights: [
      {
        label: 'Conferring Body',
        detail: 'Editorial Board of Kayegbo Media (Kayegbo International Events Magazine) — Kayegbo @ 30 & Ekiti @ 30',
      },
      {
        label: 'Plaque Date & Signatories',
        detail: '1 October 2026 · Chief Solomon Morakinyo Ogunniyi (Publisher) & Aare Afe Babalola, CON, SAN (Life Patron)',
      },
      {
        label: 'Enterprise Impact Cited',
        detail: '₦2.5B+ 2023 processing expansion in Ado-Ekiti, 68 Ekiti staff & exports to Canada, UK and USA',
      },
      {
        label: 'Philanthropy Cited',
        detail: '1,500+ student bursaries across Moba, Ilejemeje & Ido-Osi LGAs since 2014',
      },
    ],
    relatedLinks: [
      { label: 'View Awards & Plaque Archive', to: '/recognition' },
      { label: 'Explore Value Ingredients Ltd', to: '/enterprise#value-ingredients' },
      { label: 'Community & Bursary Impact', to: '/community' },
    ],
  },
  {
    id: 'governor-bao-fact-finding-visit-value-ingredients',
    category: 'Official Visits',
    dateLabel: 'Recent Update · 2026',
    location: 'Ado-Ekiti, Ekiti State',
    title:
      'Governor Biodun Oyebanji (BAO) Pays Fact-Finding Visit to Value Ingredients Ltd Factory, Commends Doggedness',
    summary:
      'During an official fact-finding inspection of Value Ingredients Limited’s processing premises in Ado-Ekiti, Governor Biodun Abayomi Oyebanji (BAO) toured the production facilities, inspected finished packaged staples, and commended Prince Dr. Adetoyi Ezekiel Olabode’s doggedness and commitment to investing in Ekiti State.',
    readTime: '2 min read',
    featured: true,
    leadImage: GOVERNOR_BAO_FACTORY_VISIT_GALLERY[0],
    gallery: GOVERNOR_BAO_FACTORY_VISIT_GALLERY,
    galleryTitle: 'Fact-Finding Factory Tour & Product Showcase',
    paragraphs: [
      'The Executive Governor of Ekiti State, His Excellency Biodun Abayomi Oyebanji (BAO), visited the Value Ingredients Limited processing factory in Ado-Ekiti on a fact-finding tour aimed at assessing the scale of private-sector agro-industrial operations firsthand.',
      'Guided across the compound and inside the main processing hall by Founder and Chief Executive Officer Prince Dr. Adetoyi Ezekiel Olabode alongside plant management and safety-equipped staff, Governor Oyebanji closely inspected the company’s production infrastructure and received a detailed briefing on daily operations.',
      'Following the technical walkthrough, the Governor was presented with the finished retail line manufactured at the plant — Value Poundo Yam (1kg), Value Ogi, Value Fufu Flour (1kg), and Value Unripe Plantain Flour (1kg) — joining Prince Dr. Adetoyi and his team in showcasing proudly Ekiti-made packaged foods.',
      'Governor Oyebanji commended Prince Dr. Adetoyi’s doggedness, resilience, and determination in building a productive food-processing enterprise in Ado-Ekiti, reinforcing the shared vision of growing local manufacturing, creating jobs for Ekiti people, and turning agricultural output into finished market-ready products.',
    ],
    highlights: [
      {
        label: 'Visiting Leader',
        detail: 'H.E. Governor Biodun Abayomi Oyebanji (BAO), Ekiti State',
      },
      {
        label: 'Visit Purpose',
        detail: 'Fact-finding inspection of agro-processing infrastructure & operations in Ado-Ekiti',
      },
      {
        label: 'Products Showcased',
        detail: 'Value Poundo Yam (1kg), Value Ogi, Value Fufu Flour (1kg) & Value Plantain Flour (1kg)',
      },
      {
        label: 'Commendation',
        detail: 'Praised Prince Dr. Adetoyi’s doggedness in driving local food manufacturing',
      },
    ],
    relatedLinks: [
      { label: 'Explore Value Ingredients Ltd', to: '/enterprise#value-ingredients' },
      { label: 'Public Service Record', to: '/public-service' },
    ],
  },
  {
    id: 'fayemi-and-erelu-bisi-fayemi-appreciate-value-ingredients-products',
    category: 'Official Visits',
    dateLabel: 'Recent Update · 2026',
    location: 'Ekiti State',
    title:
      'Former Governor Dr. Kayode Fayemi and Erelu Bisi Fayemi Appreciate Ekiti-Made Value Ingredients Ltd Products',
    summary:
      'During a warm product presentation, Former Governor Dr. Kayode Fayemi and Former First Lady Erelu Bisi Fayemi expressed delight and appreciation for the world-class packaged staples produced in Ekiti State by Value Ingredients Limited.',
    readTime: '2 min read',
    featured: true,
    leadImage: FAYEMI_PRODUCT_PRESENTATION_GALLERY[0],
    gallery: FAYEMI_PRODUCT_PRESENTATION_GALLERY,
    galleryTitle: 'Product Presentation Gallery',
    paragraphs: [
      'A proud moment for local agro-industrial excellence unfolded as Prince Dr. Adetoyi Ezekiel Olabode, Founder and Chief Executive Officer of Value Ingredients Limited, presented a curated selection of the company’s Ekiti-produced packaged staples to Former Governor of Ekiti State, Dr. Kayode Fayemi, and Former First Lady, Erelu Bisi Fayemi.',
      'Looking over the hygienically sealed retail pouches and bulk shipping carton — including Value Unripe Plantain Flour (1kg), Value Fufu Flour (1kg), and Value Ogi (20 × 500g carton) — Dr. Fayemi and Erelu Bisi Fayemi expressed genuine warmth and appreciation for the world-class finish and presentation of products sourced and processed right inside Ekiti State.',
      'The exchange underscored a shared conviction that agricultural transformation succeeds best when policy foundations mature into enduring, consumer-ready brands. With NAFDAC-certified staples crafted for modern supermarkets at home and Nigerian households abroad, Value Ingredients Limited continues to turn Ekiti’s agricultural potential into globally competitive food products.',
      'For the team behind Value Ingredients Limited, the enthusiastic reception from Dr. Fayemi and Erelu Bisi Fayemi serves as an inspiring affirmation of the company’s commitment to quality processing, rural value-chain partnerships, and putting Ekiti-made foods proudly on the world stage.',
    ],
    highlights: [
      {
        label: 'Dignitaries Present',
        detail: 'Dr. Kayode Fayemi (Former Governor) & Erelu Bisi Fayemi (Former First Lady), Ekiti State',
      },
      {
        label: 'Products Presented',
        detail: 'Value Unripe Plantain Flour (1kg), Value Fufu Flour (1kg) & Value Ogi (20 × 500g carton)',
      },
      {
        label: 'Origin & Positioning',
        detail: 'Hygienically processed and packaged in Ekiti State for domestic and international markets',
      },
    ],
    relatedLinks: [
      { label: 'Explore Value Ingredients Ltd Range', to: '/enterprise#value-ingredients' },
      { label: 'Read the Ado-Ekiti Facility Tour', to: '/news#fayemi-visits-value-ingredients-ado-ekiti' },
    ],
  },
  {
    id: 'fayemi-visits-value-ingredients-ado-ekiti',
    category: 'Official Visits',
    dateLabel: 'Recent Update · 2026',
    location: 'Ado-Ekiti, Ekiti State',
    title:
      'Former Ekiti Governor Dr. Kayode Fayemi Tours Value Ingredients Ltd in Ado-Ekiti',
    summary:
      'During an official visit to the company’s Ado-Ekiti processing premises, Dr. Fayemi commended Value Ingredients Ltd’s farm-to-market operations, youth employment impact, and the leadership of its Founder-CEO, Prince Dr. Adetoyi Ezekiel Olabode.',
    readTime: '3 min read',
    featured: true,
    leadImage: VALUE_FACILITY_VISIT_GALLERY[0],
    gallery: VALUE_FACILITY_VISIT_GALLERY,
    galleryTitle: 'Inside the Official Visit',
    paragraphs: [
      'Former Governor of Ekiti State, Dr. Kayode Fayemi, recently paid an official visit to the processing premises of Value Ingredients Ltd in Ado-Ekiti to inspect the company’s integrated agricultural value chain firsthand — spanning cultivation, industrial processing, quality assurance, and export-ready packaging.',
      'Beyond operating its own farms across Ekiti State to ensure reliable raw-material supply, Value Ingredients Ltd processes and packages Nigerian staples including yam flour, gaari, fufu, and cassava flakes tailored for both domestic retail shelves and international markets. Dr. Fayemi described the enterprise as a practical model of backward integration that connects local farmland directly to households at home and abroad.',
      'The visit highlighted the journey of Prince Dr. Adetoyi Ezekiel Olabode — who served as Honourable Commissioner for Agriculture and Food Security during Dr. Fayemi’s administration — from shaping public agricultural policy to building a private-sector benchmark within the same value chain.',
      'Reflecting on Prince Dr. Adetoyi’s public-service tenure, Dr. Fayemi recalled key state-wide initiatives executed under the ministry, including the revitalisation of Ikun Dairy Farm in partnership with Promasidor Ltd, the establishment of Agbeyewa Farms (recognised as Nigeria’s largest cassava producer) alongside other commercial-scale ventures, the strengthening of smallholder outgrower schemes, and foundational work on the Special Agricultural Processing Zone (SAPZ), which has continued to advance under the Oyebanji administration.',
      'Emphasising that resilient economies depend on productive small and medium-scale enterprises, Dr. Fayemi praised Prince Dr. Adetoyi for investing in agro-processing — creating meaningful employment opportunities for young people across Ekiti State and encouraging local industrial growth. He concluded the visit by congratulating him on winning the Ekiti Industrialist of the Year Award in recognition of his entrepreneurial vision and contribution to Ekiti State’s agricultural and industrial development.',
    ],
    highlights: [
      {
        label: 'Integrated Operations',
        detail: 'Own farms across Ekiti State linked to Ado-Ekiti processing facilities',
      },
      {
        label: 'Local & Export Staples',
        detail: 'Packaged yam flour, gaari, fufu, cassava flakes, and Value Ogi cartons',
      },
      {
        label: 'Public-to-Private Legacy',
        detail: 'Ikun Dairy Farm, Agbeyewa Farms, outgrower schemes & SAPZ groundwork',
      },
    ],
    relatedLinks: [
      { label: 'Explore Value Ingredients Ltd', to: '/enterprise#value-ingredients' },
      { label: 'Public Service Record', to: '/public-service' },
    ],
  },
  {
    id: 'bouesti-university-ambassador-2026',
    category: 'Awards & Honours',
    dateLabel: '16 April 2026',
    location: 'Ikere-Ekiti, Ekiti State',
    title:
      'Prince Dr. Ezekiel Olabode Adetoyi Appointed University Ambassador of BOUESTI',
    summary:
      'On behalf of the Governing Council, Senate, Management, and staff, Bamidele Olumilua University of Education, Science and Technology, Ikere-Ekiti (BOUESTI) appointed Prince Dr. Ezekiel Olabode Adetoyi as an honorary University Ambassador and honoured him during its 2nd Convocation Ceremony.',
    readTime: '2 min read',
    paragraphs: [
      'Bamidele Olumilua University of Education, Science and Technology, Ikere-Ekiti (BOUESTI), formally nominated and appointed Prince Dr. Ezekiel Olabode Adetoyi as an honorary Ambassador of the University — communicated through an official letter from the Office of the Registrar dated 8 April 2026 (Ref: BOUESTI/RO/141/VOL.IV/79) and signed by Mrs. F.A. Adeusi, Registrar.',
      'Conferred on behalf of the Governing Council, Senate, Management, and staff, the appointment recognises his distinguished achievements, exemplary leadership, and notable contributions to national and global development, noting that his values and accomplishments align strongly with the vision of the University.',
      'In his honorary ambassadorial capacity, Prince Dr. Adetoyi is invited to promote the image and reputation of the University, support strategic partnerships and collaborative initiatives, offer advisory support where appropriate, and inspire members of the academic community.',
      'He was formally recognised at a Special Recognition Ceremony held as part of BOUESTI’s 2nd Convocation Ceremony on Thursday, 16 April 2026, at 3:00pm in the Pre-Degree Hall, Ikere-Ekiti.',
    ],
    highlights: [
      {
        label: 'Conferring Institution',
        detail: 'Bamidele Olumilua University of Education, Science and Technology (BOUESTI), Ikere-Ekiti',
      },
      {
        label: 'Appointment Reference',
        detail: 'BOUESTI/RO/141/VOL.IV/79 · Dated 8 April 2026 · Signed by Mrs. F.A. Adeusi, Registrar',
      },
      {
        label: 'Recognition Ceremony',
        detail: '2nd Convocation Ceremony · Thursday, 16 April 2026 · 3:00pm · Pre-Degree Hall',
      },
      {
        label: 'Ambassadorial Mandate',
        detail: 'University image, strategic partnerships, advisory support & academic inspiration',
      },
    ],
    externalLinks: [
      {
        label: 'Open BOUESTI Photo Gallery',
        href: 'https://photos.app.goo.gl/tPd5aqTWA6HDhWTk7',
      },
      {
        label: 'View Official Appointment Letter (PDF)',
        href: '/assets/aistudio/Dr_Adetoyi_260412_124904_691b3cac.pdf',
      },
    ],
    relatedLinks: [
      { label: 'View Governance & Academic Roles', to: '/governance' },
      { label: 'View Awards & Recognition Archive', to: '/recognition' },
    ],
  },
];
