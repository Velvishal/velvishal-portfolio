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
} from 'lucide-react';
import { getCertificateImageUrl } from '../lib/portfolioData';

function getAlternateExtensionUrl(url) {
  if (!url) return null;
  if (url.endsWith('.jpg')) return url.replace(/\.jpg$/, '.jpeg');
  if (url.endsWith('.jpeg')) return url.replace(/\.jpeg$/, '.jpg');
  return null;
}

function normalizeDocument(doc) {
  if (!doc) return null;
  const certUrl = getCertificateImageUrl(doc);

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
      certificateImage: certUrl,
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
      certificateImage: certUrl,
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
    certificateImage: certUrl,
    kind: doc.isBestPaper ? 'best-paper' : 'conference',
  };
}

export default function CertificateViewerModal({ credential, onClose }) {
  const doc = useMemo(() => normalizeDocument(credential), [credential]);

  const [imgSrc, setImgSrc] = useState('');
  const [triedAlternate, setTriedAlternate] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (!doc) return;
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
          transition={{ duration: 0.2, ease: 'easeOut' }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${doc.title} — Certificate Viewer`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
        >
          {/* Floating Top Header Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="pointer-events-none fixed top-4 right-4 left-4 z-20 flex items-start justify-between gap-3 sm:top-5 sm:right-6 sm:left-6"
          >
            <div className="pointer-events-auto flex min-w-0 max-w-3xl items-center gap-2.5 rounded-lg border border-white/15 bg-black/75 px-3 py-2 backdrop-blur-md">
              <HeaderIcon
                className="h-4 w-4 shrink-0 text-amber-300"
                strokeWidth={1.85}
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="truncate font-display text-xs font-semibold text-white sm:text-sm">
                    {doc.title}
                  </span>
                  <span className="rounded border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-amber-200">
                    {doc.primaryBadge}
                  </span>
                  {doc.certificateId && (
                    <span className="hidden rounded border border-white/15 bg-black/60 px-2 py-0.5 font-mono text-[10px] text-zinc-200 sm:inline-block">
                      {doc.certificateId}
                    </span>
                  )}
                </div>
                {doc.subtitle && (
                  <p className="mt-0.5 hidden truncate text-[11px] text-zinc-300 sm:block">
                    {doc.subtitle}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate viewer"
              className="pointer-events-auto inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-black/80 text-white backdrop-blur-md transition-colors hover:border-amber-300 hover:text-amber-200"
            >
              <X className="h-5 w-5" strokeWidth={1.9} />
            </button>
          </div>

          {/* Full-Resolution Uncropped Certificate Image */}
          {!imgFailed ? (
            <motion.img
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              src={imgSrc}
              alt={`${doc.title} certificate`}
              onError={handleImageError}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] max-w-[95vw] w-auto h-auto rounded-lg border border-white/15 object-contain shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
            />
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-lg border border-white/15 bg-zinc-950 p-6 text-center shadow-2xl"
            >
              <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-amber-400/35 bg-black text-amber-300">
                <AlertCircle className="h-5 w-5" strokeWidth={1.8} />
              </div>
              <h3 className="font-display text-lg font-semibold text-white">
                {doc.title}
              </h3>
              <p className="mt-2 text-sm text-zinc-300">{doc.subtitle}</p>
              <div className="mt-4 flex flex-col items-center gap-1.5 text-xs text-zinc-400">
                {doc.date && (
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <Calendar className="h-3.5 w-3.5 text-amber-300" />
                    {doc.date}
                  </span>
                )}
                {doc.venue && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-300" />
                    {doc.venue}
                  </span>
                )}
              </div>
              <p className="mt-5 rounded border border-dashed border-white/20 bg-black/70 px-3.5 py-2.5 font-mono text-xs text-zinc-300">
                Certificate image unavailable or failed to load.
              </p>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
