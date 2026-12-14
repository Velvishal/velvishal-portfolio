import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Award,
  Briefcase,
  Calendar,
  MapPin,
  ShieldCheck,
  Trophy,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

function getAlternateExtensionUrl(url) {
  if (!url) return null;
  if (url.endsWith('.jpg')) return url.replace(/\.jpg$/, '.jpeg');
  if (url.endsWith('.jpeg')) return url.replace(/\.jpeg$/, '.jpg');
  return null;
}

function normalizeDocument(doc) {
  if (!doc) return null;

  // Patent document
  if (doc.docType === 'patent' || doc.projectId === 'the-agnispark') {
    const pubNo = doc.patentNumber || '202641087567 A';
    return {
      title: doc.title,
      subtitle: doc.description,
      primaryBadge: doc.badge || `Patent Published • No. ${pubNo}`,
      secondaryBadge: 'INDIAN PATENT JOURNAL',
      certificateId: `App. No. ${pubNo}`,
      date: `Filed ${doc.filingDate || '17 Jul 2026'} • Published ${doc.publicationDate || '07 Aug 2026'}`,
      venue: `Primary Inventor: ${doc.inventor || 'Velvishal S'} (Applicant: ${doc.applicant || 'Meenakshi Sundararajan Engineering College'}) • Formally submitted as a Technical Proposal to the Government of Tamil Nadu.`,
      certificateImage: doc.certificateImage,
      kind: 'patent',
    };
  }

  // Internship document
  if (doc.docType === 'internship' || doc.organization) {
    return {
      title: doc.organization,
      subtitle: doc.role,
      primaryBadge: 'INTERNSHIP CERTIFICATE',
      secondaryBadge: null,
      certificateId: doc.certificateId || null,
      date: doc.period,
      venue: doc.organization,
      certificateImage: doc.certificateImage,
      kind: 'internship',
    };
  }

  // Conference paper / Best Paper Award
  return {
    title: doc.conference,
    subtitle: doc.paperTitle,
    primaryBadge: doc.isBestPaper
      ? 'BEST PAPER AWARD'
      : `${doc.scope} Conference`,
    secondaryBadge: doc.isBestPaper ? `${doc.scope} Conference` : null,
    certificateId: doc.certificateId
      ? `Certificate ID: ${doc.certificateId}`
      : null,
    date: doc.date,
    venue: doc.venue,
    certificateImage: doc.certificateImage,
    kind: doc.isBestPaper ? 'best-paper' : 'conference',
  };
}

export default function CertificateViewerModal({ credential, onClose }) {
  const doc = useMemo(() => normalizeDocument(credential), [credential]);

  const [zoomed, setZoomed] = useState(false);
  const [imgSrc, setImgSrc] = useState('');
  const [triedAlternate, setTriedAlternate] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!doc) return;
    setZoomed(false);
    setTriedAlternate(false);
    setImgFailed(!doc.certificateImage);
    setImgSrc(doc.certificateImage || '');
  }, [doc]);

  useEffect(() => {
    if (!doc) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [doc, onClose]);

  const handleImageError = () => {
    if (!triedAlternate) {
      const alt = getAlternateExtensionUrl(imgSrc);
      if (alt) {
        setTriedAlternate(true);
        setImgSrc(alt);
        return;
      }
    }
    setImgFailed(true);
  };

  const expectedFilename = doc?.certificateImage
    ? `public${doc.certificateImage}`
    : 'public/certificates/certificate.jpg';

  const HeaderIcon =
    doc?.kind === 'patent'
      ? ShieldCheck
      : doc?.kind === 'best-paper'
        ? Trophy
        : doc?.kind === 'internship'
          ? Briefcase
          : Award;

  return (
    <AnimatePresence>
      {doc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0C]/85 p-2.5 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${doc.title} — Certificate Viewer`}
            className="flex h-[88dvh] w-[95vw] max-w-5xl flex-col overflow-hidden rounded-lg border border-[rgba(201,168,76,0.28)] bg-[#121215] shadow-[0_28px_90px_-20px_rgba(0,0,0,0.9)]"
          >
            {/* Top Bar */}
            <div className="flex flex-col gap-3 border-b border-[rgba(201,168,76,0.16)] bg-[#121215] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[rgba(201,168,76,0.3)] bg-[#0A0A0C] text-[#E2C779]">
                    <HeaderIcon className="h-4 w-4" strokeWidth={1.85} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="truncate font-display text-sm font-semibold text-[#EAE8E1] sm:text-base">
                        {doc.title}
                      </h2>

                      <span
                        className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                          doc.kind === 'best-paper' || doc.kind === 'patent'
                            ? 'border-[#E2C779]/55 bg-[#C9A84C]/20 text-[#F5E1A4]'
                            : 'border-[rgba(201,168,76,0.28)] bg-[#C9A84C]/12 text-[#E2C779]'
                        }`}
                      >
                        {doc.kind === 'best-paper' && (
                          <Trophy className="h-2.5 w-2.5" strokeWidth={2} />
                        )}
                        {doc.kind === 'patent' && (
                          <ShieldCheck
                            className="h-2.5 w-2.5"
                            strokeWidth={2}
                          />
                        )}
                        <span>{doc.primaryBadge}</span>
                      </span>

                      {doc.secondaryBadge && (
                        <span className="rounded border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#C9A84C]">
                          {doc.secondaryBadge}
                        </span>
                      )}

                      {doc.certificateId && (
                        <span className="rounded border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[10px] text-[#E2C779]">
                          {doc.certificateId}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-xs text-[#96948C]">
                      {doc.subtitle}
                    </p>
                  </div>
                </div>

                {/* Mobile Close Button */}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate viewer"
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] text-[#96948C] transition-colors duration-250 ease-out hover:border-[#C9A84C]/65 hover:text-[#EAE8E1] sm:hidden"
                >
                  <X className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>

              <div className="flex shrink-0 items-center justify-end gap-2">
                {!imgFailed && (
                  <button
                    type="button"
                    onClick={() => setZoomed((prev) => !prev)}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[rgba(201,168,76,0.28)] bg-[#0A0A0C] px-3.5 py-2 font-mono text-xs text-[#E2C779] transition-colors duration-250 ease-out hover:border-[#E2C779] hover:bg-[#18181D] sm:min-h-0 sm:w-auto sm:py-1.5"
                  >
                    {zoomed ? (
                      <>
                        <ZoomOut className="h-3.5 w-3.5" strokeWidth={1.85} />
                        <span>Zoom Out (1x)</span>
                      </>
                    ) : (
                      <>
                        <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.85} />
                        <span>Zoom In (1.5x)</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate viewer"
                  className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] text-[#96948C] transition-colors duration-250 ease-out hover:border-[#C9A84C]/65 hover:text-[#EAE8E1] sm:inline-flex"
                >
                  <X className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </div>

            {/* Main Stage */}
            <div className="relative flex-1 overflow-auto bg-[#0A0A0C] p-4 sm:p-6">
              {!imgFailed ? (
                <div
                  className={`flex min-h-full items-center justify-center ${
                    zoomed ? 'min-w-[140%] sm:min-w-[135%]' : ''
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    onClick={() => setZoomed((prev) => !prev)}
                    title={zoomed ? 'Click to reset zoom' : 'Click to zoom 1.5x'}
                    className={`overflow-hidden rounded-lg border border-[rgba(201,168,76,0.34)] bg-[#121215] p-1.5 shadow-[0_18px_60px_-20px_rgba(0,0,0,0.85)] transition-all duration-250 sm:p-2 ${
                      zoomed
                        ? 'w-[145%] max-w-none cursor-zoom-out'
                        : 'max-w-full cursor-zoom-in'
                    }`}
                  >
                    <img
                      src={imgSrc}
                      alt={`${doc.title} document`}
                      onError={handleImageError}
                      className={`block rounded object-contain ${
                        zoomed
                          ? 'h-auto w-full'
                          : 'max-h-[68dvh] w-auto max-w-full'
                      }`}
                    />
                  </motion.div>
                </div>
              ) : (
                <div className="flex h-full flex-col items-center justify-center p-4 text-center">
                  <div className="w-full max-w-lg rounded-lg border border-[rgba(201,168,76,0.22)] bg-[#121215] p-6">
                    <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(201,168,76,0.3)] bg-[#0A0A0C] text-[#C9A84C]">
                      <AlertCircle className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#EAE8E1]">
                      {doc.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#EAE8E1]/90">
                      {doc.subtitle}
                    </p>
                    <div className="mt-4 flex flex-col items-center gap-1.5 text-xs text-[#96948C]">
                      {doc.date && (
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Calendar className="h-3.5 w-3.5 text-[#C9A84C]" />
                          {doc.date}
                        </span>
                      )}
                      {doc.venue && (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C9A84C]" />
                          {doc.venue}
                        </span>
                      )}
                    </div>
                    <p className="mt-5 rounded border border-dashed border-[rgba(201,168,76,0.25)] bg-[#0A0A0C] px-3.5 py-2.5 font-mono text-xs text-[#96948C]">
                      Drop{' '}
                      <span className="text-[#E2C779]">{expectedFilename}</span>{' '}
                      to display this document
                    </p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
