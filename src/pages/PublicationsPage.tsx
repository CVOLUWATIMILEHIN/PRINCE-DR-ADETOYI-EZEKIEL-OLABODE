import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PUBLICATIONS } from '../data/profile';
import {
  CREDENTIAL_AND_PRESS_MEDIA,
  EVENTS_CONFERENCES_MEDIA,
  PUBLICATION_MEDIA,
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

const SPEAKING_AND_MEDIA_ARCHIVE: MediaAsset[] = [
  CREDENTIAL_AND_PRESS_MEDIA.amAgoroInvitation,
  PUBLIC_SERVICE_MEDIA.policyRadioInterview,
  EVENTS_CONFERENCES_MEDIA.livestockTownhallPortrait,
];

export function PublicationsPage() {
  const [lightboxState, setLightboxState] = useState<{
    items: MediaAsset[];
    index: number;
    label: string;
  } | null>(null);

  useDocumentMeta({
    title: 'Publications & Thought Leadership',
    description:
      'Authored books including Mergers & Acquisitions Made Easy: A Personal Experience (2026, on Amazon) and The Entrepreneur (2019), plus Lagos Business School speaking, media broadcasts, and TEEP mentorship.',
  });

  return (
    <div className="bg-[#F7F4EE]">
      <MonographHeader
        kicker="PUBLICATIONS & THOUGHT LEADERSHIP"
        title="Authored Works, Executive Lectures & Mentorship"
        lead="Distilling real-sector entrepreneurial lessons, cross-border foreign direct investment experience, and agribusiness leadership into published monographs and executive teaching."
        meta="Published Author · Lagos Business School Resource Person · Tony Elumelu Foundation Mentor"
      >
        <Link
          to="/contact?type=speaking"
          className="inline-flex items-center gap-2.5 bg-[#0D1B2A] px-6 py-3.5 text-xs font-medium tracking-[0.08em] text-[#F7F4EE] transition-colors hover:bg-[#1E3A58]"
        >
          <span>INVITE FOR SPEAKING OR LECTURE</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#D2B47C]" aria-hidden="true" />
        </Link>
        <CvDownloadButton variant="outlineDark" size="md" />
      </MonographHeader>

      {/* EDITORIAL BOOK PRESENTATION */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#FCFBF8] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <EditorialHeading
              index="01"
              kicker="AUTHORED VOLUMES"
              title="Published Books"
            />

            <div className="mt-14 divide-y divide-[#0D1B2A]/12 border-y border-[#0D1B2A]/12">
              {PUBLICATIONS.map((book) => {
                const cover = PUBLICATION_MEDIA[book.id];
                return (
                  <article
                    key={book.id}
                    className="grid grid-cols-1 gap-10 py-14 lg:grid-cols-12 lg:items-center"
                  >
                    <div className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:max-w-none">
                      {cover?.url ? (
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxState({
                              items: [cover],
                              index: 0,
                              label: 'PUBLISHED WORK',
                            })
                          }
                          className="group block w-full overflow-hidden border border-[#0D1B2A]/15 bg-[#0D1B2A] p-2"
                        >
                          <img
                            src={cover.url}
                            alt={cover.alt}
                            referrerPolicy="no-referrer"
                            className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          />
                        </button>
                      ) : (
                        <div className="relative flex aspect-[3/4] flex-col justify-between border border-[#B59254]/45 bg-[#0D1B2A] p-8 text-[#F7F4EE]">
                          <div
                            className="pointer-events-none absolute top-0 bottom-0 left-5 w-px bg-[#B59254]/35"
                            aria-hidden="true"
                          />
                          <div className="pl-4">
                            <p className="font-mono text-[10px] tracking-[0.18em] text-[#D2B47C]">
                              {book.year} EDITION
                            </p>
                          </div>
                          <div className="my-auto pl-4">
                            <div className="h-px w-10 bg-[#B59254]" aria-hidden="true" />
                            <h3 className="mt-5 font-serif text-3xl font-medium leading-tight text-[#F7F4EE]">
                              {book.title}
                            </h3>
                            {book.subtitle && (
                              <p className="mt-2 font-serif text-base text-[#D2B47C] italic">
                                {book.subtitle}
                              </p>
                            )}
                          </div>
                          <div className="border-t border-[#F7F4EE]/15 pt-4 pl-4">
                            <p className="text-[11px] tracking-[0.08em] text-[#F7F4EE]/85">
                              OLABODE ADETOYI
                            </p>
                            <p className="mt-1 font-mono text-[10px] text-[#F7F4EE]/45">
                              Book Cover Placeholder
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-8 lg:pl-8">
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#B59254] tabular-nums">
                        <span>PUBLISHED {book.year}</span>
                        <span>·</span>
                        <span>{book.availability.toUpperCase()}</span>
                      </div>

                      <h3 className="mt-4 font-serif text-3xl font-medium text-[#0D1B2A] sm:text-5xl">
                        {book.title}
                        {book.subtitle ? `: ${book.subtitle}` : ''}
                      </h3>

                      {book.recognition && (
                        <p className="mt-3 font-serif text-lg text-[#B59254] italic">
                          {book.recognition}
                        </p>
                      )}

                      <p className="mt-6 max-w-2xl text-base leading-[1.9] text-[#1F2730]">
                        {book.description}
                      </p>

                      <div className="mt-8 flex flex-wrap items-center gap-5">
                        {book.amazonUrlPlaceholder && (
                          <a
                            href={book.amazonUrlPlaceholder}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 bg-[#0D1B2A] px-6 py-3.5 text-xs font-medium tracking-[0.08em] text-[#F7F4EE] transition-colors hover:bg-[#1E3A58]"
                          >
                            <span>PURCHASE ON AMAZON</span>
                            <ArrowUpRight className="h-4 w-4 text-[#D2B47C]" aria-hidden="true" />
                          </a>
                        )}
                        <Link
                          to="/contact?type=speaking"
                          className="inline-flex items-center gap-2 border-b border-[#B59254] pb-1 text-xs font-semibold tracking-[0.08em] text-[#0D1B2A] hover:text-[#1E3A58]"
                        >
                          <span>BULK & INSTITUTIONAL COPIES</span>
                          <ArrowRight className="h-3.5 w-3.5 text-[#B59254]" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SPEAKING, TEACHING, BROADCASTS & MENTORSHIP PROFILE */}
      <section className="bg-[#EFEAE0] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <EditorialHeading
                  index="02"
                  kicker="TEACHING & MENTORSHIP"
                  title="Executive Speaker & Resource Person"
                  description="Keynote lectures, media policy broadcasts, and executive mentorship across Nigeria’s premier business institutions."
                />
              </div>

              <div className="divide-y divide-[#0D1B2A]/12 border-y border-[#0D1B2A]/12 lg:col-span-8">
                <div className="py-7">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#B59254]">
                    PAN-ATLANTIC UNIVERSITY
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#0D1B2A]">
                    Lagos Business School & EDC — Resource Person & Keynote Speaker
                  </h3>
                  <p className="mt-2 text-sm leading-[1.85] text-[#59636E]">
                    Regularly invited to engage executive cohorts and Enterprise Development Centre (Pan-Atlantic University) founders on scaling indigenous enterprises, building NAFDAC-certified brands, agrotech innovation, and executing multinational mergers and acquisitions.
                  </p>
                </div>

                <div className="py-7">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#B59254]">
                    AFRICAN ENTREPRENEURSHIP
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#0D1B2A]">
                    Tony Elumelu Foundation Entrepreneurship Programme (TEEP)
                  </h3>
                  <p className="mt-2 text-sm leading-[1.85] text-[#59636E]">
                    Mentor guiding emerging African entrepreneurs, young CEOs, and SME founders on corporate governance, investor readiness, and operational execution.
                  </p>
                </div>

                <div className="py-7">
                  <p className="font-mono text-[11px] tracking-[0.14em] text-[#B59254]">
                    ACADEMIC & YOUTH OUTREACH
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#0D1B2A]">
                    South-West Nigerian Universities, Town Halls & Policy Broadcasts
                  </h3>
                  <p className="mt-2 text-sm leading-[1.85] text-[#59636E]">
                    Invited speaker to agricultural and animal science students across Nigerian universities, livestock stakeholder forums, and public policy media engagements.
                  </p>
                </div>
              </div>
            </div>

            {/* AUTHENTIC SPEAKING & MEDIA EVIDENCE STRIP */}
            <div className="mt-16 border-t border-[#0D1B2A]/12 pt-12">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#B59254]">
                SPEAKING, KEYNOTE & MEDIA ARCHIVE
              </p>
              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
                {SPEAKING_AND_MEDIA_ARCHIVE.map((asset, idx) => (
                  <figure
                    key={asset.url}
                    className="group flex flex-col border border-[#0D1B2A]/12 bg-[#FCFBF8] p-3"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState({
                          items: SPEAKING_AND_MEDIA_ARCHIVE,
                          index: idx,
                          label: 'SPEAKING & THOUGHT LEADERSHIP',
                        })
                      }
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D1B2A]"
                    >
                      <img
                        src={asset.url ?? ''}
                        alt={asset.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                          idx === 0 ? 'object-contain' : 'object-cover object-top'
                        }`}
                      />
                    </button>
                    <figcaption className="pt-3.5 pb-1">
                      <p className="font-serif text-lg font-medium text-[#0D1B2A]">
                        {asset.caption}
                      </p>
                      {asset.credit && (
                        <p className="mt-1 text-xs text-[#59636E]">{asset.credit}</p>
                      )}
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
