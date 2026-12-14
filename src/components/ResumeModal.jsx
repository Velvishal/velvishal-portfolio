import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  X,
} from 'lucide-react';

const DEFAULT_RESUME_PATH = '/Velvishal_Resume.pdf';

export default function ResumeModal({
  isOpen,
  onClose,
  resumeUrl = DEFAULT_RESUME_PATH,
}) {
  const activeUrl = resumeUrl || DEFAULT_RESUME_PATH;
  const [status, setStatus] = useState('checking'); // 'checking' | 'available' | 'missing'

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setStatus('checking');

    // External Supabase Storage URLs can render directly if HEAD is restricted by CORS
    const isRemote = activeUrl.startsWith('http');

    fetch(activeUrl, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') || '';
        const isPdf =
          res.ok &&
          (contentType.toLowerCase().includes('pdf') ||
            contentType.toLowerCase().includes('octet-stream') ||
            isRemote);
        setStatus(isPdf ? 'available' : 'missing');
      })
      .catch(() => {
        if (!cancelled) setStatus(isRemote ? 'available' : 'missing');
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, activeUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0C]/85 p-2.5 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Velvishal Sathya — Curriculum Vitae"
            className="flex h-[88dvh] w-[95vw] max-w-5xl flex-col overflow-hidden rounded-lg border border-[rgba(201,168,76,0.24)] bg-[#121215] shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)]"
          >
            {/* Responsive Modal Top Bar */}
            <div className="flex flex-col gap-3 border-b border-[rgba(201,168,76,0.16)] bg-[#121215] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-3.5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-[rgba(201,168,76,0.28)] bg-[#0A0A0C] text-[#C9A84C]">
                    <FileText className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate font-display text-sm font-semibold text-[#EAE8E1] sm:text-base">
                      Velvishal Sathya — Curriculum Vitae
                    </h2>
                    <p className="truncate font-mono text-[10px] uppercase tracking-[0.14em] text-[#96948C]">
                      PDF_DOCUMENT // VELVISHAL_RESUME.PDF
                    </p>
                  </div>
                </div>

                {/* Mobile Close Button pinned top-right */}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] text-[#96948C] transition-colors duration-250 ease-out hover:border-[#C9A84C]/60 hover:text-[#EAE8E1] sm:hidden"
                >
                  <X className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>

              <div className="grid grid-cols-2 items-center gap-2 sm:flex">
                <a
                  href={activeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md border border-[rgba(201,168,76,0.28)] bg-[#0A0A0C] px-3 py-2 font-mono text-xs text-[#EAE8E1] transition-colors duration-250 ease-out hover:border-[#C9A84C]/65 hover:text-[#E2C779] sm:min-h-0 sm:py-1.5"
                >
                  <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>Open PDF</span>
                </a>

                <a
                  href={activeUrl}
                  download="Velvishal_Resume.pdf"
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-md bg-[#C9A84C] px-3 py-2 font-mono text-xs font-semibold text-[#0A0A0C] transition-colors duration-250 ease-out hover:bg-[#E2C779] sm:min-h-0 sm:py-1.5"
                >
                  <Download className="h-3.5 w-3.5" strokeWidth={2} />
                  <span>Download</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] text-[#96948C] transition-colors duration-250 ease-out hover:border-[#C9A84C]/60 hover:text-[#EAE8E1] sm:inline-flex"
                >
                  <X className="h-4 w-4" strokeWidth={1.8} />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="relative flex-1 bg-[#0A0A0C]">
              {status === 'checking' && (
                <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
                  <Loader2 className="h-6 w-6 animate-spin text-[#C9A84C]" />
                  <span className="font-mono text-xs uppercase tracking-wider text-[#96948C]">
                    Verifying Resume Asset...
                  </span>
                </div>
              )}

              {status === 'available' && (
                <>
                  {/* Desktop & Tablet Embedded PDF Viewer */}
                  <iframe
                    src={`${activeUrl}#view=FitH`}
                    title="Velvishal Sathya — Curriculum Vitae"
                    className="hidden h-full w-full border-0 bg-[#0A0A0C] md:block"
                  />

                  {/* Mobile-Friendly Fallback Card (iOS Safari / Android Chrome restrict inline PDF iframes) */}
                  <div className="flex h-full flex-col items-center justify-center p-5 text-center md:hidden">
                    <div className="w-full max-w-sm rounded-lg border border-[rgba(201,168,76,0.22)] bg-[#121215] p-6">
                      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[rgba(201,168,76,0.35)] bg-[#0A0A0C] text-[#C9A84C]">
                        <FileText className="h-5 w-5" strokeWidth={1.8} />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#EAE8E1]">
                        Velvishal_Resume.pdf
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#96948C]">
                        Mobile browsers restrict inline PDF frames. Open the
                        document directly in your device viewer or save a copy
                        below.
                      </p>

                      <div className="mt-6 flex flex-col gap-3">
                        <a
                          href={activeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#C9A84C] px-4 py-3 font-display text-sm font-semibold text-[#0A0A0C] transition-colors duration-250 ease-out hover:bg-[#E2C779]"
                        >
                          <ExternalLink className="h-4 w-4" strokeWidth={2} />
                          <span>Open Resume PDF</span>
                        </a>

                        <a
                          href={activeUrl}
                          download="Velvishal_Resume.pdf"
                          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#C9A84C]/55 bg-[#0A0A0C] px-4 py-3 font-display text-sm font-semibold text-[#E2C779] transition-colors duration-250 ease-out hover:border-[#E2C779] hover:bg-[#18181D]"
                        >
                          <Download className="h-4 w-4" strokeWidth={1.9} />
                          <span>Download PDF</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {status === 'missing' && (
                <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                  <div className="max-w-md rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#121215] p-6">
                    <div className="mx-auto mb-4 flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(201,168,76,0.28)] bg-[#0A0A0C] text-[#C9A84C]">
                      <AlertCircle className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#EAE8E1]">
                      Resume PDF Not Found
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#96948C]">
                      Drop your PDF file at{' '}
                      <code className="rounded border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-1.5 py-0.5 font-mono text-xs text-[#E2C779]">
                        public/Velvishal_Resume.pdf
                      </code>{' '}
                      and it will render automatically inside this viewer.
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
