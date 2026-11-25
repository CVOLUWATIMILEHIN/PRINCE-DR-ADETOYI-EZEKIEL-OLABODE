import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  GOVERNANCE_ROLES,
  PROFESSIONAL_MEMBERSHIPS,
  type GovernanceCategory,
} from '../data/profile';
import {
  EVENTS_CONFERENCES_MEDIA,
  PUBLIC_SERVICE_MEDIA,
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

const GOVERNANCE_TABS: GovernanceCategory[] = [
  'All',
  'Corporate & Investment Boards',
  'Government Chairmanships & Committees',
  'Academic & Statutory',
  'Industry Associations',
];

const INSTITUTIONAL_FORUM_ARCHIVE: MediaAsset[] = [
  EVENTS_CONFERENCES_MEDIA.livestockTownhallPortrait,
  EVENTS_CONFERENCES_MEDIA.livestockTownhallStage,
  PUBLIC_SERVICE_MEDIA.officeBriefing,
];

export function GovernancePage() {
  const [activeTab, setActiveTab] = useState<GovernanceCategory>('All');
  const [lightboxState, setLightboxState] = useState<{
    items: MediaAsset[];
    index: number;
    label: string;
  } | null>(null);

  useDocumentMeta({
    title: 'Governance & Board Experience',
    description:
      'Corporate boards, university governing council, statutory commissions, state economic committees, and national industry leadership roles of Prince Dr. Adetoyi Ezekiel Olabode.',
  });

  const filteredRoles =
    activeTab === 'All'
      ? GOVERNANCE_ROLES
      : GOVERNANCE_ROLES.filter((role) => role.category === activeTab);

  return (
    <div className="bg-[#F7F4EE]">
      <MonographHeader
        kicker="GOVERNANCE & BOARD EXPERIENCE"
        title="Corporate Boards, Statutory Councils & National Committees"
        lead="Proven fiduciary and institutional leadership across state investment holding boards, university council governance, agro-industrial chairmanships, economic steering councils, and industry bodies."
        meta="Fountain Holdings Ltd · Venite University Governing Council · SAPZ · Ekiti Economic Development Council"
      >
        <CvDownloadButton variant="midnight" size="md" />
        <Link
          to="/contact?type=board"
          className="inline-flex items-center gap-2 border-b border-[#B59254] pb-1 text-xs font-semibold tracking-[0.08em] text-[#0D1B2A] hover:text-[#1E3A58]"
        >
          <span>BOARD APPOINTMENT ENQUIRIES</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#B59254]" aria-hidden="true" />
        </Link>
      </MonographHeader>

      {/* INSTITUTIONAL GOVERNANCE REGISTER */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#FCFBF8] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <EditorialHeading
                index="01"
                kicker="INSTITUTIONAL REGISTER"
                title="Documented Boards, Chairmanships & Statutory Roles"
              />

              <div
                role="tablist"
                aria-label="Filter governance roles"
                className="flex flex-wrap gap-1 border border-[#0D1B2A]/12 bg-[#F7F4EE] p-1"
              >
                {GOVERNANCE_TABS.map((tab) => {
                  const selected = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        selected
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

            <div className="mt-14 divide-y divide-[#0D1B2A]/12 border-y border-[#0D1B2A]/12">
              {filteredRoles.map((item) => (
                <div
                  key={`${item.role}-${item.organization}`}
                  className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:items-baseline"
                >
                  <div className="font-mono text-[11px] tracking-wide text-[#B59254] md:col-span-3">
                    {item.category}
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-serif text-2xl font-medium text-[#0D1B2A]">
                      {item.organization}
                    </h3>
                    <p className="mt-1 text-xs font-semibold tracking-wide text-[#59636E]">
                      {item.role}
                    </p>
                  </div>
                  <div className="text-sm leading-relaxed text-[#1F2730] md:col-span-5">
                    {item.context}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* INDUSTRY LEADERSHIP, FORUMS & PROFESSIONAL MEMBERSHIPS */}
      <section className="bg-[#EFEAE0] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <EditorialHeading
                  index="02"
                  kicker="FELLOWSHIPS & TRADE BODIES"
                  title="Professional Standing & Industry Associations"
                  description="Active executive leadership across Nigeria’s national agribusiness associations, chambers of commerce, and statutory professional institutes."
                />

                <div className="mt-10 border border-[#0D1B2A]/15 bg-[#0D1B2A] p-8 text-[#F7F4EE]">
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#D2B47C]">
                    POULTRY ASSOCIATION OF NIGERIA (PAN)
                  </p>
                  <ul className="mt-5 divide-y divide-[#F7F4EE]/10 text-sm">
                    <li className="py-3">National Vice President, South-West (2017 to date)</li>
                    <li className="py-3">Chairman, South-West Zone</li>
                    <li className="py-3">Chairman, Lagos State Chapter (2015–2017)</li>
                    <li className="py-3">Previously Vice Chairman, Lagos State Chapter</li>
                  </ul>
                </div>

                {/* Authentic Livestock Forum & Institutional Briefings */}
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {INSTITUTIONAL_FORUM_ARCHIVE.map((asset, idx) => (
                    <figure
                      key={asset.url}
                      className="group border border-[#0D1B2A]/12 bg-[#FCFBF8] p-2"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxState({
                            items: INSTITUTIONAL_FORUM_ARCHIVE,
                            index: idx,
                            label: 'INSTITUTIONAL & INDUSTRY FORUMS',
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
                      <figcaption className="pt-2 text-[10px] leading-snug text-[#59636E]">
                        {asset.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 lg:pl-6">
                <p className="font-mono text-[11px] tracking-[0.16em] text-[#B59254]">
                  STATUTORY FELLOWSHIPS & MEMBERSHIPS
                </p>
                <ol className="mt-6 divide-y divide-[#0D1B2A]/12 border-y border-[#0D1B2A]/12">
                  {PROFESSIONAL_MEMBERSHIPS.map((membership, idx) => (
                    <li
                      key={membership}
                      className="flex items-baseline gap-5 py-4 text-sm font-medium text-[#0D1B2A]"
                    >
                      <span className="font-mono text-xs text-[#B59254] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{membership}</span>
                    </li>
                  ))}
                </ol>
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
