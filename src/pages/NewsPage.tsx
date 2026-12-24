import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  NEWS_ARTICLES,
  NEWS_CATEGORIES,
  type NewsCategory,
} from '../data/news';
import type { MediaAsset } from '../data/media';
import {
  CvDownloadButton,
  EditorialHeading,
  EditorialLightbox,
  MonographHeader,
  Reveal,
} from '../components/EditorialPrimitives';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function NewsPage() {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>('All');
  const [lightboxState, setLightboxState] = useState<{
    items: MediaAsset[];
    index: number;
    label: string;
  } | null>(null);

  useDocumentMeta({
    title: 'News & Official Visitations',
    description:
      'Latest news, official visitations, facility tours, and award announcements from the Office of Prince Dr. Adetoyi Ezekiel Olabode — including Dr. Kayode Fayemi’s visit to Value Ingredients Ltd, Ado-Ekiti.',
  });

  const filteredArticles =
    selectedCategory === 'All'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((article) => article.category === selectedCategory);

  return (
    <div className="bg-[#F7F4EE]">
      <MonographHeader
        tone="midnight"
        kicker="NEWS, UPDATES & OFFICIAL VISITATIONS"
        title="Dispatches, Facility Tours & Recent Recognition"
        lead="A curated record of official visits, enterprise milestones, institutional engagements, and awards involving Prince Dr. Adetoyi Ezekiel Olabode and Value Ingredients Ltd."
        meta="Official Visits · Enterprise Updates · Awards & Honours"
      >
        <CvDownloadButton variant="champagne" size="md" />
        <Link
          to="/contact?type=media"
          className="inline-flex items-center gap-2 border-b border-[#D2B47C]/60 pb-1 text-xs font-semibold tracking-[0.08em] text-[#F7F4EE] hover:text-[#D2B47C]"
        >
          <span>MEDIA & PRESS ENQUIRIES</span>
          <ArrowRight className="h-3.5 w-3.5 text-[#D2B47C]" aria-hidden="true" />
        </Link>
      </MonographHeader>

      {/* FILTER BAR */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#FCFBF8]">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center sm:px-10">
          <p className="text-xs text-[#59636E]">
            Showing <span className="font-semibold text-[#0D1B2A] tabular-nums">{filteredArticles.length}</span>{' '}
            {filteredArticles.length === 1 ? 'dispatch' : 'dispatches'}
          </p>

          <div
            role="tablist"
            aria-label="Filter news and visitations by category"
            className="flex flex-wrap gap-1 border border-[#0D1B2A]/12 bg-[#F7F4EE] p-1"
          >
            {NEWS_CATEGORIES.map((category) => {
              const selected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selected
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
      </section>

      {/* ARTICLES */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1320px] space-y-20 px-6 sm:px-10">
          {filteredArticles.map((article, articleIdx) => {
            const gallery = article.gallery ?? [];
            const hasFullGallery = gallery.length > 1;

            return (
              <Reveal key={article.id}>
                <article
                  id={article.id}
                  className={`scroll-mt-24 ${
                    articleIdx > 0 ? 'border-t border-[#0D1B2A]/12 pt-16 sm:pt-20' : ''
                  }`}
                >
                  {/* Article Header */}
                  <div className="max-w-4xl">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#59636E]">
                      <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#B59254]">
                        {article.category.toUpperCase()}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.dateLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h2 className="mt-4 font-serif text-3xl leading-[1.12] font-medium text-[#0D1B2A] sm:text-5xl">
                      {article.title}
                    </h2>

                    <p className="mt-5 text-base leading-[1.85] text-[#59636E] sm:text-lg">
                      {article.summary}
                    </p>

                    {article.byline && (
                      <p className="mt-4 font-mono text-[11px] tracking-[0.12em] text-[#B59254]">
                        BY {article.byline.toUpperCase()}
                      </p>
                    )}
                  </div>

                  {/* Lead Image + Article Body */}
                  <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
                    <div className={article.leadImage ? 'lg:col-span-7' : 'lg:col-span-8'}>
                      <div className="space-y-5 border-t border-[#0D1B2A]/12 pt-8">
                        {article.paragraphs.map((paragraph, idx) => (
                          <p
                            key={idx}
                            className={
                              idx === 0
                                ? 'editorial-dropcap text-base leading-[1.9] text-[#1F2730] sm:text-[17px]'
                                : 'text-[15px] leading-[1.9] text-[#1F2730] sm:text-base'
                            }
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>

                      {article.attributedAddress && (
                        <blockquote className="mt-10 border border-[#0D1B2A]/12 border-l-2 border-l-[#B59254] bg-[#FCFBF8] p-6 sm:p-8">
                          <p className="font-mono text-[10px] tracking-[0.18em] text-[#B59254]">
                            {article.attributedAddress.kicker}
                          </p>
                          <h3 className="mt-2.5 font-serif text-2xl leading-[1.2] font-medium text-[#0D1B2A]">
                            {article.attributedAddress.heading}
                          </h3>
                          <p className="mt-2 text-xs text-[#59636E]">
                            <span className="font-semibold text-[#0D1B2A]">
                              {article.attributedAddress.speaker}
                            </span>{' '}
                            · {article.attributedAddress.role}
                          </p>
                          {article.attributedAddress.note && (
                            <p className="mt-1 text-xs italic text-[#59636E]">
                              {article.attributedAddress.note}
                            </p>
                          )}

                          <div className="mt-6 space-y-4 border-t border-[#0D1B2A]/10 pt-5 text-[15px] leading-[1.85] text-[#1F2730]">
                            {article.attributedAddress.paragraphs.map((para, idx) => (
                              <p key={idx}>{para}</p>
                            ))}
                            {article.attributedAddress.closing && (
                              <p className="pt-2 font-serif text-lg italic text-[#0D1B2A]">
                                {article.attributedAddress.closing}
                              </p>
                            )}
                          </div>
                        </blockquote>
                      )}

                      {article.externalLinks && article.externalLinks.length > 0 && (
                        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#0D1B2A]/12 pt-7">
                          {article.externalLinks.map((link, idx) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={
                                idx === 0
                                  ? 'inline-flex items-center gap-2 bg-[#0D1B2A] px-5 py-3 text-xs font-semibold tracking-[0.08em] text-[#F7F4EE] transition-colors hover:bg-[#1E3A58] whitespace-nowrap shrink-0'
                                  : 'inline-flex items-center gap-2 border border-[#0D1B2A]/20 bg-[#FCFBF8] px-5 py-3 text-xs font-semibold tracking-[0.08em] text-[#0D1B2A] transition-colors hover:border-[#B59254] hover:text-[#1E3A58] whitespace-nowrap shrink-0'
                              }
                            >
                              <span>{link.label.toUpperCase()}</span>
                              <ArrowUpRight
                                className={`h-3.5 w-3.5 ${
                                  idx === 0 ? 'text-[#D2B47C]' : 'text-[#B59254]'
                                }`}
                                aria-hidden="true"
                              />
                            </a>
                          ))}
                        </div>
                      )}

                      {article.relatedLinks && article.relatedLinks.length > 0 && (
                        <div
                          className={`${
                            article.externalLinks && article.externalLinks.length > 0
                              ? 'mt-6 pt-5'
                              : 'mt-10 border-t border-[#0D1B2A]/12 pt-7'
                          } flex flex-wrap items-center gap-8`}
                        >
                          {article.relatedLinks.map((link) => (
                            <Link
                              key={link.to}
                              to={link.to}
                              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] text-[#0D1B2A] transition-colors hover:text-[#B59254]"
                            >
                              <span>{link.label.toUpperCase()}</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 text-[#B59254]"
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Right Sidebar: Lead Photograph + Key Highlights */}
                    <div className={article.leadImage ? 'lg:col-span-5' : 'lg:col-span-4'}>
                      {article.leadImage && (
                        <figure className="border border-[#0D1B2A]/12 bg-[#FCFBF8] p-3 sm:p-4">
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxState({
                                items: gallery.length > 0 ? gallery : [article.leadImage!],
                                index: 0,
                                label: article.location.toUpperCase(),
                              })
                            }
                            className="group relative block aspect-[3/2] w-full overflow-hidden bg-[#0D1B2A]"
                          >
                            <img
                              src={article.leadImage.url ?? ''}
                              alt={article.leadImage.alt}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </button>
                          <figcaption className="flex items-baseline justify-between gap-4 pt-3.5 pb-1">
                            <p className="text-xs leading-relaxed text-[#59636E]">
                              {article.leadImage.caption}
                            </p>
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxState({
                                  items: gallery.length > 0 ? gallery : [article.leadImage!],
                                  index: 0,
                                  label: article.location.toUpperCase(),
                                })
                              }
                              className="text-xs font-medium text-[#0D1B2A] underline decoration-[#B59254] underline-offset-4 hover:text-[#1E3A58] shrink-0"
                            >
                              Inspect
                            </button>
                          </figcaption>
                        </figure>
                      )}

                      <dl
                        className={`${
                          article.leadImage ? 'mt-6' : ''
                        } divide-y divide-[#0D1B2A]/10 border border-[#0D1B2A]/12 bg-[#FCFBF8] px-6 py-2`}
                      >
                        {article.highlights.map((item) => (
                          <div key={item.label} className="py-4">
                            <dt className="font-mono text-[10px] tracking-[0.16em] text-[#B59254]">
                              {item.label.toUpperCase()}
                            </dt>
                            <dd className="mt-1.5 text-sm leading-relaxed text-[#1F2730]">
                              {item.detail}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  {/* Full Photo Gallery for Visitation / Investiture Articles */}
                  {hasFullGallery && (
                    <div className="mt-14 border-t border-[#0D1B2A]/12 pt-12">
                      <EditorialHeading
                        kicker={`PHOTO REPORT · ${gallery.length} PHOTOGRAPHS`}
                        title={article.galleryTitle ?? 'Photo Report'}
                        description="Select any photograph to view it at full resolution with next/previous navigation."
                      />

                      <div
                        className={`mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                          gallery.length === 3 || gallery.length === 5
                            ? 'lg:grid-cols-3'
                            : 'lg:grid-cols-4'
                        }`}
                      >
                        {gallery.map((asset, idx) => (
                          <figure
                            key={asset.url}
                            className="group border border-[#0D1B2A]/12 bg-[#FCFBF8] p-2.5"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxState({
                                  items: gallery,
                                  index: idx,
                                  label: article.title.toUpperCase(),
                                })
                              }
                              className="block aspect-[3/2] w-full overflow-hidden bg-[#0D1B2A]"
                            >
                              <img
                                src={asset.url ?? ''}
                                alt={asset.alt}
                                loading="lazy"
                                referrerPolicy="no-referrer"
                                className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                                  asset.fit === 'contain'
                                    ? 'object-contain'
                                    : 'object-cover object-top'
                                }`}
                              />
                            </button>
                            <figcaption className="pt-2.5 text-xs leading-snug text-[#59636E]">
                              {asset.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* CLOSING ENQUIRY STRIP */}
      <section className="border-t border-[#0D1B2A]/10 bg-[#EFEAE0] py-20 sm:py-24">
        <div className="mx-auto max-w-[920px] px-6 text-center sm:px-10">
          <Reveal>
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#B59254]">
              PRESS & OFFICIAL ENGAGEMENTS
            </p>
            <h2 className="mt-4 font-serif text-3xl font-medium text-[#0D1B2A] sm:text-5xl">
              Media Requests & Speaking Invitations
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-[1.85] text-[#59636E] sm:text-base">
              For interview requests, official visit coordination, or press materials regarding Prince Dr. Adetoyi Ezekiel Olabode and Value Ingredients Ltd, reach the Executive Office directly.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
              <Link
                to="/contact?type=media"
                className="inline-flex items-center gap-2.5 bg-[#0D1B2A] px-7 py-4 text-xs font-medium tracking-[0.1em] text-[#F7F4EE] transition-colors hover:bg-[#1E3A58] whitespace-nowrap shrink-0"
              >
                <span>CONTACT EXECUTIVE OFFICE</span>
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
