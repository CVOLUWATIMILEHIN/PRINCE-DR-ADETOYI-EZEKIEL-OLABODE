import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  COMMUNITY_IMPACT_MEDIA,
  EXECUTIVE_PORTRAITS,
  PUBLIC_SERVICE_MEDIA,
  type MediaAsset,
} from '../data/media';
import { AnimatedCounter } from '../components/AnimatedCounter';
import {
  CvDownloadButton,
  EditorialHeading,
  EditorialLightbox,
  MonographHeader,
  Reveal,
} from '../components/EditorialPrimitives';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

const IMPACT_CHAPTERS = [
  {
    index: '01',
    kicker: 'EDUCATION AS A ROUTE OUT OF POVERTY',
    title: 'Annual Tertiary Education Bursary Programme',
    metric: '1,500+ Students Annually · Since 2014',
    prose:
      'Since 2014, Prince Dr. Adetoyi Ezekiel Olabode has personally introduced and sustained annual tertiary education bursary awards for indigenes of the Ekiti North Federal Constituency. Reaching more than 1,500 tertiary students each year, the programme reflects an enduring conviction that higher education remains the most reliable pathway to generational mobility.',
  },
  {
    index: '02',
    kicker: 'FOUNDER & SME CAPACITY BUILDING',
    title: 'Tony Elumelu Foundation & Young CEO Mentorship',
    metric: 'TEEP Mentor · Lagos Business School Resource Person',
    prose:
      'Through the Tony Elumelu Foundation Entrepreneurship Programme (TEEP) and Lagos Business School (Pan-Atlantic University), he mentors young CEOs, start-up founders, and SME leaders on building ethical, investor-ready enterprises capable of scaling beyond founder dependency.',
  },
  {
    index: '03',
    kicker: 'ELEVATING THE ANIMAL SCIENCE PROFESSION',
    title: 'Graduate Cash Awards & Institutional Support',
    metric: 'University of Ibadan · University of Ilorin · NIAS · ASAN',
    prose:
      'Instituted annual cash awards celebrating outstanding animal science graduates at the Universities of Ibadan and Ilorin. Within private enterprise, he recruited and mentored registered animal scientists while contributing morally, spiritually, and financially to the Nigerian Institute of Animal Science (NIAS) and the Animal Science Association of Nigeria (ASAN).',
  },
  {
    index: '04',
    kicker: 'INCLUSIVE RURAL PROSPERITY',
    title: 'Women in Agriculture',
    metric: 'Ekiti State Agribusiness Inclusion',
    prose:
      'Worked directly with women in agriculture during his cabinet tenure in Ekiti State to strengthen gender inclusion across commercial farming, input access, and agro-processing value chains.',
  },
  {
    index: '05',
    kicker: 'NEXT-GENERATION COMMERCIAL FARMERS',
    title: 'Agricultural Student Outreach & Youth Training',
    metric: '300+ Youths Trained · YEASA · IITA · IFAD · AFRICARISE · ABUAD',
    prose:
      'Regularly addresses agricultural students across South-West Nigerian universities, inspiring graduates to embrace agribusiness as an industrial career. In Ekiti State, he partnered with YEASA, IITA, IFAD, AFRICARISE, and ABUAD to train over 300 young people in modern commercial agriculture.',
  },
];

const COMMUNITY_FIELD_ARCHIVE: MediaAsset[] = [
  COMMUNITY_IMPACT_MEDIA.womenFarmersOutreach,
  COMMUNITY_IMPACT_MEDIA.stakeholderDialogue,
  COMMUNITY_IMPACT_MEDIA.communityFellowship,
  PUBLIC_SERVICE_MEDIA.ceremonialPlanting,
];

export function CommunityPage() {
  const [lightboxState, setLightboxState] = useState<{
    items: MediaAsset[];
    index: number;
    label: string;
  } | null>(null);

  useDocumentMeta({
    title: 'Community Impact & Philanthropy',
    description:
      'Human-centred philanthropy of Prince Dr. Adetoyi Ezekiel Olabode: 1,500+ annual tertiary bursaries since 2014, TEEP mentorship, animal science graduate awards, and women in agriculture.',
  });

  return (
    <div className="bg-[#F7F4EE]">
      <MonographHeader
        kicker="COMMUNITY IMPACT & PHILANTHROPY"
        title="Sustained Investment in People, Education & Rural Inclusion"
        lead="Philanthropy and mentorship grounded in measurable continuity — supporting tertiary scholars, agricultural youths, registered animal scientists, and women across Nigeria."
        meta="1,500+ Annual Bursary Recipients · Established 2014 · TEEP Mentor · NIAS & ASAN Patronage"
      >
        <CvDownloadButton variant="midnight" size="md" />
      </MonographHeader>

      {/* HUMAN-CENTRED OPENING ESSAY & IMPACT FIGURES */}
      <section className="bg-[#0D1B2A] py-20 text-[#F7F4EE] sm:py-24">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-4">
                <figure className="border border-[#F7F4EE]/15 bg-[#132539] p-3">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        items: [EXECUTIVE_PORTRAITS.leadershipSeated],
                        index: 0,
                        label: 'COMMUNITY LEADERSHIP',
                      })
                    }
                    className="block w-full overflow-hidden bg-[#0D1B2A]"
                  >
                    <img
                      src={EXECUTIVE_PORTRAITS.leadershipSeated.url ?? ''}
                      alt={EXECUTIVE_PORTRAITS.leadershipSeated.alt}
                      referrerPolicy="no-referrer"
                      className="aspect-[3/4] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                    />
                  </button>
                </figure>
              </div>

              <div className="lg:col-span-8 lg:pl-8">
                <p className="font-mono text-[11px] tracking-[0.18em] text-[#D2B47C]">
                  STEWARDSHIP BEYOND ENTERPRISE
                </p>
                <blockquote className="mt-5 font-serif text-3xl leading-[1.3] font-normal text-[#F7F4EE] italic sm:text-4xl">
                  “Education and practical mentorship remain the most enduring instruments for lifting communities out of poverty and preparing the next generation of African enterprise leaders.”
                </blockquote>

                <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#F7F4EE]/15 pt-10 sm:grid-cols-3">
                  <div>
                    <p className="font-serif text-5xl font-medium text-[#D2B47C]">
                      <AnimatedCounter target={1500} suffix="+" />
                    </p>
                    <p className="mt-2 text-xs font-semibold tracking-wide text-[#F7F4EE]">
                      Tertiary Students Annually
                    </p>
                    <p className="mt-1 text-xs text-[#F7F4EE]/60">
                      Ekiti North Federal Constituency bursaries since 2014
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-5xl font-medium text-[#D2B47C]">
                      <AnimatedCounter target={300} suffix="+" />
                    </p>
                    <p className="mt-2 text-xs font-semibold tracking-wide text-[#F7F4EE]">
                      Youths Trained in Agribusiness
                    </p>
                    <p className="mt-1 text-xs text-[#F7F4EE]/60">
                      YEASA · IITA · IFAD · AFRICARISE · ABUAD
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-5xl font-medium text-[#D2B47C] tabular-nums">
                      2014
                    </p>
                    <p className="mt-2 text-xs font-semibold tracking-wide text-[#F7F4EE]">
                      Continuous Annual Bursary
                    </p>
                    <p className="mt-1 text-xs text-[#F7F4EE]/60">
                      Over a decade of uninterrupted scholar support
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FIVE NARRATIVE CHAPTERS */}
      <section className="border-b border-[#0D1B2A]/10 bg-[#FCFBF8] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <EditorialHeading
              index="01"
              kicker="PILLARS OF SOCIAL IMPACT"
              title="Enduring Commitment to Human Capital"
            />

            <div className="mt-14 divide-y divide-[#0D1B2A]/12 border-y border-[#0D1B2A]/12">
              {IMPACT_CHAPTERS.map((chapter) => (
                <article
                  key={chapter.index}
                  className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <p className="font-mono text-[11px] tracking-[0.14em] text-[#B59254]">
                      {chapter.index} · {chapter.kicker}
                    </p>
                    <h3 className="mt-3 font-serif text-3xl font-medium text-[#0D1B2A]">
                      {chapter.title}
                    </h3>
                    <p className="mt-2 font-mono text-xs text-[#59636E]">{chapter.metric}</p>
                  </div>
                  <div className="lg:col-span-7 lg:pl-8">
                    <p className="max-w-2xl text-base leading-[1.9] text-[#1F2730]">
                      {chapter.prose}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* AUTHENTIC COMMUNITY & GRASSROOTS FIELD ENGAGEMENT ARCHIVE */}
      <section className="bg-[#EFEAE0] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
          <Reveal>
            <EditorialHeading
              index="02"
              kicker="COMMUNITY & GRASSROOTS PRESENCE"
              title="Direct Engagement with Farmers, Communities & Civic Leaders"
              description="Authentic photographs documenting direct engagement alongside women farmers, community elders, and local stakeholders."
            />

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
              {COMMUNITY_FIELD_ARCHIVE.map((asset, idx) => (
                <figure
                  key={asset.url}
                  className="group flex flex-col border border-[#0D1B2A]/12 bg-[#FCFBF8] p-3"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState({
                        items: COMMUNITY_FIELD_ARCHIVE,
                        index: idx,
                        label: 'COMMUNITY & RURAL INCLUSION',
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
                  <figcaption className="pt-3.5 pb-1">
                    <p className="font-serif text-xl font-medium text-[#0D1B2A]">
                      {asset.caption}
                    </p>
                    {asset.credit && (
                      <p className="mt-0.5 text-xs text-[#59636E]">{asset.credit}</p>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-[#0D1B2A]/12 bg-[#FCFBF8] p-8 sm:flex-row sm:items-center sm:p-12">
              <div>
                <h3 className="font-serif text-3xl font-medium text-[#0D1B2A]">
                  Academic, Youth & Philanthropic Collaboration
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#59636E]">
                  Connect with Prince Dr. Adetoyi’s office regarding mentorship forums, agricultural student lectures, or educational partnerships.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 bg-[#0D1B2A] px-6 py-3.5 text-xs font-medium tracking-[0.08em] text-[#F7F4EE] transition-colors hover:bg-[#1E3A58] whitespace-nowrap shrink-0"
              >
                <span>CONTACT EXECUTIVE OFFICE</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D2B47C]" aria-hidden="true" />
              </Link>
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
