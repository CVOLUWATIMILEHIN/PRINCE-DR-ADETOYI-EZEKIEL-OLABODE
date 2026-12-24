import { useState } from 'react';
import {
  CHRONOLOGICAL_AWARDS,
  LANDMARK_AWARDS,
  type AwardEra,
} from '../data/profile';
import {
  CREDENTIAL_AND_PRESS_MEDIA,
  EKITI_BUILDER_INVESTITURE_GALLERY,
  INDUSTRIALIST_INVESTITURE_GALLERY,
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

const ERA_TABS: AwardEra[] = [
  'All',
  '2021–2026',
  '2018–2019',
  '2015–2017',
  '2013–2014',
  '2007–2012',
];

const FEATURED_ARCHIVE_MEDIA: { id: string; label: string; asset: MediaAsset }[] = [
  {
    id: 'industrialist-presentation-2026',
    label: 'INDUSTRIALIST OF THE YEAR · 22 DEC 2026',
    asset: INDUSTRIALIST_INVESTITURE_GALLERY[0],
  },
  {
    id: 'industrialist-trophy-closeup-2026',
    label: 'ENGRAVED TROPHY · KAYEGBO MEDIA',
    asset: INDUSTRIALIST_INVESTITURE_GALLERY[4],
  },
  {
    id: 'industrialist-celebration-2026',
    label: 'INVESTITURE · ADO-EKITI CELEBRATION',
    asset: INDUSTRIALIST_INVESTITURE_GALLERY[2],
  },
  {
    id: 'ekiti-builder-presentation',
    label: 'KAYEGBO @ 30 · PRESENTATION · 1 OCT 2026',
    asset: EKITI_BUILDER_INVESTITURE_GALLERY[0],
  },
  {
    id: 'ekiti-builder-plaque',
    label: 'EKITI BUILDER LEADERSHIP AWARD · PLAQUE',
    asset: EKITI_BUILDER_INVESTITURE_GALLERY[1],
  },
  {
    id: 'ekiti-builder-team',
    label: 'INVESTITURE · TEAM CELEBRATION',
    asset: EKITI_BUILDER_INVESTITURE_GALLERY[2],
  },
  {
    id: 'ekiti-builder-office-portrait',
    label: 'AWARD MEDAL · EXECUTIVE PORTRAIT',
    asset: EKITI_BUILDER_INVESTITURE_GALLERY[3],
  },
  {
    id: 'ekiti-builder-product-showcase',
    label: 'AWARD MEDAL · VALUE BRAND RANGE',
    asset: EKITI_BUILDER_INVESTITURE_GALLERY[4],
  },
  {
    id: 'ekiti-builder-feature',
    label: 'EKITI @ 30 · AWARD FEATURE',
    asset: CREDENTIAL_AND_PRESS_MEDIA.ekitiBuilderFeature,
  },
  {
    id: 'ekiti-builder-profile',
    label: 'PUBLISHED PROFILE & TROPHY',
    asset: CREDENTIAL_AND_PRESS_MEDIA.ekitiBuilderProfile,
  },
  {
    id: 'agronigeria-highflyers',
    label: 'AGRONIGERIA SPECIAL EDITION · DEC 2021',
    asset: CREDENTIAL_AND_PRESS_MEDIA.agronigeriaHighflyers,
  },
  {
    id: 'am-agoro-plaque',
    label: 'A.M. AGORO · AWARD OF EXCELLENCE',
    asset: CREDENTIAL_AND_PRESS_MEDIA.amAgoroPlaque,
  },
  {
    id: 'role-model-awards',
    label: '23RD ANNIVERSARY ROLE MODEL AWARDS',
    asset: CREDENTIAL_AND_PRESS_MEDIA.roleModelAwards,
  },
  {
    id: 'harvard-cert',
    label: 'HARVARD BUSINESS SCHOOL · 2019',
    asset: CREDENTIAL_AND_PRESS_MEDIA.harvardCertificate,
  },
  {
    id: 'am-agoro-invitation',
    label: 'EDC PAN-ATLANTIC UNIVERSITY · 2021',
    asset: CREDENTIAL_AND_PRESS_MEDIA.amAgoroInvitation,
  },
  {
    id: 'profile-sheet',
    label: 'EXECUTIVE OVERVIEW SHEET',
    asset: CREDENTIAL_AND_PRESS_MEDIA.executiveProfileSheet,
  },
];

export function RecognitionPage() {
  const [selectedEra, setSelectedEra] = useState<AwardEra>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useDocumentMeta({
    title: 'Awards & Recognition',
    description:
      'More than 50 local and international awards, plaques, magazine covers, fellowships, and academic credentials honouring Prince Dr. Adetoyi Ezekiel Olabode.',
  });

  const filteredAwards =
    selectedEra === 'All'
      ? CHRONOLOGICAL_AWARDS
      : CHRONOLOGICAL_AWARDS.filter((a) => a.era === selectedEra);

  const archiveAssets = FEATURED_ARCHIVE_MEDIA.map((entry) => entry.asset);

  return (
    <div className="bg-[#F7F4EE]">
      <MonographHeader
        tone="midnight"
        kicker="AWARDS & RECOGNITION · 50+ HONOURS"
        title="Two Decades of Institutional & International Recognition"
        lead="Honoured across Nigerian agribusiness, enterprise growth, sub-national public administration, academic fellowships, and humanitarian leadership — documented chronologically without fabricated endorsements."
        meta="Nigeria 50 (2013) · Honorary Doctorate (2019) · AgroNigeria Highflyers (2021) · Ekiti Industrialist of the Year"
      >
        <CvDownloadButton variant="champagne" size="md" />
      </MonographHeader>

      {/* AUTHENTIC PRESS, AWARD PLAQUES & CREDENTIAL ARCHIVE GALLERY */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#FCFBF8] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <EditorialHeading
              index="01"
              kicker="VERIFIED VISUAL ARCHIVE"
              title="Award Plaques, Magazine Covers, Ceremonies & Official Credentials"
              description="Sixteen authenticated visual records spanning the 22 December 2026 Kayegbo Media Industrialist of the Year investiture, the 1 October 2026 Ekiti Builder Leadership Award, plaques, national press recognition, award ceremonies, keynote invitations, and Harvard Business School credentials. Select any item to inspect at full resolution."
            />

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
              {FEATURED_ARCHIVE_MEDIA.map((entry, idx) => (
                <figure
                  key={entry.id}
                  className="flex flex-col border border-[#0D1B2A]/12 bg-[#F7F4EE] p-4"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="group relative aspect-[4/3] w-full overflow-hidden bg-[#0D1B2A]"
                  >
                    <img
                      src={entry.asset.url ?? ''}
                      alt={entry.asset.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </button>
                  <figcaption className="flex items-baseline justify-between gap-4 pt-4 pb-1">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.16em] text-[#B59254]">
                        {entry.label}
                      </p>
                      <p className="mt-1 font-serif text-xl font-medium text-[#0D1B2A]">
                        {entry.asset.caption}
                      </p>
                      {entry.asset.credit && (
                        <p className="mt-0.5 text-xs text-[#59636E]">{entry.asset.credit}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="text-xs font-medium text-[#0D1B2A] underline decoration-[#B59254] underline-offset-4 hover:text-[#1E3A58] shrink-0"
                    >
                      Inspect
                    </button>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* LANDMARK DISTINCTIONS EDITORIAL LEDGER */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#F7F4EE] py-20 sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <EditorialHeading
                  index="02"
                  kicker="LANDMARK DISTINCTIONS"
                  title="Selected National & Global Highlights"
                />
                <div className="mt-10 border-t border-[#B59254]/60 pt-6">
                  <p className="font-serif text-6xl font-medium text-[#0D1B2A] tabular-nums">50+</p>
                  <p className="mt-2 text-sm font-semibold text-[#0D1B2A]">
                    Local & International Awards
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#59636E]">
                    Conferred across agribusiness excellence, corporate growth, academic faculties, and civic stewardship since 2007.
                  </p>
                </div>
              </div>

              <div className="divide-y divide-[#0D1B2A]/12 border-y border-[#0D1B2A]/12 lg:col-span-8">
                {LANDMARK_AWARDS.map((award) => (
                  <div
                    key={`${award.year}-${award.title}`}
                    className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline"
                  >
                    <div className="font-mono text-xs font-medium text-[#B59254] tabular-nums sm:col-span-2">
                      {award.year}
                    </div>
                    <div className="sm:col-span-10">
                      <h3 className="font-serif text-2xl font-medium text-[#0D1B2A]">
                        {award.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#59636E]">{award.issuer}</p>
                      {award.note && (
                        <p className="mt-2 text-sm leading-relaxed text-[#1F2730]">{award.note}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CHRONOLOGICAL ARCHIVE (2007–2026) */}
      <section className="bg-[#EFEAE0] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <EditorialHeading
                index="03"
                kicker="CHRONOLOGICAL REGISTER"
                title="Documented Honours & Fellowships (2007–2026)"
              />

              <div
                role="tablist"
                aria-label="Filter awards by era"
                className="flex flex-wrap gap-1 border border-[#0D1B2A]/12 bg-[#FCFBF8] p-1"
              >
                {ERA_TABS.map((era) => {
                  const selected = selectedEra === era;
                  return (
                    <button
                      key={era}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedEra(era)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                        selected
                          ? 'bg-[#0D1B2A] text-[#F7F4EE]'
                          : 'text-[#59636E] hover:bg-[#EFEAE0] hover:text-[#0D1B2A]'
                      }`}
                    >
                      {era}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-12 divide-y divide-[#0D1B2A]/12 border-y border-[#0D1B2A]/12 bg-[#FCFBF8]">
              {filteredAwards.map((item, idx) => (
                <div
                  key={`${item.year}-${item.title}-${idx}`}
                  className="grid grid-cols-1 gap-2 px-6 py-5 sm:px-8 md:grid-cols-12 md:items-baseline"
                >
                  <div className="font-mono text-xs font-medium text-[#B59254] tabular-nums md:col-span-2">
                    {item.year}
                  </div>
                  <div className="font-serif text-xl font-medium text-[#0D1B2A] md:col-span-5">
                    {item.title}
                  </div>
                  <div className="text-sm text-[#59636E] md:col-span-5">{item.issuer}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <EditorialLightbox
        items={lightboxIndex !== null ? archiveAssets : undefined}
        currentIndex={lightboxIndex ?? 0}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
        metaLabel="HONOURS & PRESS ARCHIVE"
        onClose={() => setLightboxIndex(null)}
      />
    </div>
  );
}
