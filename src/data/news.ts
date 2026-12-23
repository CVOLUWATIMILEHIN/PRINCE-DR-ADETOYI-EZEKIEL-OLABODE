import { VALUE_FACILITY_VISIT_GALLERY, type MediaAsset } from './media';

export type NewsCategory = 'All' | 'Official Visits' | 'Awards & Honours';

export interface NewsArticle {
  id: string;
  category: Exclude<NewsCategory, 'All'>;
  dateLabel: string;
  location: string;
  title: string;
  summary: string;
  readTime: string;
  featured?: boolean;
  leadImage?: MediaAsset;
  gallery?: MediaAsset[];
  paragraphs: string[];
  highlights: { label: string; detail: string }[];
  relatedLinks?: { label: string; to: string }[];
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
    id: 'ekiti-industrialist-of-the-year-award',
    category: 'Awards & Honours',
    dateLabel: 'Recent Recognition · 2026',
    location: 'Ekiti State',
    title:
      'Prince Dr. Adetoyi Ezekiel Olabode Receives Ekiti Industrialist of the Year Award',
    summary:
      'Recognising entrepreneurial leadership and sustained contributions to industrial and agricultural development in Ekiti State through Value Ingredients Ltd.',
    readTime: '1 min read',
    paragraphs: [
      'Prince Dr. Adetoyi Ezekiel Olabode has been honoured with the Ekiti Industrialist of the Year Award, recognising his entrepreneurial vision and tangible impact on agricultural processing and industrial development across Ekiti State.',
      'The recognition reflects the growing footprint of Value Ingredients Ltd in Ado-Ekiti — combining farm-level production, quality-controlled food processing, youth employment, and hygienically packaged Nigerian staples positioned for local and international distribution.',
      'The honour adds to more than 50 local and international awards, fellowships, and executive distinctions earned across a career spanning over 28 years in Nigerian agribusiness, public administration, and corporate governance.',
    ],
    highlights: [
      {
        label: 'Distinction',
        detail: 'Ekiti Industrialist of the Year Award',
      },
      {
        label: 'Enterprise Spotlight',
        detail: 'Value Ingredients Ltd, Lagos & Ado-Ekiti',
      },
      {
        label: 'Impact Focus',
        detail: 'Agro-industrialisation, youth employment & backward integration',
      },
    ],
    relatedLinks: [
      { label: 'View All 50+ Awards & Honours', to: '/recognition' },
    ],
  },
];
