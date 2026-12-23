import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  EXECUTIVE_IDENTITY,
  PUBLICATIONS,
  RECENT_FACILITY_UPDATE,
} from '../data/profile';
import {
  CREDENTIAL_AND_PRESS_MEDIA,
  ENTERPRISE_LEADERSHIP_MEDIA,
  HERO_PORTRAIT_SOURCES,
  HOMEPAGE_EDITORIAL_STRIP,
  PUBLICATION_MEDIA,
  PUBLIC_SERVICE_MEDIA,
  VALUE_BRAND_SHOWCASE,
  VALUE_FACILITY_VISIT_GALLERY,
  type MediaAsset,
} from '../data/media';
import { AnimatedCounter } from '../components/AnimatedCounter';
import {
  CvDownloadButton,
  EditorialHeading,
  EditorialLightbox,
  Reveal,
} from '../components/EditorialPrimitives';
import { useIntroRevealed } from '../components/IntroPreloader';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

const VERIFIED_LEDGER = [
  {
    target: 28,
    suffix: '+',
    label: 'Years of Leadership',
    context: 'Agribusiness founding, corporate governance & state administration',
  },
  {
    target: 980,
    label: 'Public Personnel Led',
    context: 'Across nine departments & four MDAs in Ekiti State',
  },
  {
    target: 300,
    prefix: 'US$',
    suffix: 'M+',
    label: 'Investor Commitments',
    context: 'Mobilised to Ekiti State across 20+ agribusiness investors',
  },
  {
    target: 20000,
    suffix: ' ha',
    label: 'Agricultural Land Cleared',
    context: 'Supervised & allocated to verified commercial investors',
  },
  {
    target: 200000,
    suffix: '+',
    label: 'Cocoa Seedlings Distributed',
    context: 'Improved seedlings & agrochemicals provided free to farmers',
  },
  {
    target: 1500,
    suffix: '+',
    label: 'Tertiary Bursary Recipients',
    context: 'Ekiti North Federal Constituency students supported annually since 2014',
  },
];

export function HomePage() {
  const [lightboxState, setLightboxState] = useState<{
    items: MediaAsset[];
    index: number;
    label: string;
  } | null>(null);
  const introRevealed = useIntroRevealed();
  const featuredBook = PUBLICATIONS[0];

  useDocumentMeta({
    title: 'Executive Leadership Portfolio',
    description:
      'Prince Dr. Adetoyi Ezekiel Olabode — Nigerian agribusiness entrepreneur, founder-CEO, author, and former Commissioner for Agriculture and Food Security in Ekiti State.',
  });

  const openSingleAsset = (asset: MediaAsset, label: string) => {
    setLightboxState({ items: [asset], index: 0, label });
  };

  return (
    <div className="bg-[#F7F4EE]">
      {/* 1. ASYMMETRIC EDITORIAL PUBLICATION HERO */}
      <section className="relative overflow-hidden border-b border-[#0D1B2A]/10 bg-[#F7F4EE]">
        <div className="mx-auto max-w-[1320px] px-6 py-14 sm:px-10 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Left Column */}
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.6, delay: 0.12, ease: EASE_EDITORIAL }}
                className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#B59254]"
              >
                {EXECUTIVE_IDENTITY.designationLine}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.75, delay: 0.2, ease: EASE_EDITORIAL }}
                className="mt-6 font-serif text-[42px] leading-[1.05] font-medium tracking-[-0.02em] text-[#0D1B2A] sm:text-6xl lg:text-[66px]"
              >
                {EXECUTIVE_IDENTITY.heroHeadline}
              </motion.h1>

              <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={introRevealed ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
                transition={{ duration: 0.65, delay: 0.32, ease: EASE_EDITORIAL }}
                className="my-8 h-px w-24 origin-left bg-[#B59254]"
                aria-hidden="true"
              />

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.7, delay: 0.36, ease: EASE_EDITORIAL }}
                className="max-w-xl text-base leading-[1.85] text-[#1F2730] sm:text-[17px]"
              >
                {EXECUTIVE_IDENTITY.heroIntroduction}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={{ duration: 0.65, delay: 0.45, ease: EASE_EDITORIAL }}
                className="mt-10 flex flex-wrap items-center gap-6"
              >
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-3 bg-[#0D1B2A] px-7 py-4 text-xs font-medium tracking-[0.1em] text-[#F7F4EE] transition-colors hover:bg-[#1E3A58] whitespace-nowrap shrink-0"
                >
                  <span>EXPLORE LEADERSHIP JOURNEY</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#D2B47C] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <CvDownloadButton variant="text" label="Download Official Executive CV (PDF)" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                transition={{ duration: 0.7, delay: 0.55, ease: EASE_EDITORIAL }}
                className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#0D1B2A]/12 pt-7"
              >
                <div>
                  <p className="font-serif text-3xl font-medium text-[#0D1B2A] tabular-nums">28+</p>
                  <p className="mt-1 text-xs text-[#59636E]">Years in Agribusiness</p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-medium text-[#0D1B2A] tabular-nums">US$300M+</p>
                  <p className="mt-1 text-xs text-[#59636E]">Commitments Attracted</p>
                </div>
                <div>
                  <p className="font-serif text-3xl font-medium text-[#0D1B2A] tabular-nums">50+</p>
                  <p className="mt-1 text-xs text-[#59636E]">Institutional Honours</p>
                </div>
              </motion.div>
            </div>

            {/* Museum-Matted Official Portrait Column */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <motion.div
                  initial={{ opacity: 0, x: -10, y: -10 }}
                  animate={
                    introRevealed
                      ? { opacity: 1, x: 0, y: 0 }
                      : { opacity: 0, x: -10, y: -10 }
                  }
                  transition={{ duration: 0.85, delay: 0.32, ease: EASE_EDITORIAL }}
                  className="pointer-events-none absolute -right-4 -bottom-4 hidden h-full w-full bg-[#0D1B2A] sm:block"
                  aria-hidden="true"
                />
                <motion.figure
                  initial={{ opacity: 0, y: 22 }}
                  animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
                  transition={{ duration: 0.8, delay: 0.24, ease: EASE_EDITORIAL }}
                  className="relative border border-[#0D1B2A]/15 bg-[#FCFBF8] p-3 sm:p-4"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#0D1B2A]">
                    <motion.div
                      initial={{ scale: 1.03 }}
                      animate={introRevealed ? { scale: 1 } : { scale: 1.03 }}
                      transition={{ duration: 1.0, delay: 0.24, ease: EASE_EDITORIAL }}
                      className="h-full w-full"
                    >
                      <picture className="block h-full w-full">
                        <source
                          type="image/webp"
                          srcSet={HERO_PORTRAIT_SOURCES.webpSrcSet}
                          sizes={HERO_PORTRAIT_SOURCES.sizes}
                        />
                        <source
                          type="image/jpeg"
                          srcSet={HERO_PORTRAIT_SOURCES.jpegSrcSet}
                          sizes={HERO_PORTRAIT_SOURCES.sizes}
                        />
                        <img
                          src={HERO_PORTRAIT_SOURCES.fallbackSrc}
                          alt={HERO_PORTRAIT_SOURCES.alt}
                          width={HERO_PORTRAIT_SOURCES.width}
                          height={HERO_PORTRAIT_SOURCES.height}
                          fetchPriority="high"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="block h-full w-full object-cover object-top"
                        />
                      </picture>
                    </motion.div>
                  </div>
                  <figcaption className="flex items-baseline justify-between gap-4 pt-3.5 pb-1">
                    <div>
                      <p className="font-serif text-base font-semibold text-[#0D1B2A]">
                        Prince Dr. Adetoyi Ezekiel Olabode
                      </p>
                      <p className="text-[11px] text-[#59636E]">
                        Founder, Value Ingredients Ltd · Former Commissioner, Ekiti State
                      </p>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#B59254] shrink-0">
                      LAGOS, NG
                    </span>
                  </figcaption>
                </motion.figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VERIFIED NUMERICAL LEDGER (FULL-BLEED MIDNIGHT NAVY STRIP) */}
      <section className="bg-[#0D1B2A] py-20 text-[#F7F4EE] sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-[#F7F4EE]/12 pb-10 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#D2B47C]">
                  MEASURABLE RECORD
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#F7F4EE] sm:text-5xl">
                  Impact Measured in Institutions & Scale
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-[#F7F4EE]/70">
                Verified outcomes documented across private-sector scaling, Ekiti State public administration, investor mobilisation, and educational philanthropy.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_LEDGER.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.07,
                    ease: EASE_EDITORIAL,
                  }}
                  className="border-t border-[#B59254]/35 pt-6"
                >
                  <p className="font-serif text-5xl font-medium tracking-tight text-[#F7F4EE] sm:text-[54px]">
                    <AnimatedCounter
                      target={item.target}
                      prefix={item.prefix}
                      suffix={item.suffix}
                    />
                  </p>
                  <p className="mt-3 text-sm font-semibold tracking-wide text-[#D2B47C]">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#F7F4EE]/65">
                    {item.context}
                  </p>
                </motion.div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. EDITORIAL BIOGRAPHY SPREAD + HARVARD CREDENTIAL */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#F7F4EE] py-24 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <EditorialHeading
                  index="I"
                  kicker="EXECUTIVE PERSPECTIVE"
                  title="Bridging Industrial Entrepreneurship and Sub-National Governance"
                />

                <p className="editorial-dropcap mt-8 max-w-2xl text-base leading-[1.9] text-[#1F2730] sm:text-[17px]">
                  Across nearly three decades in Nigerian agribusiness, Prince Dr. Adetoyi Ezekiel Olabode has demonstrated how disciplined private enterprise and strategic public administration reinforce one another. From founding Nigeria’s leading vitamin-mineral premix enterprise and completing a landmark multinational acquisition with Neovia (later ADM), to mobilizing more than US$300 million in investor commitments as Honourable Commissioner for Agriculture and Food Security in Ekiti State, his career reflects enduring institutional stewardship.
                </p>

                <p className="mt-5 max-w-2xl text-base leading-[1.9] text-[#59636E]">
                  An alumnus of Harvard Business School, Lagos Business School (Pan-Atlantic University), University of Stellenbosch Business School, Texas A&M University, University of Ibadan, and University of Ilorin, he serves on corporate and academic governing boards while mentoring emerging African founders through the Tony Elumelu Foundation.
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-8 border-t border-[#0D1B2A]/12 pt-7">
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#0D1B2A] transition-colors hover:text-[#B59254]"
                  >
                    <span>READ EXECUTIVE BIOGRAPHY</span>
                    <ArrowRight className="h-4 w-4 text-[#B59254]" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/governance"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#59636E] transition-colors hover:text-[#0D1B2A]"
                  >
                    <span>BOARD & GOVERNANCE REGISTER</span>
                    <ArrowRight className="h-4 w-4 text-[#B59254]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Authentic Harvard Business School Credential Plate */}
              <div className="lg:col-span-5">
                <figure className="border border-[#0D1B2A]/12 bg-[#FCFBF8] p-5">
                  <button
                    type="button"
                    onClick={() =>
                      openSingleAsset(
                        CREDENTIAL_AND_PRESS_MEDIA.harvardCertificate,
                        'EXECUTIVE CREDENTIAL'
                      )
                    }
                    className="group relative block w-full overflow-hidden bg-[#0D1B2A] text-left"
                  >
                    <img
                      src={CREDENTIAL_AND_PRESS_MEDIA.harvardCertificate.url ?? ''}
                      alt={CREDENTIAL_AND_PRESS_MEDIA.harvardCertificate.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </button>
                  <figcaption className="mt-4 flex items-baseline justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#B59254]">
                        EXECUTIVE CREDENTIAL · BOSTON, USA
                      </p>
                      <p className="mt-1 font-serif text-lg font-medium text-[#0D1B2A]">
                        Harvard Business School Agribusiness Seminar
                      </p>
                      <p className="mt-0.5 text-xs text-[#59636E]">January 13–16, 2019</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        openSingleAsset(
                          CREDENTIAL_AND_PRESS_MEDIA.harvardCertificate,
                          'EXECUTIVE CREDENTIAL'
                        )
                      }
                      className="text-xs font-medium text-[#0D1B2A] underline decoration-[#B59254] underline-offset-4 hover:text-[#1E3A58] shrink-0"
                    >
                      Inspect
                    </button>
                  </figcaption>
                </figure>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. THREE DISTINCT EXECUTIVE CASE STUDIES (CHAPTERS WITH AUTHENTIC PHOTOGRAPHY) */}
      <section className="bg-[#EFEAE0] py-24 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <EditorialHeading
              index="II"
              kicker="CAREER CHAPTERS"
              title="Three Defining Case Studies in Leadership & Enterprise"
              description="Distinct chapters spanning sub-national agricultural reform, multinational foreign direct investment, and farm-to-fork food processing."
            />
          </Reveal>

          {/* CHAPTER A: EKITI STATE PUBLIC SERVICE WITH AUTHENTIC EKITI RICE LAUNCH PHOTO */}
          <Reveal className="mt-16">
            <article className="grid grid-cols-1 overflow-hidden border border-[#0D1B2A]/12 bg-[#0D1B2A] text-[#F7F4EE] lg:grid-cols-12">
              <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-7">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#D2B47C]">
                    CASE STUDY 01 · AUGUST 2020 – OCTOBER 2022
                  </p>
                  <h3 className="mt-4 font-serif text-3xl font-medium sm:text-4xl">
                    Ekiti State Ministry of Agriculture & Food Security
                  </h3>
                  <p className="mt-2 text-xs tracking-[0.06em] text-[#F7F4EE]/65">
                    Honourable Commissioner · 980 Personnel · Nine Departments · Four MDAs
                  </p>
                  <p className="mt-6 text-sm leading-[1.85] text-[#F7F4EE]/80 sm:text-[15px]">
                    Directed state-wide agricultural transformation with the Governor’s mandate: mobilised over US$300 million in commitments across 20+ investors including Caledonian Farms, Agbeyewa Farms and Ellah Lakes; cleared and allocated 20,000 hectares; established the Special Agricultural Processing Zone; chaired Ekiti Agro-Cargo Airport strategy; and authored Ekiti State’s new agricultural policy alongside the 2022–2050 Development Plan.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#F7F4EE]/12 pt-6 sm:grid-cols-3">
                  <div>
                    <p className="font-serif text-xl font-medium text-[#D2B47C] tabular-nums">
                      US$300M+
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#F7F4EE]/65">20+ Agribusiness Investors</p>
                  </div>
                  <div>
                    <p className="font-serif text-xl font-medium text-[#D2B47C] tabular-nums">
                      20,000 ha
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#F7F4EE]/65">Land Cleared & Allocated</p>
                  </div>
                  <div>
                    <p className="font-serif text-xl font-medium text-[#D2B47C]">
                      Best in South-West
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#F7F4EE]/65">National Ranking (2021)</p>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    to="/public-service"
                    className="inline-flex items-center gap-2.5 border-b border-[#D2B47C] pb-1.5 text-xs font-medium tracking-[0.1em] text-[#F7F4EE] transition-colors hover:text-[#D2B47C]"
                  >
                    <span>EXAMINE PUBLIC SERVICE DOSSIER & FIELD ARCHIVE</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="flex flex-col border-t border-[#F7F4EE]/12 bg-[#132539] lg:col-span-5 lg:border-t-0 lg:border-l">
                <button
                  type="button"
                  onClick={() =>
                    openSingleAsset(
                      PUBLIC_SERVICE_MEDIA.ekitiRiceLaunch,
                      'EKITI STATE PUBLIC SERVICE'
                    )
                  }
                  className="group relative flex-1 overflow-hidden bg-[#0D1B2A]"
                >
                  <img
                    src={PUBLIC_SERVICE_MEDIA.ekitiRiceLaunch.url ?? ''}
                    alt={PUBLIC_SERVICE_MEDIA.ekitiRiceLaunch.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full min-h-[280px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="flex items-baseline justify-between gap-4 border-t border-[#F7F4EE]/12 px-6 py-4">
                  <p className="text-xs leading-relaxed text-[#F7F4EE]/75">
                    {PUBLIC_SERVICE_MEDIA.ekitiRiceLaunch.caption}
                  </p>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[#D2B47C] shrink-0">
                    EKITI STATE
                  </span>
                </div>
              </div>
            </article>
          </Reveal>

          {/* CHAPTER B: HI-NUTRIENTS INTERNATIONAL LTD WITH FOUNDER ARCHIVE PORTRAIT */}
          <Reveal className="mt-10">
            <article className="grid grid-cols-1 border border-[#0D1B2A]/12 bg-[#FCFBF8] lg:grid-cols-12">
              <div className="flex flex-col justify-between border-b border-[#0D1B2A]/10 p-8 sm:p-12 lg:col-span-8 lg:border-r lg:border-b-0">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#B59254]">
                    CASE STUDY 02 · 2004 – 2020
                  </p>
                  <h3 className="mt-4 font-serif text-3xl font-medium text-[#0D1B2A] sm:text-4xl">
                    Hi-Nutrients International Ltd
                  </h3>
                  <p className="mt-2 text-xs font-medium tracking-[0.04em] text-[#59636E]">
                    Founder & Chief Executive Officer · Now Hi-Nutrients by ADM USA
                  </p>
                  <p className="mt-6 text-base leading-[1.9] text-[#1F2730]">
                    Built from a start-up into Nigeria’s leading vitamin-mineral premix business serving the poultry, livestock, and aquaculture industries. Under Prince Dr. Adetoyi’s leadership, the enterprise created and patented the NAFDAC-registered <strong>HI-MIX</strong> brand across more than 12 products, recruited 200+ personnel including five registered animal scientists, and was named among the <strong>Nigeria 50 Fastest Growing Companies</strong> (2013) by the Tony Elumelu Foundation and Harvard Business School’s All World Network.
                  </p>
                  <p className="mt-4 text-sm leading-[1.85] text-[#59636E]">
                    On <strong>18 June 2018</strong>, he led the landmark majority-stake acquisition by <strong>Neovia (France, later ADM)</strong> — the first foreign direct investment of its kind brought into Nigeria’s livestock sector by an individual entrepreneur.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#0D1B2A]/10 pt-6">
                  <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-[#59636E]">
                    <span>12+ NAFDAC Products</span>
                    <span>·</span>
                    <span>Patented HI-MIX Brand</span>
                    <span>·</span>
                    <span>200+ Employees Recruited</span>
                  </div>
                  <Link
                    to="/enterprise#hi-nutrients"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#0D1B2A] hover:text-[#B59254]"
                  >
                    <span>READ CASE STUDY</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B59254]" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="flex flex-col bg-[#F7F4EE] p-4 sm:p-5 lg:col-span-4">
                <button
                  type="button"
                  onClick={() =>
                    openSingleAsset(
                      ENTERPRISE_LEADERSHIP_MEDIA.founderPortrait,
                      'HI-NUTRIENTS INTERNATIONAL LTD'
                    )
                  }
                  className="group relative flex-1 overflow-hidden border border-[#0D1B2A]/12 bg-[#0D1B2A]"
                >
                  <img
                    src={ENTERPRISE_LEADERSHIP_MEDIA.founderPortrait.url ?? ''}
                    alt={ENTERPRISE_LEADERSHIP_MEDIA.founderPortrait.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/5] h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="pt-3.5">
                  <p className="font-mono text-[10px] tracking-[0.14em] text-[#B59254]">
                    LANDMARK EXIT · 18 JUNE 2018
                  </p>
                  <p className="mt-1 text-xs text-[#59636E]">
                    {ENTERPRISE_LEADERSHIP_MEDIA.founderPortrait.caption}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          {/* CHAPTER C: VALUE INGREDIENTS LIMITED WITH AUTHENTIC PRODUCT LINEUP PHOTO */}
          <Reveal className="mt-10">
            <article className="grid grid-cols-1 overflow-hidden border border-[#0D1B2A]/12 bg-[#FCFBF8] lg:grid-cols-12">
              <div className="relative bg-[#0D1B2A] lg:col-span-6">
                <button
                  type="button"
                  onClick={() =>
                    openSingleAsset(
                      VALUE_BRAND_SHOWCASE.fullRangeLineup,
                      'VALUE INGREDIENTS LIMITED'
                    )
                  }
                  className="group block h-full w-full overflow-hidden"
                >
                  <img
                    src={VALUE_BRAND_SHOWCASE.fullRangeLineup.url ?? ''}
                    alt={VALUE_BRAND_SHOWCASE.fullRangeLineup.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full min-h-[300px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
              </div>

              <div className="flex flex-col justify-between p-8 sm:p-12 lg:col-span-6">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#B59254]">
                    CASE STUDY 03 · OCTOBER 2022 – PRESENT
                  </p>
                  <h3 className="mt-4 font-serif text-3xl font-medium text-[#0D1B2A] sm:text-4xl">
                    Value Ingredients Limited
                  </h3>
                  <p className="mt-2 text-xs font-medium tracking-[0.04em] text-[#59636E]">
                    Founder, CEO / Managing Director · Lagos & Ekiti · RC 1114747
                  </p>
                  <p className="mt-6 text-sm leading-[1.85] text-[#1F2730] sm:text-[15px]">
                    Leading NAFDAC-certified food processing under the Value brand — transforming Nigerian agricultural harvests into hygienically packaged, supermarket-ready staples carrying the “Premium Quality Guaranteed” mark for domestic households and diaspora distribution.
                  </p>
                  <p className="mt-4 font-mono text-xs leading-relaxed text-[#59636E]">
                    Value Poundo Yam (1kg) · Value Unripe Plantain Flour (1kg) · Value Garri (1kg) · Value Fufu Flour (1kg) · Value Ogi (500g) · Plantain Chips · Yam Flour
                  </p>
                </div>

                <div className="mt-8 border-t border-[#0D1B2A]/10 pt-6">
                  <Link
                    to="/enterprise#value-ingredients"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#0D1B2A] hover:text-[#B59254]"
                  >
                    <span>EXPLORE PRODUCT PORTFOLIO</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B59254]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* 4B. RECENT UPDATE — OFFICIAL VISIT TO VALUE INGREDIENTS LTD, ADO-EKITI */}
      <section
        id="recent-update"
        className="border-t border-[#B59254]/30 bg-[#0D1B2A] py-24 text-[#F7F4EE] sm:py-28"
      >
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <EditorialHeading
              index="III"
              light
              kicker={RECENT_FACILITY_UPDATE.kicker}
              title={RECENT_FACILITY_UPDATE.title}
              description={RECENT_FACILITY_UPDATE.subtitle}
            />

            <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
              {/* Verbatim Statement */}
              <div className="lg:col-span-7">
                <blockquote className="space-y-5 border-t border-[#B59254]/40 pt-8">
                  {RECENT_FACILITY_UPDATE.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? 'font-serif text-2xl leading-[1.5] font-normal text-[#F7F4EE] sm:text-[26px]'
                          : 'text-[15px] leading-[1.9] text-[#F7F4EE]/80 sm:text-base'
                      }
                    >
                      {idx === 0 ? `“${paragraph}` : idx === RECENT_FACILITY_UPDATE.paragraphs.length - 1 ? `${paragraph}”` : paragraph}
                    </p>
                  ))}
                  <footer className="border-t border-[#F7F4EE]/12 pt-5 font-mono text-[11px] tracking-[0.12em] text-[#D2B47C]">
                    — {RECENT_FACILITY_UPDATE.attribution}
                  </footer>
                </blockquote>

                <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#F7F4EE]/12 pt-8 sm:grid-cols-3">
                  {RECENT_FACILITY_UPDATE.highlights.map((item) => (
                    <div key={item.label}>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#D2B47C]">
                        {item.label.toUpperCase()}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#F7F4EE]/75">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lead Group Photograph + Award Highlight */}
              <div className="lg:col-span-5">
                <figure className="border border-[#F7F4EE]/15 bg-[#132539] p-3 sm:p-4">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        items: VALUE_FACILITY_VISIT_GALLERY,
                        index: 0,
                        label: 'VALUE INGREDIENTS LTD · ADO-EKITI VISIT',
                      })
                    }
                    className="group relative block aspect-[3/2] w-full overflow-hidden bg-[#091420]"
                  >
                    <img
                      src={VALUE_FACILITY_VISIT_GALLERY[0].url ?? ''}
                      alt={VALUE_FACILITY_VISIT_GALLERY[0].alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                  <figcaption className="flex items-baseline justify-between gap-4 pt-4 pb-1">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#D2B47C]">
                        OFFICIAL FACILITY VISIT · ADO-EKITI
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#F7F4EE]/80">
                        {VALUE_FACILITY_VISIT_GALLERY[0].caption}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState({
                          items: VALUE_FACILITY_VISIT_GALLERY,
                          index: 0,
                          label: 'VALUE INGREDIENTS LTD · ADO-EKITI VISIT',
                        })
                      }
                      className="text-xs font-medium text-[#D2B47C] underline decoration-[#B59254] underline-offset-4 hover:text-[#F7F4EE] shrink-0"
                    >
                      Inspect
                    </button>
                  </figcaption>
                </figure>

                <div className="mt-6 border border-[#B59254]/40 bg-[#132539]/70 p-6">
                  <p className="font-mono text-[10px] tracking-[0.18em] text-[#D2B47C]">
                    NEW RECOGNITION
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#F7F4EE]">
                    {RECENT_FACILITY_UPDATE.awardHighlight}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#F7F4EE]/75">
                    Honouring Prince Dr. Adetoyi Ezekiel Olabode’s entrepreneurial vision and contribution to industrial and agricultural development in Ekiti State.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-6">
                    <Link
                      to="/recognition"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-[#D2B47C] hover:text-[#F7F4EE]"
                    >
                      <span>VIEW AWARDS</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      to="/enterprise#value-ingredients"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-[#F7F4EE]/80 hover:text-[#D2B47C]"
                    >
                      <span>VALUE INGREDIENTS</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#B59254]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Facility Tour Photo Essay — Remaining 7 Authentic Photographs (3 + 4 Balanced Rows) */}
            <div className="mt-16 border-t border-[#F7F4EE]/12 pt-12">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#D2B47C]">
                    FACILITY TOUR GALLERY · 8 PHOTOGRAPHS
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#F7F4EE] sm:text-3xl">
                    Inside the Ado-Ekiti Processing Premises
                  </h3>
                </div>
                <p className="text-xs text-[#F7F4EE]/60">
                  Select any photograph to view full resolution.
                </p>
              </div>

              {/* Row 1: 3 Featured Operations Photographs */}
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                {VALUE_FACILITY_VISIT_GALLERY.slice(1, 4).map((asset, offset) => {
                  const galleryIdx = offset + 1;
                  return (
                    <figure
                      key={asset.url}
                      className="group border border-[#F7F4EE]/12 bg-[#132539] p-2.5"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxState({
                            items: VALUE_FACILITY_VISIT_GALLERY,
                            index: galleryIdx,
                            label: 'VALUE INGREDIENTS LTD · ADO-EKITI VISIT',
                          })
                        }
                        className="block aspect-[3/2] w-full overflow-hidden bg-[#091420]"
                      >
                        <img
                          src={asset.url ?? ''}
                          alt={asset.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </button>
                      <figcaption className="pt-2.5 text-xs leading-snug text-[#F7F4EE]/75">
                        {asset.caption}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>

              {/* Row 2: 4 Supporting Tour Photographs */}
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {VALUE_FACILITY_VISIT_GALLERY.slice(4, 8).map((asset, offset) => {
                  const galleryIdx = offset + 4;
                  return (
                    <figure
                      key={asset.url}
                      className="group border border-[#F7F4EE]/12 bg-[#132539] p-2.5"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxState({
                            items: VALUE_FACILITY_VISIT_GALLERY,
                            index: galleryIdx,
                            label: 'VALUE INGREDIENTS LTD · ADO-EKITI VISIT',
                          })
                        }
                        className="block aspect-[3/2] w-full overflow-hidden bg-[#091420]"
                      >
                        <img
                          src={asset.url ?? ''}
                          alt={asset.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </button>
                      <figcaption className="pt-2.5 text-xs leading-snug text-[#F7F4EE]/75">
                        {asset.caption}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SUBTLE EDITORIAL VISUAL STRIP — LEADERSHIP IN THE FIELD & PUBLIC LIFE */}
      <section className="border-t border-[#0D1B2A]/10 bg-[#FCFBF8] py-20 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#B59254]">
                  DOCUMENTARY RECORD · PUBLIC SERVICE, FIELD & COMMUNITY
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#0D1B2A] sm:text-4xl">
                  Leadership Grounded in Action
                </h2>
              </div>
              <Link
                to="/public-service#field-archive"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#0D1B2A] hover:text-[#B59254] shrink-0"
              >
                <span>VIEW FULL FIELD ARCHIVE</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#B59254]" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HOMEPAGE_EDITORIAL_STRIP.map((asset, idx) => (
                <figure
                  key={asset.url}
                  className="group flex flex-col border border-[#0D1B2A]/12 bg-[#F7F4EE] p-3"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        items: HOMEPAGE_EDITORIAL_STRIP,
                        index: idx,
                        label: 'LEADERSHIP IN ACTION',
                      })
                    }
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D1B2A]"
                  >
                    <img
                      src={asset.url ?? ''}
                      alt={asset.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                        idx === 0 ? 'object-top' : 'object-center'
                      }`}
                    />
                  </button>
                  <figcaption className="pt-3 text-xs leading-relaxed text-[#59636E]">
                    {asset.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. AUTHORSHIP & RECOGNITION EDITORIAL SPREAD */}
      <section className="border-t border-[#0D1B2A]/10 bg-[#F7F4EE] py-24 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              {/* Left: Published Author Highlight with Real Amazon Book Graphic */}
              <div className="flex flex-col justify-between border-t border-[#0D1B2A]/15 pt-8 lg:col-span-6">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#B59254]">
                    PUBLISHED THOUGHT LEADERSHIP
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-medium text-[#0D1B2A] sm:text-4xl">
                    {featuredBook.title}: {featuredBook.subtitle}
                  </h2>
                  <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-12 sm:items-center">
                    <div className="sm:col-span-5">
                      <button
                        type="button"
                        onClick={() =>
                          openSingleAsset(
                            PUBLICATION_MEDIA['mergers-2026'],
                            'PUBLISHED WORK'
                          )
                        }
                        className="block w-full overflow-hidden border border-[#0D1B2A]/15 bg-[#0D1B2A]"
                      >
                        <img
                          src={PUBLICATION_MEDIA['mergers-2026'].url ?? ''}
                          alt={PUBLICATION_MEDIA['mergers-2026'].alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="aspect-[4/5] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                        />
                      </button>
                    </div>
                    <div className="sm:col-span-7">
                      <p className="text-sm leading-[1.85] text-[#1F2730]">
                        {featuredBook.description}
                      </p>
                      <p className="mt-4 text-xs text-[#59636E]">
                        Also author of <em>The Entrepreneur</em> (2019), voted No. 9 best book in Nigeria by Channels TV viewers.
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-5">
                        {featuredBook.amazonUrlPlaceholder && (
                          <a
                            href={featuredBook.amazonUrlPlaceholder}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 bg-[#0D1B2A] px-4 py-2.5 text-xs font-medium tracking-[0.06em] text-[#F7F4EE] hover:bg-[#1E3A58]"
                          >
                            <span>ORDER ON AMAZON</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#D2B47C]" aria-hidden="true" />
                          </a>
                        )}
                        <Link
                          to="/publications"
                          className="text-xs font-semibold tracking-[0.08em] text-[#0D1B2A] underline decoration-[#B59254] underline-offset-4 hover:text-[#1E3A58]"
                        >
                          All Publications
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Recognition & Philanthropy */}
              <div className="flex flex-col justify-between border-t border-[#0D1B2A]/15 pt-8 lg:col-span-6 lg:pl-8">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.18em] text-[#B59254]">
                    RECOGNITION & LEGACY
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-medium text-[#0D1B2A] sm:text-4xl">
                    Honoured Across Industry, Academia & Civic Life
                  </h2>

                  <dl className="mt-7 divide-y divide-[#0D1B2A]/10 border-y border-[#0D1B2A]/10">
                    <div className="py-4">
                      <dt className="flex items-baseline justify-between gap-4">
                        <span className="font-serif text-xl font-medium text-[#0D1B2A]">
                          Ekiti Industrialist of the Year Award
                        </span>
                        <span className="font-mono text-xs text-[#B59254] tabular-nums">
                          2026
                        </span>
                      </dt>
                      <dd className="mt-1 text-xs text-[#59636E]">
                        Entrepreneurial vision & industrial-agricultural development, Ekiti State
                      </dd>
                    </div>
                    <div className="py-4">
                      <dt className="flex items-baseline justify-between gap-4">
                        <span className="font-serif text-xl font-medium text-[#0D1B2A]">
                          Ekiti Builder Leadership Award
                        </span>
                        <span className="font-mono text-xs text-[#B59254] tabular-nums">
                          Ekiti @ 30
                        </span>
                      </dt>
                      <dd className="mt-1 text-xs text-[#59636E]">
                        Editorial Board of Kayegbo International Magazine (1996–2026)
                      </dd>
                    </div>
                    <div className="py-4">
                      <dt className="flex items-baseline justify-between gap-4">
                        <span className="font-serif text-xl font-medium text-[#0D1B2A]">
                          AgroNigeria Highflyers & Top 100 CEOs
                        </span>
                        <span className="font-mono text-xs text-[#B59254] tabular-nums">2021</span>
                      </dt>
                      <dd className="mt-1 text-xs text-[#59636E]">
                        AgroNigeria Special Edition · National Agribusiness Stakeholders Summit, Abuja
                      </dd>
                    </div>
                    <div className="py-4">
                      <dt className="flex items-baseline justify-between gap-4">
                        <span className="font-serif text-xl font-medium text-[#0D1B2A]">
                          A.M. Agoro Award of Excellence (with EDC, Pan-Atlantic Univ.)
                        </span>
                        <span className="font-mono text-xs text-[#B59254] tabular-nums">2021</span>
                      </dt>
                      <dd className="mt-1 text-xs text-[#59636E]">
                        Recognising contributions to building the Agriculture Value Chain in Nigeria
                      </dd>
                    </div>
                    <div className="py-4">
                      <dt className="flex items-baseline justify-between gap-4">
                        <span className="font-serif text-xl font-medium text-[#0D1B2A]">
                          Nigeria 50: Fastest Growing Companies
                        </span>
                        <span className="font-mono text-xs text-[#B59254] tabular-nums">2013</span>
                      </dt>
                      <dd className="mt-1 text-xs text-[#59636E]">
                        Tony Elumelu Foundation & All World Network (Harvard Business School)
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-8">
                  <Link
                    to="/recognition"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#0D1B2A] hover:text-[#B59254]"
                  >
                    <span>50+ AWARDS & PHOTO ARCHIVE</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B59254]" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/community"
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#59636E] hover:text-[#0D1B2A]"
                  >
                    <span>COMMUNITY IMPACT</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#B59254]" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. CLOSING MONOGRAPH STATEMENT */}
      <section className="border-t border-[#0D1B2A]/10 bg-[#EFEAE0] py-24 sm:py-32">
        <div className="mx-auto max-w-[960px] px-6 text-center sm:px-10">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.22em] text-[#B59254]">
              INSTITUTIONAL ENGAGEMENT · BOARD APPOINTMENTS · ADVISORY
            </p>
            <h2 className="mt-5 font-serif text-4xl font-medium tracking-[-0.015em] text-[#0D1B2A] sm:text-6xl">
              Leadership. Enterprise. Transformation.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-[1.85] text-[#59636E]">
              For board appointments, public-sector advisory mandates, strategic agribusiness partnerships, and keynote invitations, connect with the Office of Prince Dr. Adetoyi Ezekiel Olabode.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 bg-[#0D1B2A] px-7 py-4 text-xs font-medium tracking-[0.1em] text-[#F7F4EE] transition-colors hover:bg-[#1E3A58] whitespace-nowrap shrink-0"
              >
                <span>INITIATE FORMAL ENQUIRY</span>
                <ArrowRight className="h-4 w-4 text-[#D2B47C]" aria-hidden="true" />
              </Link>
              <CvDownloadButton variant="outlineDark" size="md" />
            </div>
          </Reveal>
        </div>
      </section>

      <EditorialLightbox
        items={lightboxState?.items}
        currentIndex={lightboxState?.index ?? 0}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
        metaLabel={lightboxState?.label}
        onClose={() => setLightboxState(null)}
      />
    </div>
  );
}
