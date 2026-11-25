import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  PUBLIC_SERVICE_PILLARS,
  PUBLIC_SERVICE_TIMELINE,
  type PublicServiceCategory,
} from '../data/profile';
import {
  AGRICULTURAL_FIELDWORK_GALLERY,
  EXECUTIVE_PORTRAITS,
  PUBLIC_SERVICE_MEDIA,
  type FieldworkCategory,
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

const CATEGORIES: PublicServiceCategory[] = [
  'All',
  'Investment & Infrastructure',
  'Production & Farmers',
  'Policy & Partnerships',
  'Youth & Inclusion',
];

const FIELDWORK_TABS: FieldworkCategory[] = [
  'All',
  'Mechanisation & Crops',
  'Commercial Livestock',
  'Value Chain & Farmers',
];

const TENURE_METRICS = [
  { value: '980', label: 'Personnel Led', sub: '9 departments & 4 MDAs' },
  { value: 'US$300M+', label: 'Investment Commitments', sub: '20+ agribusiness investors' },
  { value: '20,000 ha', label: 'Land Cleared', sub: 'Allocated to investors' },
  { value: '200,000+', label: 'Cocoa Seedlings', sub: 'Distributed free to farmers' },
  { value: '300+', label: 'Youths Trained', sub: 'YEASA · IITA · IFAD · ABUAD' },
  { value: '2022–2050', label: 'Policy Horizon', sub: 'Ekiti State Development Plan' },
];

const GOVERNMENT_ARCHIVE_PLATES: MediaAsset[] = [
  PUBLIC_SERVICE_MEDIA.ekitiRiceLaunch,
  PUBLIC_SERVICE_MEDIA.governorEngagement,
  PUBLIC_SERVICE_MEDIA.governmentMeeting,
  PUBLIC_SERVICE_MEDIA.investorDelegation,
  PUBLIC_SERVICE_MEDIA.leadershipDelegation,
  PUBLIC_SERVICE_MEDIA.ministryWalkthrough,
  PUBLIC_SERVICE_MEDIA.policyRadioInterview,
  PUBLIC_SERVICE_MEDIA.ceremonialPlanting,
  PUBLIC_SERVICE_MEDIA.ekitiRiceOffice,
];

export function PublicServicePage() {
  const [selectedCategory, setSelectedCategory] = useState<PublicServiceCategory>('All');
  const [activePhase, setActivePhase] = useState<number>(0);
  const [fieldFilter, setFieldFilter] = useState<FieldworkCategory>('All');
  const [lightboxState, setLightboxState] = useState<{
    items: MediaAsset[];
    index: number;
    label: string;
  } | null>(null);

  useDocumentMeta({
    title: 'Public Service & Government Experience',
    description:
      'Tenure record and authentic field archive of Prince Dr. Adetoyi Ezekiel Olabode as Honourable Commissioner for Agriculture and Food Security, Ekiti State Government (August 2020 – October 2022).',
  });

  const filteredPillars =
    selectedCategory === 'All'
      ? PUBLIC_SERVICE_PILLARS
      : PUBLIC_SERVICE_PILLARS.filter((item) => item.category === selectedCategory);

  const filteredFieldwork =
    fieldFilter === 'All'
      ? AGRICULTURAL_FIELDWORK_GALLERY
      : AGRICULTURAL_FIELDWORK_GALLERY.filter((item) => item.fieldCategory === fieldFilter);

  const currentPhase = PUBLIC_SERVICE_TIMELINE[activePhase];

  return (
    <div className="bg-[#F7F4EE]">
      <MonographHeader
        tone="midnight"
        kicker="PUBLIC SERVICE · EKITI STATE GOVERNMENT"
        title="Honourable Commissioner, Agriculture & Food Security"
        lead="August 2020 – October 2022. Transforming state agriculture through capital mobilisation, 20,000-hectare land readiness, agro-industrial infrastructure, direct farmer inputs, and multi-decade policy design."
        meta="980 Personnel · 9 Departments · 4 MDAs · Best-Performing South-West State in Agriculture (2021)"
      >
        <CvDownloadButton variant="champagne" size="md" />
        <Link
          to="/governance"
          className="inline-flex items-center gap-2 border-b border-[#D2B47C]/60 pb-1 text-xs font-medium tracking-[0.08em] text-[#F7F4EE] hover:text-[#D2B47C]"
        >
          <span>STATE COMMITTEES & BOARDS</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </MonographHeader>

      {/* VERIFIED IMPACT LEDGER STRIP */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#EFEAE0] py-14">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
            {TENURE_METRICS.map((m) => (
              <div key={m.label} className="border-t border-[#B59254]/60 pt-4">
                <p className="font-serif text-3xl font-medium text-[#0D1B2A] tabular-nums">
                  {m.value}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#0D1B2A]">{m.label}</p>
                <p className="mt-0.5 text-[11px] text-[#59636E]">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE TENURE CHRONOLOGY PAIRED WITH OFFICIAL COMMISSIONER PORTRAIT */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#FCFBF8] py-20 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <EditorialHeading
              index="01"
              kicker="CHRONOLOGY OF TENURE"
              title="August 2020 to October 2022"
              description="Select a tenure phase to review strategic priorities and institutional deliverables."
            />

            <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="divide-y divide-[#0D1B2A]/10 border-y border-[#0D1B2A]/10 lg:col-span-4">
                {PUBLIC_SERVICE_TIMELINE.map((item, idx) => {
                  const selected = idx === activePhase;
                  return (
                    <button
                      key={item.phase}
                      type="button"
                      onClick={() => setActivePhase(idx)}
                      className={`flex w-full items-baseline justify-between gap-4 px-4 py-5 text-left transition-colors ${
                        selected
                          ? 'bg-[#0D1B2A] text-[#F7F4EE]'
                          : 'bg-transparent text-[#0D1B2A] hover:bg-[#EFEAE0]'
                      }`}
                    >
                      <div>
                        <p
                          className={`font-mono text-[11px] tracking-wider tabular-nums ${
                            selected ? 'text-[#D2B47C]' : 'text-[#B59254]'
                          }`}
                        >
                          {item.phase}
                        </p>
                        <p className="mt-1 font-serif text-xl font-medium">{item.title}</p>
                      </div>
                      <span
                        className={`font-mono text-xs ${
                          selected ? 'text-[#D2B47C]' : 'text-[#59636E]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col justify-center border border-[#0D1B2A]/12 bg-[#F7F4EE] p-8 sm:p-10 lg:col-span-5">
                <p className="font-mono text-xs tracking-[0.16em] text-[#B59254] tabular-nums">
                  PHASE 0{activePhase + 1} · {currentPhase.phase}
                </p>
                <h3 className="mt-4 font-serif text-3xl font-medium text-[#0D1B2A]">
                  {currentPhase.title}
                </h3>
                <div className="my-6 h-px w-16 bg-[#B59254]" aria-hidden="true" />
                <p className="text-base leading-[1.9] text-[#1F2730]">
                  {currentPhase.detail}
                </p>
              </div>

              <figure className="flex flex-col border border-[#0D1B2A]/12 bg-[#F7F4EE] p-3 lg:col-span-3">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState({
                      items: [EXECUTIVE_PORTRAITS.commissionerOffice],
                      index: 0,
                      label: 'OFFICE OF THE COMMISSIONER',
                    })
                  }
                  className="group relative flex-1 overflow-hidden bg-[#0D1B2A]"
                >
                  <img
                    src={EXECUTIVE_PORTRAITS.commissionerOffice.url ?? ''}
                    alt={EXECUTIVE_PORTRAITS.commissionerOffice.alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[3/4] h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="pt-3 text-[11px] leading-relaxed text-[#59636E]">
                  {EXECUTIVE_PORTRAITS.commissionerOffice.caption}
                </figcaption>
              </figure>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TEN PILLARS BROADSHEET LEDGER */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#F7F4EE] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <EditorialHeading
                index="02"
                kicker="TEN PILLARS OF TRANSFORMATION"
                title="Verified Ministry Programmes & Policy Legacy"
              />

              <div
                role="tablist"
                aria-label="Filter public service initiatives"
                className="flex flex-wrap gap-1 border border-[#0D1B2A]/12 bg-[#FCFBF8] p-1"
              >
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#0D1B2A] text-[#F7F4EE]'
                          : 'text-[#59636E] hover:bg-[#EFEAE0] hover:text-[#0D1B2A]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-14 divide-y divide-[#0D1B2A]/12 border-y border-[#0D1B2A]/12">
              {filteredPillars.map((pillar) => (
                <article
                  key={pillar.number}
                  className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-12"
                >
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-3 font-mono text-[11px] tracking-wider">
                      <span className="text-[#B59254]">{pillar.number}</span>
                      <span className="text-[#59636E]">·</span>
                      <span className="text-[#59636E]">{pillar.category}</span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-2xl font-medium text-[#0D1B2A] sm:text-[28px]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 font-mono text-xs font-medium text-[#B59254] tabular-nums">
                      {pillar.metric}
                    </p>
                  </div>

                  <div className="lg:col-span-8 lg:pl-6">
                    <p className="text-base leading-[1.85] text-[#1F2730]">{pillar.summary}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#59636E]">
                      {pillar.details.map((detail) => (
                        <li key={detail} className="flex items-baseline gap-3">
                          <span className="h-px w-4 shrink-0 bg-[#B59254]" aria-hidden="true" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 03: AUTHENTIC PUBLIC SERVICE & GOVERNMENT LEADERSHIP ARCHIVE */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#0D1B2A] py-20 text-[#F7F4EE] sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <EditorialHeading
              light
              index="03"
              kicker="OFFICIAL GOVERNMENT RECORD"
              title="Cabinet Engagements, State Briefings & Policy Outreach"
              description="Authentic photographs from official government engagements, institutional delegations, Ekiti Rice promotion, and public policy broadcasts during his tenure in Ekiti State. Select any photograph to inspect."
            />

            {/* Asymmetric Editorial Lead Feature + Curated Grid */}
            <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <figure className="group flex flex-col border border-[#F7F4EE]/15 bg-[#132539] p-3 lg:col-span-7">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState({
                      items: GOVERNMENT_ARCHIVE_PLATES,
                      index: 0,
                      label: 'EKITI STATE PUBLIC SERVICE',
                    })
                  }
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D1B2A]"
                >
                  <img
                    src={GOVERNMENT_ARCHIVE_PLATES[0].url ?? ''}
                    alt={GOVERNMENT_ARCHIVE_PLATES[0].alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <figcaption className="flex items-baseline justify-between gap-4 pt-4 pb-1">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.16em] text-[#D2B47C]">
                      {GOVERNMENT_ARCHIVE_PLATES[0].category?.toUpperCase()}
                    </p>
                    <p className="mt-1 font-serif text-xl font-medium text-[#F7F4EE]">
                      {GOVERNMENT_ARCHIVE_PLATES[0].caption}
                    </p>
                  </div>
                </figcaption>
              </figure>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                {GOVERNMENT_ARCHIVE_PLATES.slice(1, 3).map((asset, idx) => (
                  <figure
                    key={asset.url}
                    className="group flex flex-col border border-[#F7F4EE]/15 bg-[#132539] p-3"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState({
                          items: GOVERNMENT_ARCHIVE_PLATES,
                          index: idx + 1,
                          label: 'EKITI STATE PUBLIC SERVICE',
                        })
                      }
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D1B2A]"
                    >
                      <img
                        src={asset.url ?? ''}
                        alt={asset.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </button>
                    <figcaption className="pt-3 text-xs leading-relaxed text-[#F7F4EE]/80">
                      {asset.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {GOVERNMENT_ARCHIVE_PLATES.slice(3).map((asset, idx) => (
                <figure
                  key={asset.url}
                  className="group flex flex-col border border-[#F7F4EE]/15 bg-[#132539] p-3"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        items: GOVERNMENT_ARCHIVE_PLATES,
                        index: idx + 3,
                        label: 'EKITI STATE PUBLIC SERVICE',
                      })
                    }
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D1B2A]"
                  >
                    <img
                      src={asset.url ?? ''}
                      alt={asset.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                  <figcaption className="pt-3">
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[#D2B47C]">
                      {asset.category?.toUpperCase()}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#F7F4EE]/80">
                      {asset.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 04: AGRICULTURAL FIELD OPERATIONS & LIVESTOCK INSPECTIONS */}
      <section id="field-archive" className="bg-[#EFEAE0] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <EditorialHeading
                index="04"
                kicker="AGRICULTURAL TRANSFORMATION & FIELDWORK"
                title="Hands-On Farm Inspections, Mechanisation & Commercial Livestock"
                description="Authentic field documentation across tractor mechanisation, dairy herd inspections, rice paddies, cassava farms, tree-crop nurseries, and farmer association engagements."
              />

              <div
                role="tablist"
                aria-label="Filter agricultural fieldwork photographs"
                className="flex flex-wrap gap-1 border border-[#0D1B2A]/12 bg-[#FCFBF8] p-1"
              >
                {FIELDWORK_TABS.map((tab) => {
                  const active = fieldFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setFieldFilter(tab)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#0D1B2A] text-[#F7F4EE]'
                          : 'text-[#59636E] hover:bg-[#EFEAE0] hover:text-[#0D1B2A]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredFieldwork.map((asset, idx) => (
                <figure
                  key={asset.id}
                  className="group flex flex-col border border-[#0D1B2A]/12 bg-[#FCFBF8] p-3"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        items: filteredFieldwork,
                        index: idx,
                        label: `FIELD ARCHIVE · ${asset.fieldCategory.toUpperCase()}`,
                      })
                    }
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D1B2A]"
                  >
                    <img
                      src={asset.url ?? ''}
                      alt={asset.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                  <figcaption className="flex flex-1 flex-col justify-between pt-3.5 pb-1">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[#B59254]">
                        {asset.fieldCategory.toUpperCase()}
                      </p>
                      <p className="mt-1 font-serif text-lg font-medium text-[#0D1B2A]">
                        {asset.caption}
                      </p>
                    </div>
                    {asset.credit && (
                      <p className="mt-2 text-[11px] text-[#59636E]">{asset.credit}</p>
                    )}
                  </figcaption>
                </figure>
              ))}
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
