import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  EXECUTIVE_IDENTITY,
  RECENT_FACILITY_UPDATE,
  VALUE_INGREDIENTS_PRODUCTS,
} from '../data/profile';
import {
  ENTERPRISE_LEADERSHIP_MEDIA,
  PRODUCT_MEDIA,
  VALUE_BRAND_SHOWCASE,
  VALUE_FACILITY_VISIT_GALLERY,
  type MediaAsset,
} from '../data/media';
import {
  CvDownloadButton,
  EditorialHeading,
  EditorialLightbox,
  MonographHeader,
  Reveal,
} from '../components/EditorialPrimitives';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const HI_NUTRIENTS_ARCHIVE: MediaAsset[] = [
  ENTERPRISE_LEADERSHIP_MEDIA.founderPortrait,
  ENTERPRISE_LEADERSHIP_MEDIA.internationalEngagement,
];

const MARKET_BENCHMARKING_ARCHIVE: MediaAsset[] = [
  ENTERPRISE_LEADERSHIP_MEDIA.retailBenchmarking,
  ENTERPRISE_LEADERSHIP_MEDIA.culturalLeadershipVisit,
];

export function EnterprisePage() {
  const [lightboxState, setLightboxState] = useState<{
    items: MediaAsset[];
    index: number;
    label: string;
  } | null>(null);

  useDocumentMeta({
    title: 'Enterprise & Business Leadership',
    description:
      'Executive case studies of Hi-Nutrients International Ltd (majority stake sold to Neovia/ADM in 2018) and Value Ingredients Ltd (NAFDAC-certified Value brand staples).',
  });

  const coreProducts = VALUE_INGREDIENTS_PRODUCTS.filter(
    (p) => p.category === 'Core Retail Range'
  );
  const extendedProducts = VALUE_INGREDIENTS_PRODUCTS.filter(
    (p) => p.category === 'Extended Product Line'
  );
  const coreProductMediaList: MediaAsset[] = coreProducts
    .map((p) => PRODUCT_MEDIA[p.id])
    .filter((m): m is MediaAsset => Boolean(m));

  return (
    <div className="bg-[#F7F4EE]">
      <MonographHeader
        kicker="ENTERPRISE & BUSINESS LEADERSHIP"
        title="Two Category-Defining Nigerian Agribusiness Ventures"
        lead="Over 28 years of founding, certifying, scaling, and governing market-leading enterprises — from pioneering livestock vitamin-mineral premixes to modern retail-ready food processing."
        meta="Hi-Nutrients International Ltd (2004–2020) · Value Ingredients Limited (October 2022–Present)"
      >
        <CvDownloadButton variant="midnight" size="md" />
        <Link
          to="/contact?type=partnership"
          className="inline-flex items-center gap-2 border-b border-[#B59254] pb-1 text-xs font-semibold tracking-[0.08em] text-[#0D1B2A] hover:text-[#1E3A58]"
        >
          <span>STRATEGIC PARTNERSHIPS</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#B59254]" aria-hidden="true" />
        </Link>
      </MonographHeader>

      {/* CASE STUDY I: HI-NUTRIENTS INTERNATIONAL LTD */}
      <section id="hi-nutrients" className="bg-[#0D1B2A] py-24 text-[#F7F4EE] sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#D2B47C]">
                  EXECUTIVE CASE STUDY I · 2004 – 2020
                </p>
                <h2 className="mt-4 font-serif text-4xl font-medium text-[#F7F4EE] sm:text-5xl">
                  Hi-Nutrients International Ltd
                </h2>
                <p className="mt-3 text-xs tracking-[0.06em] text-[#F7F4EE]/65">
                  Founder & Chief Executive Officer · Now Hi-Nutrients by ADM USA
                </p>

                <div className="mt-10 border-y border-[#B59254]/40 py-7">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#D2B47C]">
                    LANDMARK FOREIGN DIRECT INVESTMENT
                  </p>
                  <p className="mt-2 font-serif text-3xl font-medium text-[#F7F4EE]">
                    18 June 2018
                  </p>
                  <p className="mt-3 text-sm leading-[1.85] text-[#F7F4EE]/80">
                    Led the majority-stake sale to <strong>Neovia (France)</strong> — the first foreign direct investment of its kind brought into Nigeria’s livestock sector by an individual entrepreneur. Neovia subsequently became part of <strong>ADM</strong>.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-8">
                  <div>
                    <p className="font-serif text-4xl font-medium text-[#F7F4EE] tabular-nums">12+</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#F7F4EE]/65">
                      NAFDAC-registered products under the patented HI-MIX brand
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-4xl font-medium text-[#F7F4EE] tabular-nums">200+</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#F7F4EE]/65">
                      Employees recruited, including five registered animal scientists
                    </p>
                  </div>
                </div>

                {/* Authentic Hi-Nutrients Founder & International Representation Plates */}
                <div className="mt-10 grid grid-cols-2 gap-4">
                  {HI_NUTRIENTS_ARCHIVE.map((asset, idx) => (
                    <figure
                      key={asset.url}
                      className="group border border-[#F7F4EE]/15 bg-[#132539] p-2.5"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxState({
                            items: HI_NUTRIENTS_ARCHIVE,
                            index: idx,
                            label: 'HI-NUTRIENTS INTERNATIONAL LTD',
                          })
                        }
                        className="block aspect-[3/4] w-full overflow-hidden bg-[#0D1B2A]"
                      >
                        <img
                          src={asset.url ?? ''}
                          alt={asset.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </button>
                      <figcaption className="pt-2.5 text-[11px] leading-snug text-[#F7F4EE]/70">
                        {asset.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 lg:pl-8">
                <h3 className="font-serif text-3xl font-medium text-[#F7F4EE]">
                  From Local Start-Up to Multinational Acquisition
                </h3>
                <p className="mt-5 text-base leading-[1.9] text-[#F7F4EE]/80">
                  Established in 2004, Hi-Nutrients International Ltd rose to become Nigeria’s premier vitamin-mineral premix business serving the poultry, livestock, and aquaculture industries. By pairing rigorous animal science formulation with disciplined national distribution and product certification, the enterprise earned enduring trust among commercial and smallholder farmers across Nigeria.
                </p>

                <dl className="mt-10 divide-y divide-[#F7F4EE]/12 border-y border-[#F7F4EE]/12">
                  <div className="py-6">
                    <dt className="font-serif text-xl font-medium text-[#D2B47C]">
                      Patented HI-MIX Brand & NAFDAC Certification
                    </dt>
                    <dd className="mt-2 text-sm leading-[1.85] text-[#F7F4EE]/75">
                      Created and patented the HI-MIX brand across more than 12 NAFDAC-registered formulations, becoming a household standard in Nigerian livestock nutrition and earning the Nigeria 50 Fastest Growing Companies recognition (2013) by the Tony Elumelu Foundation and Harvard Business School’s All World Network.
                    </dd>
                  </div>
                  <div className="py-6">
                    <dt className="font-serif text-xl font-medium text-[#D2B47C]">
                      Cross-Border M&A Execution
                    </dt>
                    <dd className="mt-2 text-sm leading-[1.85] text-[#F7F4EE]/75">
                      Positioned the enterprise for institutional due diligence and negotiated the landmark 18 June 2018 majority-stake divestment to Neovia (France), turning an indigenous Nigerian company into a multinational platform later integrated into ADM.
                    </dd>
                  </div>
                  <div className="py-6">
                    <dt className="font-serif text-xl font-medium text-[#D2B47C]">
                      Governance, Workforce & Sector Leadership
                    </dt>
                    <dd className="mt-2 text-sm leading-[1.85] text-[#F7F4EE]/75">
                      Formed the corporate board and executive management team, recruited 200+ staff including registered animal scientists, served as National Vice President (South-West) of the Poultry Association of Nigeria, and instituted annual cash awards for top animal science graduates at the Universities of Ibadan and Ilorin.
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CASE STUDY II: VALUE INGREDIENTS LIMITED */}
      <section id="value-ingredients" className="bg-[#F7F4EE] py-24 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <EditorialHeading
                index="II"
                kicker="EXECUTIVE CASE STUDY II · OCTOBER 2022 – PRESENT"
                title="Value Ingredients Limited"
                description="Founder, CEO / Managing Director · Lagos & Ekiti · RC 1114747. Applying farm-to-fork value-chain mastery to process, certify, and package Nigerian agricultural staples for supermarket and diaspora markets."
              />
              <a
                href={EXECUTIVE_IDENTITY.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-[#0D1B2A]/25 bg-[#FCFBF8] px-5 py-3 text-xs font-semibold tracking-[0.08em] text-[#0D1B2A] transition-colors hover:border-[#0D1B2A] hover:bg-[#0D1B2A] hover:text-[#F7F4EE] whitespace-nowrap shrink-0"
              >
                <span>VISIT {EXECUTIVE_IDENTITY.website.toUpperCase()}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#B59254]" aria-hidden="true" />
              </a>
            </div>

            {/* FULL-BLEED AUTHENTIC RANGE LINEUP PHOTOGRAPH */}
            <figure className="mt-12 border border-[#0D1B2A]/12 bg-[#FCFBF8] p-3 sm:p-4">
              <button
                type="button"
                onClick={() =>
                  setLightboxState({
                    items: [VALUE_BRAND_SHOWCASE.fullRangeLineup],
                    index: 0,
                    label: 'VALUE INGREDIENTS LIMITED · RC 1114747',
                  })
                }
                className="block w-full overflow-hidden bg-[#0D1B2A]"
              >
                <img
                  src={VALUE_BRAND_SHOWCASE.fullRangeLineup.url ?? ''}
                  alt={VALUE_BRAND_SHOWCASE.fullRangeLineup.alt}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] max-h-[540px] w-full object-cover transition-transform duration-500 hover:scale-[1.015]"
                />
              </button>
              <figcaption className="flex flex-col justify-between gap-2 pt-4 pb-1 sm:flex-row sm:items-baseline">
                <div>
                  <p className="font-serif text-lg font-medium text-[#0D1B2A]">
                    Value Brand NAFDAC-Certified Retail Range (RC 1114747)
                  </p>
                  <p className="text-xs text-[#59636E]">
                    Premium retail-ready 500g and 1kg stand-up pouches carrying the “Premium Quality Guaranteed” mark.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState({
                      items: [VALUE_BRAND_SHOWCASE.fullRangeLineup],
                      index: 0,
                      label: 'VALUE INGREDIENTS LIMITED · RC 1114747',
                    })
                  }
                  className="text-xs font-medium text-[#0D1B2A] underline decoration-[#B59254] underline-offset-4 hover:text-[#1E3A58] shrink-0"
                >
                  Inspect Full Photograph
                </button>
              </figcaption>
            </figure>

            {/* AUTHENTIC PRODUCT STUDIO GALLERY (ALL 5 VERIFIED PACKAGING PHOTOGRAPHS) */}
            <div className="mt-20">
              <div className="flex flex-col justify-between gap-3 border-b border-[#0D1B2A]/12 pb-6 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#B59254]">
                    CORE RETAIL PORTFOLIO · AUTHENTIC PRODUCT SAMPLES
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-[#0D1B2A]">
                    NAFDAC-Certified Flagship Staples
                  </h3>
                </div>
                <p className="text-xs text-[#59636E]">
                  Select any product sample to inspect packaging details.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {coreProducts.map((product, idx) => {
                  const media = PRODUCT_MEDIA[product.id];
                  return (
                    <article
                      key={product.id}
                      className="flex flex-col border border-[#0D1B2A]/12 bg-[#FCFBF8]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxState({
                            items: coreProductMediaList,
                            index: idx,
                            label: 'VALUE BRAND PRODUCT SAMPLES',
                          })
                        }
                        className="group relative aspect-[3/4] w-full overflow-hidden bg-[#EFEAE0]"
                      >
                        {media?.url && (
                          <img
                            src={media.url}
                            alt={media.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        )}
                      </button>
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex items-center justify-between font-mono text-[11px] text-[#B59254]">
                            <span>VALUE BRAND</span>
                            <span className="tabular-nums">{product.packSize}</span>
                          </div>
                          <h4 className="mt-2 font-serif text-2xl font-medium text-[#0D1B2A]">
                            {product.name}
                          </h4>
                          <p className="mt-2 text-sm leading-relaxed text-[#59636E]">
                            {product.description}
                          </p>
                        </div>
                        <p className="mt-5 border-t border-[#0D1B2A]/10 pt-3 font-mono text-[10px] tracking-wide text-[#59636E]">
                          {product.badgeNote}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* EXTENDED PRODUCT LINES + MARKET BENCHMARKING ARCHIVE */}
            <div className="mt-16 border-t border-[#0D1B2A]/12 pt-12">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#B59254]">
                    VALUE-CHAIN BENCHMARKING & REACH
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#0D1B2A]">
                    Connecting Global Retail Standards with Nigerian Enterprise
                  </h3>
                  <p className="mt-3 text-sm leading-[1.85] text-[#59636E]">
                    Drawing on international retail market benchmarking and pan-Nigerian commercial relationships to elevate local food processing to global supermarket standards.
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    {MARKET_BENCHMARKING_ARCHIVE.map((asset, idx) => (
                      <figure
                        key={asset.url}
                        className="group border border-[#0D1B2A]/12 bg-[#FCFBF8] p-2.5"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxState({
                              items: MARKET_BENCHMARKING_ARCHIVE,
                              index: idx,
                              label: 'ENTERPRISE & MARKET BENCHMARKING',
                            })
                          }
                          className="block aspect-[4/3] w-full overflow-hidden bg-[#0D1B2A]"
                        >
                          <img
                            src={asset.url ?? ''}
                            alt={asset.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </button>
                        <figcaption className="pt-2 text-[11px] leading-snug text-[#59636E]">
                          {asset.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7 lg:pl-6">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#B59254]">
                    EXTENDED PRODUCT LINES
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#0D1B2A]">
                    Additional Value Ingredients Range
                  </h3>
                  <div className="mt-6 divide-y divide-[#0D1B2A]/12 border-y border-[#0D1B2A]/12">
                    {extendedProducts.map((product) => (
                      <div
                        key={product.id}
                        className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
                      >
                        <h4 className="font-serif text-2xl font-medium text-[#0D1B2A] sm:col-span-4">
                          {product.name}
                        </h4>
                        <p className="text-sm text-[#59636E] sm:col-span-5">{product.description}</p>
                        <p className="font-mono text-[11px] text-[#B59254] sm:col-span-3 sm:text-right">
                          {product.packSize}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ADO-EKITI PROCESSING FACILITY & OFFICIAL VISIT GALLERY */}
            <div className="mt-20 border-t border-[#0D1B2A]/12 pt-14">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                <div className="max-w-3xl">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#B59254]">
                    ADO-EKITI PROCESSING PREMISES · OFFICIAL FACILITY VISIT
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium text-[#0D1B2A]">
                    Farm-to-Market Operations Inspected in Ado-Ekiti
                  </h3>
                  <p className="mt-3 text-sm leading-[1.85] text-[#59636E]">
                    During an official visit by <strong>Dr. Kayode Fayemi, Former Governor of Ekiti State</strong>, to Value Ingredients Ltd’s Ado-Ekiti premises, the company’s complete agricultural value chain — own farms across Ekiti State, quality-control laboratory, industrial drying and milling machinery, youth workforce, and packaged Yam flour, Gaari, Fufu, Cassava flakes, and Value Ogi cartons for local and international markets — was commended alongside congratulations on the{' '}
                    <strong>{RECENT_FACILITY_UPDATE.awardHighlight}</strong>.
                  </p>
                </div>
                <Link
                  to="/news#fayemi-visits-value-ingredients-ado-ekiti"
                  className="inline-flex items-center gap-2 border-b border-[#B59254] pb-1 text-xs font-semibold tracking-[0.08em] text-[#0D1B2A] hover:text-[#1E3A58] whitespace-nowrap shrink-0"
                >
                  <span>READ FULL REPORT</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#B59254]" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {VALUE_FACILITY_VISIT_GALLERY.map((asset, idx) => (
                  <figure
                    key={asset.url}
                    className="group border border-[#0D1B2A]/12 bg-[#FCFBF8] p-2.5"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState({
                          items: VALUE_FACILITY_VISIT_GALLERY,
                          index: idx,
                          label: 'VALUE INGREDIENTS LTD · ADO-EKITI VISIT',
                        })
                      }
                      className="block aspect-[3/2] w-full overflow-hidden bg-[#0D1B2A]"
                    >
                      <img
                        src={asset.url ?? ''}
                        alt={asset.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>
                    <figcaption className="pt-2.5 text-xs leading-snug text-[#59636E]">
                      {asset.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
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
