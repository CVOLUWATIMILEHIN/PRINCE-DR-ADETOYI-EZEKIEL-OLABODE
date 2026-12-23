import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import {
  EXECUTIVE_IDENTITY,
  SITE_CREDITS,
  SOCIAL_LINKS,
  type SocialPlatform,
} from '../data/profile';
import { CvDownloadButton } from './EditorialPrimitives';

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
  }
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Profile', to: '/about' },
  { label: 'Public Service', to: '/public-service' },
  { label: 'Enterprise', to: '/enterprise' },
  { label: 'Governance', to: '/governance' },
  { label: 'Honours', to: '/recognition' },
  { label: 'Publications', to: '/publications' },
  { label: 'Community', to: '/community' },
  { label: 'News', to: '/news' },
  { label: 'Contact', to: '/contact' },
];

export function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const readingScaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    setDrawerOpen(false);
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F4EE] text-[#1F2730]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#0D1B2A] focus:px-4 focus:py-2 focus:text-xs focus:text-[#F7F4EE]"
      >
        Skip to main content
      </a>

      {/* Editorial Warm Ivory Top Navigation Bar */}
      <header className="sticky top-0 z-40 border-b border-[#0D1B2A]/10 bg-[#F7F4EE]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1380px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[78px]">
          {/* Zone 1: Editorial Serif Wordmark */}
          <Link
            to="/"
            className="font-serif text-[17px] font-semibold tracking-[0.02em] text-[#0D1B2A] transition-colors hover:text-[#1E3A58] whitespace-nowrap shrink-0 sm:text-[19px]"
          >
            <span className="hidden 2xl:inline">Prince Dr. Adetoyi Ezekiel Olabode</span>
            <span className="inline 2xl:hidden">Prince Dr. Adetoyi E. Olabode</span>
          </Link>

          {/* Zone 2: Refined Single-Line Typography Links */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-4 2xl:gap-5 xl:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#0D1B2A]' : 'text-[#59636E] hover:text-[#0D1B2A]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ type: 'spring', stiffness: 360, damping: 34 }}
                        className="absolute right-0 bottom-0 left-0 h-px bg-[#B59254]"
                        aria-hidden="true"
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:block">
              <CvDownloadButton variant="midnight" size="sm" label="Executive CV" />
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-[#0D1B2A]/20 text-[#0D1B2A] transition-colors hover:bg-[#EFEAE0] xl:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Subtle Champagne Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: readingScaleX }}
          className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-[#B59254]"
        />
      </header>

      {/* Mobile Executive Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div
            className="fixed inset-0 z-50 xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed inset-0 bg-[#0D1B2A]/65 backdrop-blur-[2px]"
              onClick={() => setDrawerOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-0 right-0 bottom-0 flex w-full max-w-sm flex-col bg-[#0D1B2A] text-[#F7F4EE] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#F7F4EE]/10 px-7 py-5">
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#D2B47C]">
                  EXECUTIVE DOSSIER
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#F7F4EE]/15 text-[#F7F4EE] transition-colors hover:border-[#D2B47C] hover:text-[#D2B47C]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="flex-1 overflow-y-auto px-7 py-6">
                <ul>
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.li
                      key={item.to}
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.32,
                        delay: 0.05 + idx * 0.03,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                          `flex items-baseline justify-between border-b border-[#F7F4EE]/10 py-3.5 transition-colors ${
                            isActive ? 'text-[#D2B47C]' : 'text-[#F7F4EE]/80 hover:text-[#F7F4EE]'
                          }`
                        }
                      >
                        <span className="font-serif text-2xl font-medium">{item.label}</span>
                        <span className="font-mono text-[11px] opacity-60">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="border-t border-[#F7F4EE]/10 bg-[#091420] px-7 py-6">
                <CvDownloadButton variant="champagne" size="md" className="w-full" />
                <div className="mt-5 space-y-1.5 text-xs text-[#F7F4EE]/65">
                  <p>{EXECUTIVE_IDENTITY.location}</p>
                  <p>{EXECUTIVE_IDENTITY.email}</p>
                  <p className="tabular-nums">{EXECUTIVE_IDENTITY.phone}</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Smooth Page Transition Wrapper */}
      <main id="main-content" className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>

      {/* Editorial Midnight Navy Footer */}
      <footer className="border-t border-[#B59254]/30 bg-[#0D1B2A] text-[#F7F4EE]">
        <div className="mx-auto max-w-[1320px] px-6 py-20 sm:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[#D2B47C]">
                {EXECUTIVE_IDENTITY.designationLine}
              </p>
              <p className="mt-3 font-serif text-3xl font-medium text-[#F7F4EE]">
                Prince Dr. Adetoyi Ezekiel Olabode
              </p>
              <p className="mt-4 max-w-md text-sm leading-[1.8] text-[#F7F4EE]/70">
                {EXECUTIVE_IDENTITY.supportingStatement}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <CvDownloadButton variant="outlineLight" size="sm" />

                <nav aria-label="Official social media profiles" className="flex items-center gap-2.5">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${EXECUTIVE_IDENTITY.fullName} on ${item.label}`}
                      title={item.label}
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#F7F4EE]/20 bg-[#F7F4EE]/[0.03] text-[#F7F4EE]/80 transition-colors duration-200 hover:border-[#D2B47C] hover:bg-[#D2B47C]/10 hover:text-[#D2B47C]"
                    >
                      <SocialIcon platform={item.id} />
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            <div className="lg:col-span-2">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#D2B47C]">DOSSIER</p>
              <ul className="mt-5 space-y-3 text-sm text-[#F7F4EE]/75">
                <li>
                  <Link to="/" className="transition-colors hover:text-[#F7F4EE]">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="transition-colors hover:text-[#F7F4EE]">
                    Executive Profile
                  </Link>
                </li>
                <li>
                  <Link to="/public-service" className="transition-colors hover:text-[#F7F4EE]">
                    Public Service
                  </Link>
                </li>
                <li>
                  <Link to="/enterprise" className="transition-colors hover:text-[#F7F4EE]">
                    Enterprise Leadership
                  </Link>
                </li>
                <li>
                  <Link to="/governance" className="transition-colors hover:text-[#F7F4EE]">
                    Governance & Boards
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#D2B47C]">ARCHIVE</p>
              <ul className="mt-5 space-y-3 text-sm text-[#F7F4EE]/75">
                <li>
                  <Link to="/recognition" className="transition-colors hover:text-[#F7F4EE]">
                    Awards & Honours
                  </Link>
                </li>
                <li>
                  <Link to="/publications" className="transition-colors hover:text-[#F7F4EE]">
                    Publications
                  </Link>
                </li>
                <li>
                  <Link to="/community" className="transition-colors hover:text-[#F7F4EE]">
                    Community Impact
                  </Link>
                </li>
                <li>
                  <Link to="/news" className="transition-colors hover:text-[#F7F4EE]">
                    News & Visitations
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="transition-colors hover:text-[#F7F4EE]">
                    Executive Enquiries
                  </Link>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#D2B47C]">
                EXECUTIVE OFFICE
              </p>
              <dl className="mt-5 space-y-3 text-sm text-[#F7F4EE]/75">
                <div>
                  <dt className="text-[11px] text-[#F7F4EE]/45">Location</dt>
                  <dd className="mt-0.5 text-[#F7F4EE]">{EXECUTIVE_IDENTITY.location}</dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#F7F4EE]/45">Email</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${EXECUTIVE_IDENTITY.email}`}
                      className="text-[#F7F4EE] transition-colors hover:text-[#D2B47C]"
                    >
                      {EXECUTIVE_IDENTITY.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#F7F4EE]/45">Telephone</dt>
                  <dd className="mt-0.5 tabular-nums">
                    <a
                      href={EXECUTIVE_IDENTITY.phoneHref}
                      className="text-[#F7F4EE] transition-colors hover:text-[#D2B47C]"
                    >
                      {EXECUTIVE_IDENTITY.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-[#F7F4EE]/45">Enterprise</dt>
                  <dd className="mt-0.5">
                    <a
                      href={EXECUTIVE_IDENTITY.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#F7F4EE] transition-colors hover:text-[#D2B47C]"
                    >
                      {EXECUTIVE_IDENTITY.website}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-[#F7F4EE]/12 pt-8 text-xs text-[#F7F4EE]/55 md:flex-row md:items-center">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
              <p>
                &copy; {new Date().getFullYear()} Prince Dr. Adetoyi Ezekiel Olabode. Official Executive Digital Identity.
              </p>
              <span className="hidden text-[#F7F4EE]/25 sm:inline" aria-hidden="true">
                ·
              </span>
              <p>Lagos, Nigeria · References available on request</p>
            </div>

            <a
              href={SITE_CREDITS.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                SITE_CREDITS.brandName
                  ? `${SITE_CREDITS.label} ${SITE_CREDITS.brandName} — visit portfolio`
                  : `${SITE_CREDITS.label} — visit developer portfolio`
              }
              className="group inline-flex min-h-[40px] items-center gap-2 border border-[#F7F4EE]/20 bg-[#F7F4EE]/[0.03] px-4 py-2 text-xs font-medium tracking-[0.06em] text-[#F7F4EE]/85 transition-all duration-200 hover:border-[#D2B47C] hover:bg-[#D2B47C]/10 hover:text-[#F7F4EE] whitespace-nowrap shrink-0"
            >
              <span>{SITE_CREDITS.label}</span>
              {SITE_CREDITS.brandName && (
                <span className="font-serif text-sm font-semibold tracking-normal text-[#D2B47C]">
                  {SITE_CREDITS.brandName}
                </span>
              )}
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#D2B47C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
