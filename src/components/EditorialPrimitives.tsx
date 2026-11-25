import { useEffect, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { OFFICIAL_CV, type MediaAsset } from '../data/media';

const EASE_EDITORIAL: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface EditorialHeadingProps {
  index?: string;
  kicker: string;
  title: string;
  description?: string;
  light?: boolean;
  align?: 'left' | 'center';
}

export function EditorialHeading({
  index,
  kicker,
  title,
  description,
  light = false,
  align = 'left',
}: EditorialHeadingProps) {
  const centered = align === 'center';
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <div
        className={`flex items-center gap-3 text-[11px] font-medium tracking-[0.18em] ${
          centered ? 'justify-center' : ''
        } ${light ? 'text-[#D2B47C]' : 'text-[#B59254]'}`}
      >
        {index && <span className="font-mono">{index}</span>}
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="h-px w-8 origin-left bg-[#B59254]/75"
          aria-hidden="true"
        />
        <span>{kicker}</span>
      </div>
      <h2
        className={`mt-4 font-serif text-3xl font-medium tracking-[-0.01em] sm:text-5xl sm:leading-[1.1] ${
          light ? 'text-[#F7F4EE]' : 'text-[#0D1B2A]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-[15px] leading-[1.8] sm:text-base ${
            light ? 'text-[#F7F4EE]/75' : 'text-[#59636E]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

interface CvDownloadButtonProps {
  variant?: 'midnight' | 'champagne' | 'outlineDark' | 'outlineLight' | 'text';
  size?: 'sm' | 'md';
  label?: string;
  className?: string;
}

export function CvDownloadButton({
  variant = 'midnight',
  size = 'md',
  label = OFFICIAL_CV.label,
  className = '',
}: CvDownloadButtonProps) {
  const styles: Record<NonNullable<CvDownloadButtonProps['variant']>, string> = {
    midnight:
      'bg-[#0D1B2A] text-[#F7F4EE] border border-[#0D1B2A] hover:bg-[#1E3A58] hover:border-[#1E3A58]',
    champagne:
      'bg-[#B59254] text-[#0D1B2A] border border-[#B59254] hover:bg-[#D2B47C] hover:border-[#D2B47C]',
    outlineDark:
      'bg-transparent text-[#0D1B2A] border border-[#0D1B2A]/30 hover:border-[#0D1B2A] hover:bg-[#0D1B2A] hover:text-[#F7F4EE]',
    outlineLight:
      'bg-transparent text-[#F7F4EE] border border-[#F7F4EE]/30 hover:border-[#D2B47C] hover:text-[#D2B47C]',
    text: 'bg-transparent text-[#0D1B2A] border-b border-[#B59254] pb-1 px-0 hover:text-[#1E3A58]',
  };

  const sizes =
    variant === 'text'
      ? 'text-xs tracking-[0.06em]'
      : size === 'sm'
      ? 'px-4 py-2 text-xs tracking-[0.04em]'
      : 'px-6 py-3.5 text-xs tracking-[0.08em]';

  return (
    <a
      href={OFFICIAL_CV.href}
      download={OFFICIAL_CV.filename}
      type="application/pdf"
      className={`inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200 whitespace-nowrap shrink-0 ${styles[variant]} ${sizes} ${className}`}
    >
      <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface MonographHeaderProps {
  kicker: string;
  title: string;
  lead: string;
  meta?: string;
  tone?: 'ivory' | 'midnight';
  children?: ReactNode;
}

export function MonographHeader({
  kicker,
  title,
  lead,
  meta,
  tone = 'ivory',
  children,
}: MonographHeaderProps) {
  const isDark = tone === 'midnight';
  return (
    <section
      className={`border-b ${
        isDark
          ? 'border-[#F7F4EE]/12 bg-[#0D1B2A] text-[#F7F4EE]'
          : 'border-[#0D1B2A]/10 bg-[#F7F4EE] text-[#0D1B2A]'
      }`}
    >
      <div className="mx-auto max-w-[1320px] px-6 pt-16 pb-16 sm:px-10 sm:pt-24 sm:pb-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              className={`flex items-center gap-3 text-[11px] font-medium tracking-[0.18em] ${
                isDark ? 'text-[#D2B47C]' : 'text-[#B59254]'
              }`}
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
                className="h-px w-10 origin-left bg-[#B59254]"
                aria-hidden="true"
              />
              <span>{kicker}</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_EDITORIAL }}
              className={`mt-5 font-serif text-4xl font-medium tracking-[-0.015em] sm:text-6xl sm:leading-[1.06] ${
                isDark ? 'text-[#F7F4EE]' : 'text-[#0D1B2A]'
              }`}
            >
              {title}
            </motion.h1>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: EASE_EDITORIAL }}
            className="lg:col-span-4 lg:pb-1"
          >
            <p
              className={`text-sm leading-[1.85] sm:text-[15px] ${
                isDark ? 'text-[#F7F4EE]/75' : 'text-[#59636E]'
              }`}
            >
              {lead}
            </p>
            {meta && (
              <p
                className={`mt-4 font-mono text-[11px] tracking-wide ${
                  isDark ? 'text-[#D2B47C]/85' : 'text-[#B59254]'
                }`}
              >
                {meta}
              </p>
            )}
          </motion.div>
        </div>
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25, ease: EASE_EDITORIAL }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}

interface EditorialLightboxProps {
  asset?: MediaAsset | null;
  items?: MediaAsset[];
  currentIndex?: number;
  onNavigate?: (nextIndex: number) => void;
  metaLabel?: string;
  onClose: () => void;
}

export function EditorialLightbox({
  asset,
  items,
  currentIndex = 0,
  onNavigate,
  metaLabel,
  onClose,
}: EditorialLightboxProps) {
  const isCollection = Boolean(items && items.length > 0 && onNavigate);
  const activeAsset = isCollection && items ? items[currentIndex] : asset;

  useEffect(() => {
    if (!activeAsset) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (isCollection && items && onNavigate) {
        if (e.key === 'ArrowRight') {
          onNavigate((currentIndex + 1) % items.length);
        } else if (e.key === 'ArrowLeft') {
          onNavigate((currentIndex - 1 + items.length) % items.length);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeAsset, isCollection, items, currentIndex, onNavigate, onClose]);

  const handlePrev = () => {
    if (isCollection && items && onNavigate) {
      onNavigate((currentIndex - 1 + items.length) % items.length);
    }
  };

  const handleNext = () => {
    if (isCollection && items && onNavigate) {
      onNavigate((currentIndex + 1) % items.length);
    }
  };

  return (
    <AnimatePresence>
      {activeAsset && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={activeAsset.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0D1B2A]/92 p-4 sm:p-8 backdrop-blur-xs"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#F7F4EE]/15 bg-[#FCFBF8] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
        <div className="flex items-center justify-between border-b border-[#0D1B2A]/10 px-5 py-3.5 sm:px-6">
          <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.14em] text-[#B59254]">
            <span>{metaLabel ?? 'PHOTOGRAPHIC ARCHIVE'}</span>
            {isCollection && items && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-[#59636E]">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photograph viewer"
            className="inline-flex h-9 w-9 items-center justify-center text-[#59636E] transition-colors hover:bg-[#EFEAE0] hover:text-[#0D1B2A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#0D1B2A] p-4 sm:p-8">
          {isCollection && items && items.length > 1 && (
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous photograph"
              className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#F7F4EE]/20 bg-[#0D1B2A]/80 text-[#F7F4EE] transition-colors hover:border-[#D2B47C] hover:text-[#D2B47C] sm:left-5"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          )}

          {activeAsset.url ? (
            <img
              src={activeAsset.url}
              alt={activeAsset.alt}
              referrerPolicy="no-referrer"
              className="mx-auto max-h-[68vh] w-auto max-w-full object-contain"
            />
          ) : (
            <div className="mx-auto flex min-h-[300px] max-w-xl flex-col items-center justify-center border border-[#B59254]/30 p-10 text-center text-[#F7F4EE]">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#D2B47C]">
                ARCHIVAL PHOTOGRAPH PLACEHOLDER
              </p>
              <p className="mt-4 font-serif text-2xl font-medium">{activeAsset.caption}</p>
              {activeAsset.suggestedPath && (
                <p className="mt-3 font-mono text-xs text-[#F7F4EE]/65">
                  Replaceable slot: {activeAsset.suggestedPath}
                </p>
              )}
            </div>
          )}

          {isCollection && items && items.length > 1 && (
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next photograph"
              className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center border border-[#F7F4EE]/20 bg-[#0D1B2A]/80 text-[#F7F4EE] transition-colors hover:border-[#D2B47C] hover:text-[#D2B47C] sm:right-5"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-[#0D1B2A]/10 bg-[#FCFBF8] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-serif text-lg font-medium text-[#0D1B2A]">{activeAsset.caption}</p>
            {activeAsset.credit && <p className="mt-0.5 text-xs text-[#59636E]">{activeAsset.credit}</p>}
          </div>
          {isCollection && items && items.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                className="border border-[#0D1B2A]/20 px-3 py-1.5 text-xs font-medium text-[#0D1B2A] hover:bg-[#EFEAE0]"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="border border-[#0D1B2A]/20 px-3 py-1.5 text-xs font-medium text-[#0D1B2A] hover:bg-[#EFEAE0]"
              >
                Next
              </button>
            </div>
          )}
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
