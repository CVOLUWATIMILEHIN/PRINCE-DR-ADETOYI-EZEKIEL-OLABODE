import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import { EXECUTIVE_IDENTITY } from '../data/profile';
import { CvDownloadButton } from './EditorialPrimitives';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Profile', to: '/about' },
  { label: 'Public Service', to: '/public-service' },
  { label: 'Enterprise', to: '/enterprise' },
  { label: 'Governance', to: '/governance' },
  { label: 'Honours', to: '/recognition' },
  { label: 'Publications', to: '/publications' },
  { label: 'Community', to: '/community' },
  { label: 'Contact', to: '/contact' },
];

export function Layout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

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
          <nav aria-label="Primary Navigation" className="hidden items-center gap-6 xl:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-[13px] font-medium tracking-[0.01em] transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#0D1B2A] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:bg-[#B59254]'
                      : 'text-[#59636E] hover:text-[#0D1B2A]'
                  }`
                }
              >
                {item.label}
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
      </header>

      {/* Mobile Executive Navigation Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
        >
          <div
            className="fixed inset-0 bg-[#0D1B2A]/65 backdrop-blur-[2px]"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 flex w-full max-w-sm flex-col bg-[#0D1B2A] text-[#F7F4EE] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F7F4EE]/10 px-7 py-5">
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#D2B47C]">
                EXECUTIVE DOSSIER
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#F7F4EE]/15 text-[#F7F4EE] hover:border-[#D2B47C] hover:text-[#D2B47C]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex-1 overflow-y-auto px-7 py-6">
              <ul>
                {NAV_ITEMS.map((item, idx) => (
                  <li key={item.to}>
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
                  </li>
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
          </div>
        </div>
      )}

      {/* Smooth Page Transition Wrapper */}
      <main id="main-content" className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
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
              <div className="mt-8">
                <CvDownloadButton variant="outlineLight" size="sm" />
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

          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#F7F4EE]/12 pt-8 text-xs text-[#F7F4EE]/50 sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} Prince Dr. Adetoyi Ezekiel Olabode. Official Executive Digital Identity.
            </p>
            <p>Lagos, Nigeria · References available on request</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
