import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  CAREER_TIMELINE,
  CORE_COMPETENCIES,
  EDUCATION_PROGRAMMES,
  EXECUTIVE_IDENTITY,
  INTERNATIONAL_COUNTRIES,
  MANAGEMENT_STRENGTHS,
} from '../data/profile';
import {
  CREDENTIAL_AND_PRESS_MEDIA,
  ENTERPRISE_LEADERSHIP_MEDIA,
  EXECUTIVE_PORTRAITS,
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

const BIOGRAPHY_SUPPORTING_PLATES: MediaAsset[] = [
  EXECUTIVE_PORTRAITS.commissionerOffice,
  EXECUTIVE_PORTRAITS.ekitiOffice,
  EXECUTIVE_PORTRAITS.tinapaVisit,
];

const GLOBAL_EXPOSURE_PLATES: MediaAsset[] = [
  ENTERPRISE_LEADERSHIP_MEDIA.internationalEngagement,
  ENTERPRISE_LEADERSHIP_MEDIA.retailBenchmarking,
];

export function AboutPage() {
  const [lightboxState, setLightboxState] = useState<{
    items: MediaAsset[];
    index: number;
    label: string;
  } | null>(null);

  useDocumentMeta({
    title: 'Executive Profile & Biography',
    description:
      'Executive biography, career chronicle, leadership philosophy, Harvard Business School & Lagos Business School credentials, and global footprint of Prince Dr. Adetoyi Ezekiel Olabode.',
  });

  return (
    <div className="bg-[#F7F4EE]">
      <MonographHeader
        kicker="EXECUTIVE PROFILE · BIOGRAPHY"
        title="Prince Dr. Adetoyi Ezekiel Olabode"
        lead="A distinguished career uniting industrial agribusiness entrepreneurship, cross-border foreign direct investment, sub-national public administration, corporate governance, and institutional capacity building."
        meta="28+ Years Leadership · Harvard Business School · Lagos Business School · University of Ibadan · University of Ilorin"
      >
        <CvDownloadButton variant="midnight" size="md" />
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 border-b border-[#B59254] pb-1 text-xs font-semibold tracking-[0.08em] text-[#0D1B2A] hover:text-[#1E3A58]"
        >
          <span>EXECUTIVE ENQUIRIES</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#B59254]" aria-hidden="true" />
        </Link>
      </MonographHeader>

      {/* BIOGRAPHY SPREAD WITH CEREMONIAL PORTRAIT & SUPPORTING LEADERSHIP TRIPTYCH */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#FCFBF8] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Sticky Portrait & Executive Dossier Sidebar */}
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <figure className="border border-[#0D1B2A]/12 bg-[#F7F4EE] p-3">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        items: [EXECUTIVE_PORTRAITS.traditionalRoyal],
                        index: 0,
                        label: 'EXECUTIVE PORTRAIT',
                      })
                    }
                    className="block w-full overflow-hidden bg-[#0D1B2A]"
                  >
                    <img
                      src={EXECUTIVE_PORTRAITS.traditionalRoyal.url ?? ''}
                      alt={EXECUTIVE_PORTRAITS.traditionalRoyal.alt}
                      referrerPolicy="no-referrer"
                      className="aspect-[3/4] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </button>
                  <figcaption className="pt-3 text-xs text-[#59636E]">
                    {EXECUTIVE_PORTRAITS.traditionalRoyal.caption}
                  </figcaption>
                </figure>

                <dl className="mt-8 divide-y divide-[#0D1B2A]/10 border-y border-[#0D1B2A]/10 text-sm">
                  <div className="flex justify-between gap-4 py-3.5">
                    <dt className="text-xs text-[#59636E]">Base</dt>
                    <dd className="font-medium text-[#0D1B2A]">{EXECUTIVE_IDENTITY.location}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3.5">
                    <dt className="text-xs text-[#59636E]">Standing</dt>
                    <dd className="text-right font-medium text-[#0D1B2A]">
                      Group CEO · Former Commissioner
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3.5">
                    <dt className="text-xs text-[#59636E]">Registration</dt>
                    <dd className="text-right font-medium text-[#0D1B2A]">
                      Registered Animal Scientist (NIAS)
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3.5">
                    <dt className="text-xs text-[#59636E]">Languages</dt>
                    <dd className="font-medium text-[#0D1B2A]">
                      {EXECUTIVE_IDENTITY.languages.join(' · ')}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Editorial Third-Person Biography */}
            <div className="lg:col-span-8 lg:pl-8">
              <EditorialHeading
                index="01"
                kicker="EXECUTIVE BIOGRAPHY"
                title="Institutional Stewardship Rooted in Real-Sector Execution"
              />

              <div className="mt-9 max-w-[68ch] space-y-6 text-base leading-[1.9] text-[#1F2730]">
                <p className="editorial-dropcap">
                  Prince Dr. Adetoyi Ezekiel Olabode is a Founder-CEO, agribusiness industrialist, and former State Commissioner with over 28 years of proven leadership across Nigeria’s agriculture, food-processing, and public-administration landscapes. Trained in animal science at the Universities of Ilorin and Ibadan and refined through executive programmes at Harvard Business School, Lagos Business School, University of Stellenbosch Business School, and Texas A&M University, he combines technical sector mastery with boardroom strategic discipline.
                </p>
                <p>
                  Beginning in 2004, he founded and built <strong>Hi-Nutrients International Ltd</strong> from a start-up into Nigeria’s leading vitamin-mineral premix business serving the poultry, livestock, and aquaculture industries. Under his leadership, the company created and patented the NAFDAC-registered <strong>HI-MIX</strong> brand across more than 12 products, recruited over 200 personnel including five registered animal scientists, and earned recognition among the Top 50 Fastest Growing Companies in Nigeria by the Tony Elumelu Foundation and Harvard Business School’s All World Network. On 18 June 2018, he led the landmark sale of a majority stake to Neovia (France) — the first foreign direct investment of its kind brought into Nigeria’s livestock sector by an individual entrepreneur, transforming a local company into a multinational enterprise later integrated into ADM.
                </p>
                <p>
                  Between August 2020 and October 2022, Prince Dr. Adetoyi brought private-sector execution into government as <strong>Honourable Commissioner for Agriculture and Food Security, Ekiti State</strong>. Directing 980 personnel across nine departments and four agencies, he worked with the Governor to attract over 20 agribusiness investors representing more than US$300 million in commitments, supervised the clearing and allocation of 20,000 hectares of agricultural land, established the Special Agricultural Processing Zone, and led strategic planning for the Ekiti Agro-Cargo Airport. He authored Ekiti State’s new agricultural policy, contributed to the Ekiti State Development Plan 2022–2050, and partnered with USAID and LAPDO on a five-year agricultural development framework.
                </p>
                <p>
                  Following his public service tenure, he founded <strong>Value Ingredients Ltd</strong> (RC 1114747) in October 2022, leading NAFDAC-certified food processing under the Value brand to deliver hygienically packaged Nigerian staples for supermarket and diaspora distribution. Across private enterprise and civic leadership, he remains committed to human capital development — serving as a resource person at Lagos Business School, a mentor in the Tony Elumelu Foundation Entrepreneurship Programme (TEEP), and funding annual tertiary education bursaries reaching more than 1,500 students each year since 2014.
                </p>
              </div>

              {/* Authentic Executive & Public Appearances Triptych */}
              <div className="mt-12 border-t border-[#0D1B2A]/12 pt-10">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#B59254]">
                  LEADERSHIP PRESENCE · PUBLIC SERVICE & EXECUTIVE ENGAGEMENTS
                </p>
                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {BIOGRAPHY_SUPPORTING_PLATES.map((asset, idx) => (
                    <figure
                      key={asset.url}
                      className="group flex flex-col border border-[#0D1B2A]/12 bg-[#F7F4EE] p-2.5"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxState({
                            items: BIOGRAPHY_SUPPORTING_PLATES,
                            index: idx,
                            label: 'EXECUTIVE APPEARANCES',
                          })
                        }
                        className="relative aspect-[3/4] w-full overflow-hidden bg-[#0D1B2A]"
                      >
                        <img
                          src={asset.url ?? ''}
                          alt={asset.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </button>
                      <figcaption className="pt-2.5 text-[11px] leading-relaxed text-[#59636E]">
                        {asset.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAREER CHRONICLE (HAIRLINE EDITORIAL LEDGER) */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#F7F4EE] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <EditorialHeading
              index="02"
              kicker="CAREER CHRONICLE"
              title="Structured Trajectory Across Three Decades"
            />

            <div className="mt-14 divide-y divide-[#0D1B2A]/12 border-y border-[#0D1B2A]/12">
              {CAREER_TIMELINE.map((milestone) => (
                <div
                  key={`${milestone.period}-${milestone.role}`}
                  className="grid grid-cols-1 gap-4 py-9 md:grid-cols-12"
                >
                  <div className="md:col-span-3">
                    <p className="font-mono text-xs font-medium tracking-wider text-[#B59254] tabular-nums">
                      {milestone.period}
                    </p>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-serif text-2xl font-medium text-[#0D1B2A]">
                      {milestone.role}
                    </h3>
                    <p className="mt-1 text-xs font-medium tracking-wide text-[#59636E]">
                      {milestone.institution}
                    </p>
                  </div>
                  <div className="md:col-span-5">
                    <p className="text-sm leading-[1.85] text-[#1F2730]">{milestone.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* LEADERSHIP PHILOSOPHY & COMPETENCIES (ASYMMETRIC EDITORIAL COLUMNS) */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#EFEAE0] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <EditorialHeading
                  index="03"
                  kicker="LEADERSHIP PHILOSOPHY"
                  title="Principled Execution & Institutional Durability"
                />
                <p className="mt-6 text-sm leading-[1.9] text-[#1F2730]">
                  Prince Dr. Adetoyi’s leadership discipline centres on constructing institutions capable of enduring across leadership transitions — combining operational rigour, regulatory certification, transparent governance, and inclusive stakeholder alignment.
                </p>

                <div className="mt-10 border-t border-[#0D1B2A]/15 pt-7">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#B59254]">
                    CORE EXECUTIVE COMPETENCIES
                  </p>
                  <ul className="mt-5 divide-y divide-[#0D1B2A]/10 text-sm text-[#0D1B2A]">
                    {CORE_COMPETENCIES.map((item) => (
                      <li key={item} className="py-2.5 font-medium">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7 lg:pl-8">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#B59254]">
                  LEADERSHIP & MANAGEMENT STRENGTHS
                </p>
                <div className="mt-6 divide-y divide-[#0D1B2A]/12 border-y border-[#0D1B2A]/12">
                  {MANAGEMENT_STRENGTHS.map((strength, idx) => (
                    <div
                      key={strength.title}
                      className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
                    >
                      <span className="font-mono text-xs text-[#B59254] sm:col-span-1">
                        0{idx + 1}
                      </span>
                      <h3 className="font-serif text-xl font-medium text-[#0D1B2A] sm:col-span-4">
                        {strength.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#59636E] sm:col-span-7">
                        {strength.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* EDUCATION & EXECUTIVE DEVELOPMENT WITH AUTHENTIC HARVARD CERTIFICATE */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#FCFBF8] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <EditorialHeading
                  index="04"
                  kicker="EDUCATION & EXECUTIVE DEVELOPMENT"
                  title="Academic Degrees & Global Executive Programmes"
                />

                <div className="mt-10 divide-y divide-[#0D1B2A]/10 border-y border-[#0D1B2A]/10">
                  {EDUCATION_PROGRAMMES.map((edu) => (
                    <div
                      key={`${edu.institution}-${edu.credential}`}
                      className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-12 sm:items-baseline"
                    >
                      <div className="font-mono text-xs text-[#B59254] tabular-nums sm:col-span-3">
                        {edu.year}
                      </div>
                      <div className="sm:col-span-9">
                        <h3 className="font-serif text-xl font-medium text-[#0D1B2A]">
                          {edu.institution}
                        </h3>
                        <p className="mt-0.5 text-sm text-[#59636E]">
                          {edu.credential} · {edu.category}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-28">
                  <figure className="border border-[#0D1B2A]/12 bg-[#F7F4EE] p-5">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState({
                          items: [CREDENTIAL_AND_PRESS_MEDIA.harvardCertificate],
                          index: 0,
                          label: 'EXECUTIVE CREDENTIAL',
                        })
                      }
                      className="block w-full overflow-hidden bg-[#0D1B2A]"
                    >
                      <img
                        src={CREDENTIAL_AND_PRESS_MEDIA.harvardCertificate.url ?? ''}
                        alt={CREDENTIAL_AND_PRESS_MEDIA.harvardCertificate.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="aspect-[3/4] w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </button>
                    <figcaption className="mt-4">
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#B59254]">
                        VERIFIED CERTIFICATE
                      </p>
                      <p className="mt-1 font-serif text-lg font-medium text-[#0D1B2A]">
                        {CREDENTIAL_AND_PRESS_MEDIA.harvardCertificate.caption}
                      </p>
                      <p className="mt-1 text-xs text-[#59636E]">
                        {CREDENTIAL_AND_PRESS_MEDIA.harvardCertificate.credit}
                      </p>
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTERNATIONAL EXPOSURE (MIDNIGHT NAVY BAND WITH AUTHENTIC GLOBAL ENGAGEMENT PHOTOS) */}
      <section className="bg-[#0D1B2A] py-20 text-[#F7F4EE] sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <EditorialHeading
                  light
                  index="05"
                  kicker="INTERNATIONAL EXPOSURE"
                  title="Global Business & Training Footprint Across 25+ Countries"
                  description="International trade, multinational M&A negotiation, agribusiness benchmarking, and executive education spanning five continents."
                />

                <div className="mt-8 grid grid-cols-2 gap-4">
                  {GLOBAL_EXPOSURE_PLATES.map((asset, idx) => (
                    <figure
                      key={asset.url}
                      className="group border border-[#F7F4EE]/15 bg-[#132539] p-2.5"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxState({
                            items: GLOBAL_EXPOSURE_PLATES,
                            index: idx,
                            label: 'GLOBAL EXPOSURE',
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

              <div className="lg:col-span-7 lg:pl-6">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#D2B47C]">
                  DOCUMENTED COUNTRIES OF BUSINESS & EXECUTIVE EXPOSURE
                </p>
                <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-[#F7F4EE]/12 pt-6 text-sm text-[#F7F4EE]/85 sm:grid-cols-3">
                  {INTERNATIONAL_COUNTRIES.map((country) => (
                    <div key={country} className="border-b border-[#F7F4EE]/10 pb-3">
                      {country}
                    </div>
                  ))}
                </div>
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
