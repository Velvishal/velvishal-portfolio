import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Box,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  FileArchive,
  FileCode2,
  FileJson,
  FileText,
  FolderGit2,
  Image as ImageIcon,
  Lightbulb,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  X,
  ZoomIn,
} from 'lucide-react';
import { PROJECT_INQUIRY_MAILTO } from '../config/contact';
import { getGitHubFileUrl } from '../data/projects';
import { normalizeProjectImages } from '../lib/portfolioData';
import GitHubIcon from './GitHubIcon';

function getYouTubeEmbedUrl(rawUrl) {
  if (!rawUrl) return null;
  try {
    const url = new URL(rawUrl);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '').trim();
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (url.hostname.includes('youtube.com')) {
      if (url.pathname.startsWith('/embed/')) return rawUrl;
      if (url.pathname.startsWith('/shorts/')) {
        const id = url.pathname.split('/')[2];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      const id = url.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

function isDirectVideoFile(url) {
  return /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(url || '');
}

function getFileMeta(filePath) {
  const ext = filePath.split('.').pop()?.toLowerCase() || '';
  switch (ext) {
    case 'v':
    case 'ino':
    case 'cpp':
    case 'c':
    case 'h':
    case 'kt':
    case 'm':
      return { icon: FileCode2, tag: `.${ext}` };
    case 'py':
    case 'json':
      return { icon: FileJson, tag: `.${ext}` };
    case 'pdf':
      return { icon: FileText, tag: '.pdf' };
    case 'md':
      return { icon: BookOpen, tag: '.md' };
    case 'zip':
      return { icon: FileArchive, tag: '.zip' };
    case 'xyz':
      return { icon: Box, tag: '.xyz' };
    default:
      return { icon: FileText, tag: ext ? `.${ext}` : 'file' };
  }
}

export default function ProjectInspectorModal({ project, onClose }) {
  const images = project ? normalizeProjectImages(project) : [];
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setSelectedImageIdx(0);
    setLightboxOpen(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (lightboxOpen) {
        if (e.key === 'Escape') {
          setLightboxOpen(false);
        } else if (e.key === 'ArrowLeft' && images.length > 1) {
          setSelectedImageIdx((prev) => (prev - 1 + images.length) % images.length);
        } else if (e.key === 'ArrowRight' && images.length > 1) {
          setSelectedImageIdx((prev) => (prev + 1) % images.length);
        }
        return;
      }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose, lightboxOpen, images.length]);

  const activeImageIndex =
    images.length > 0 ? Math.min(selectedImageIdx, images.length - 1) : 0;
  const activeImage = images[activeImageIndex] || '';

  const repoSlug = project
    ? project.githubRepo.replace('https://github.com/', '')
    : '';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0C]/85 p-2.5 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.975 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} — Project Inspector`}
            className="flex max-h-[90dvh] w-[95vw] max-w-4xl flex-col overflow-hidden rounded-lg border border-[rgba(201,168,76,0.28)] bg-[#121215] shadow-[0_28px_90px_-20px_rgba(0,0,0,0.9)]"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-20 shrink-0 border-b border-[rgba(201,168,76,0.16)] bg-[#121215] p-4 sm:px-7 sm:py-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-[#96948C]">
                      {project.date}
                    </span>
                    <span className="text-[#96948C]/40">&bull;</span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9A84C] sm:text-xs">
                      {project.domain}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded border border-[rgba(201,168,76,0.3)] bg-[#C9A84C]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#E2C779]">
                      {project.badge}
                    </span>
                    {project.patentNumber &&
                      !(project.badge || '').includes(project.patentNumber) && (
                        <span className="rounded border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[10px] text-[#E2C779]">
                          No. {project.patentNumber}
                        </span>
                      )}
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-[#EAE8E1] sm:text-3xl">
                    {project.title}
                  </h2>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <a
                    href={project.githubRepo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden min-h-[40px] items-center gap-2 rounded-md bg-[#C9A84C] px-3.5 py-2 font-mono text-xs font-semibold text-[#0A0A0C] transition-colors duration-250 ease-out hover:bg-[#E2C779] sm:inline-flex"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>Open GitHub Repository</span>
                    <ExternalLink className="h-3 w-3" strokeWidth={2} />
                  </a>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close project inspector"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] text-[#96948C] transition-colors duration-250 ease-out hover:border-[#C9A84C]/65 hover:text-[#EAE8E1] sm:h-9 sm:w-9"
                  >
                    <X className="h-4 w-4" strokeWidth={1.8} />
                  </button>
                </div>
              </div>

              {/* Stacked mobile repository action */}
              <a
                href={project.githubRepo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[#C9A84C] px-4 py-2.5 font-mono text-xs font-semibold text-[#0A0A0C] transition-colors duration-250 ease-out hover:bg-[#E2C779] sm:hidden"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>Open GitHub Repository</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:space-y-6 sm:p-6">
              {/* Conditional Media Showcase (rendered ONLY when image or video is present) */}
              {(images.length > 0 || (project.videoUrl || '').trim()) && (
                <div
                  className={`grid grid-cols-1 gap-4 ${
                    images.length > 0 && (project.videoUrl || '').trim()
                      ? 'md:grid-cols-2'
                      : ''
                  }`}
                >
                  {images.length > 0 && (
                    <div className="overflow-hidden rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] p-2.5">
                      <div className="mb-2 flex items-center justify-between gap-2 px-1 font-mono text-[10px] uppercase tracking-wider text-[#C9A84C]">
                        <span className="inline-flex items-center gap-1.5">
                          <ImageIcon className="h-3.5 w-3.5" />
                          <span>
                            {images.length > 1
                              ? 'Hardware & PCB Gallery'
                              : 'Hardware / PCB Photo'}
                          </span>
                        </span>
                        <span className="text-[#96948C]">
                          {images.length > 1
                            ? `0${activeImageIndex + 1} / 0${images.length}`
                            : 'CLICK TO ZOOM'}
                        </span>
                      </div>

                      {/* Main Preview Frame */}
                      <div className="group/preview relative overflow-hidden rounded border border-[rgba(201,168,76,0.16)] bg-black/50">
                        <button
                          type="button"
                          onClick={() => setLightboxOpen(true)}
                          aria-label={`Zoom ${project.title} photo ${activeImageIndex + 1}`}
                          className="flex h-[300px] w-full cursor-zoom-in items-center justify-center p-2 sm:h-[380px]"
                        >
                          <img
                            src={activeImage}
                            alt={`${project.title} photo ${activeImageIndex + 1}`}
                            className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover/preview:scale-[1.015]"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => setLightboxOpen(true)}
                          aria-label={`Open full-screen zoom for ${project.title}`}
                          className="absolute right-2.5 bottom-2.5 z-10 inline-flex cursor-pointer items-center gap-1 rounded border border-[rgba(201,168,76,0.35)] bg-[#0A0A0C]/85 px-2.5 py-1 font-mono text-[10px] text-[#E2C779] backdrop-blur-sm transition-colors duration-200 hover:border-[#E2C779]"
                        >
                          <ZoomIn className="h-3 w-3" />
                          <span>Zoom</span>
                        </button>
                      </div>

                      {/* Clickable Thumbnails (rendered ONLY when 2 or 3 photos exist) */}
                      {images.length > 1 && (
                        <div className="mt-2.5 grid grid-cols-3 gap-2">
                          {images.map((imgUrl, idx) => {
                            const isSelected = idx === activeImageIndex;
                            return (
                              <button
                                key={`${imgUrl}-${idx}`}
                                type="button"
                                onClick={() => setSelectedImageIdx(idx)}
                                className={`group/thumb relative flex h-16 w-full cursor-pointer items-center justify-center overflow-hidden rounded border bg-black/40 p-1 transition-all duration-200 sm:h-20 ${
                                  isSelected
                                    ? 'border-[#E2C779] ring-1 ring-[#C9A84C]/50'
                                    : 'border-[rgba(201,168,76,0.18)] opacity-75 hover:border-[#C9A84C]/60 hover:opacity-100'
                                }`}
                              >
                                <img
                                  src={imgUrl}
                                  alt={`${project.title} angle ${idx + 1}`}
                                  className="h-full w-full object-contain"
                                  loading="lazy"
                                />
                                <span
                                  className={`absolute bottom-1 left-1 rounded px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider ${
                                    isSelected
                                      ? 'bg-[#C9A84C] text-[#0A0A0C]'
                                      : 'bg-[#0A0A0C]/85 text-[#EAE8E1]'
                                  }`}
                                >
                                  {idx === 0 ? '01 COVER' : `0${idx + 1}`}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {(project.videoUrl || '').trim() && (() => {
                    const videoUrl = project.videoUrl.trim();
                    const ytEmbed = getYouTubeEmbedUrl(videoUrl);
                    return (
                      <div className="overflow-hidden rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] p-2">
                        <div className="mb-2 flex items-center gap-1.5 px-1 font-mono text-[10px] uppercase tracking-wider text-[#C9A84C]">
                          <Play className="h-3.5 w-3.5" />
                          <span>Demo Video</span>
                        </div>
                        {ytEmbed ? (
                          <div className="aspect-video w-full overflow-hidden rounded">
                            <iframe
                              src={ytEmbed}
                              title={`${project.title} demo video`}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              className="h-full w-full border-0"
                            />
                          </div>
                        ) : isDirectVideoFile(videoUrl) ? (
                          <video
                            src={videoUrl}
                            controls
                            playsInline
                            className="max-h-72 w-full rounded bg-black"
                          />
                        ) : (
                          <a
                            href={videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex min-h-[120px] items-center justify-center gap-2 rounded border border-[rgba(201,168,76,0.18)] bg-[#121215] px-4 py-6 font-mono text-xs text-[#E2C779] transition-colors hover:border-[#E2C779]"
                          >
                            <Play className="h-4 w-4" />
                            <span>Watch External Demo Video</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* Verified Indian Patent Journal Details (when present) */}
              {(project.patentNumber || project.inventionTitle) && (
                <div className="rounded-lg border border-[rgba(201,168,76,0.24)] bg-[#0A0A0C] p-4">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E2C779]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#C9A84C]" />
                      <span>Indian Patent Journal — Patent Published</span>
                    </span>
                    {project.patentNumber && (
                      <span className="rounded border border-[rgba(201,168,76,0.26)] bg-[#121215] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#E2C779]">
                        App. / Pub. No. {project.patentNumber}
                      </span>
                    )}
                  </div>
                  {project.inventionTitle && (
                    <p className="font-display text-sm font-semibold text-[#EAE8E1] sm:text-base">
                      &ldquo;{project.inventionTitle}&rdquo;
                    </p>
                  )}
                  <div className="mt-2.5 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] text-[#96948C]">
                    {project.filingDate && (
                      <span>Filing Date: {project.filingDate}</span>
                    )}
                    {project.publicationDate && (
                      <span>Publication Date: {project.publicationDate}</span>
                    )}
                    {project.inventor && (
                      <span>Primary Inventor: {project.inventor}</span>
                    )}
                    {project.applicant && (
                      <span>Applicant: {project.applicant}</span>
                    )}
                  </div>
                  <p className="mt-2 border-t border-[rgba(201,168,76,0.12)] pt-2 font-mono text-[11px] text-[#E2C779]">
                    Formally submitted as a Technical Proposal to the Government
                    of Tamil Nadu.
                  </p>
                </div>
              )}

              {/* Structured 3-Part Architecture Breakdown */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-lg border border-[rgba(201,168,76,0.14)] bg-[#0A0A0C] p-4">
                  <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9A84C]">
                    <Target className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span>Problem Statement</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#96948C]">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-lg border border-[rgba(201,168,76,0.14)] bg-[#0A0A0C] p-4">
                  <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#E2C779]">
                    <Lightbulb className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span>Engineering Solution</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#EAE8E1]/90">
                    {project.solution}
                  </p>
                </div>

                <div className="rounded-lg border border-[rgba(201,168,76,0.14)] bg-[#0A0A0C] p-4">
                  <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9A84C]">
                    <Sparkles className="h-3.5 w-3.5" strokeWidth={1.8} />
                    <span>Uniqueness &amp; Impact</span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#96948C]">
                    {project.impact}
                  </p>
                </div>
              </div>

              {/* Full Tech Stack */}
              <div>
                <div className="mb-2.5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#96948C]">
                  <Cpu className="h-3.5 w-3.5 text-[#C9A84C]" strokeWidth={1.8} />
                  <span>Full Tech Stack</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[rgba(201,168,76,0.18)] bg-[#0A0A0C] px-3 py-1 font-mono text-xs text-[#EAE8E1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Interactive Repository & Project Files Panel */}
              <div className="overflow-hidden rounded-lg border border-[rgba(201,168,76,0.18)] bg-[#0A0A0C]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(201,168,76,0.14)] bg-[#151519] px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    <FolderGit2
                      className="h-4 w-4 text-[#C9A84C]"
                      strokeWidth={1.8}
                    />
                    <span className="font-mono text-xs text-[#EAE8E1]">
                      {repoSlug}
                    </span>
                    <span className="rounded border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-1.5 py-0.5 font-mono text-[10px] text-[#C9A84C]">
                      {project.defaultBranch || 'main'}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#96948C]">
                    {project.files.length} REPOSITORY FILES
                  </span>
                </div>

                <div className="divide-y divide-[rgba(201,168,76,0.08)]">
                  {project.files.map((file) => {
                    const { icon: FileIcon, tag } = getFileMeta(file.path);
                    const fileUrl = getGitHubFileUrl(
                      project.githubRepo,
                      file,
                      project.defaultBranch || 'main'
                    );

                    return (
                      <a
                        key={file.path}
                        href={fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open file on GitHub"
                        className="group flex min-h-[52px] items-center justify-between gap-3 px-3.5 py-3 transition-colors duration-200 ease-out hover:bg-[#18181D] sm:gap-4 sm:px-4"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-[rgba(201,168,76,0.16)] bg-[#121215] text-[#C9A84C] transition-colors duration-200 group-hover:border-[#C9A84C]/55 group-hover:text-[#E2C779]">
                            <FileIcon className="h-4 w-4" strokeWidth={1.75} />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-mono text-xs font-medium text-[#EAE8E1] transition-colors duration-200 group-hover:text-[#E2C779] sm:text-sm">
                              {file.path}
                            </p>
                            {file.label && (
                              <p className="truncate text-xs text-[#96948C]">
                                {file.label}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                          <span className="hidden font-mono text-[11px] text-[#96948C] opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:inline">
                            Open file on GitHub
                          </span>
                          <span className="rounded border border-[rgba(201,168,76,0.14)] bg-[#121215] px-2 py-0.5 font-mono text-[10px] uppercase text-[#96948C]">
                            {tag}
                          </span>
                          <ArrowUpRight
                            className="h-4 w-4 text-[#96948C] transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E2C779]"
                            strokeWidth={1.8}
                          />
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="flex flex-col items-start justify-between gap-3 border-t border-[rgba(201,168,76,0.16)] bg-[#121215] p-4 sm:flex-row sm:items-center sm:px-6">
              <p className="text-xs text-[#96948C] sm:text-sm">
                Want a similar custom build or hardware-firmware prototype?
              </p>
              <a
                href={PROJECT_INQUIRY_MAILTO}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[#C9A84C]/65 bg-[#0A0A0C] px-4 py-2 font-mono text-xs font-medium text-[#E2C779] transition-all duration-250 ease-out hover:border-[#E2C779] hover:bg-[#18181D] hover:shadow-[0_0_16px_rgba(201,168,76,0.16)] sm:min-h-0 sm:w-auto"
              >
                <Send className="h-3.5 w-3.5 text-[#C9A84C]" strokeWidth={1.8} />
                <span>Request Project</span>
              </a>
            </div>
          </motion.div>

          {/* Click-to-Zoom Full-Screen Uncropped Photo Lightbox */}
          <AnimatePresence>
            {lightboxOpen && activeImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxOpen(false);
                }}
                role="dialog"
                aria-modal="true"
                aria-label={`${project.title} full-screen photo viewer`}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md"
              >
                {/* Floating Top Controls */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="pointer-events-none fixed top-4 right-4 left-4 z-20 flex items-center justify-between gap-3 sm:top-5 sm:right-6 sm:left-6"
                >
                  <div className="pointer-events-auto flex min-w-0 items-center gap-2.5 rounded-lg border border-white/15 bg-black/75 px-3 py-1.5 backdrop-blur-md">
                    <span className="rounded border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-amber-200">
                      {activeImageIndex === 0
                        ? '01 COVER'
                        : `ANGLE 0${activeImageIndex + 1}`}
                    </span>
                    <span className="hidden truncate font-display text-sm font-semibold text-white sm:inline">
                      {project.title}
                    </span>
                    <span className="font-mono text-xs text-zinc-300">
                      {String(activeImageIndex + 1).padStart(2, '0')} /{' '}
                      {String(images.length).padStart(2, '0')}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(false)}
                    aria-label="Close photo zoom"
                    className="pointer-events-auto inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-white/20 bg-black/80 text-white backdrop-blur-md transition-colors hover:border-amber-300 hover:text-amber-200"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Left Arrow */}
                {images.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImageIdx(
                        (activeImageIndex - 1 + images.length) % images.length
                      );
                    }}
                    aria-label="Previous photo"
                    className="fixed left-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/80 text-white backdrop-blur-md transition-colors hover:border-amber-300 hover:text-amber-200 sm:left-5"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                )}

                {/* Full-Resolution Uncropped Image */}
                <img
                  src={activeImage}
                  alt={`${project.title} zoomed photo ${activeImageIndex + 1}`}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[90vh] w-auto h-auto max-w-[95vw] rounded-lg border border-white/15 object-contain shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
                />

                {/* Right Arrow */}
                {images.length > 1 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImageIdx((activeImageIndex + 1) % images.length);
                    }}
                    aria-label="Next photo"
                    className="fixed right-3 top-1/2 z-20 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/80 text-white backdrop-blur-md transition-colors hover:border-amber-300 hover:text-amber-200 sm:right-5"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                )}

                {/* Bottom Thumbnail Switcher */}
                {images.length > 1 && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="fixed bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-lg border border-white/15 bg-black/80 p-1.5 backdrop-blur-md"
                  >
                    {images.map((imgUrl, idx) => (
                      <button
                        key={`lb-${imgUrl}-${idx}`}
                        type="button"
                        onClick={() => setSelectedImageIdx(idx)}
                        className={`flex h-12 w-16 cursor-pointer items-center justify-center overflow-hidden rounded border bg-black/60 p-0.5 transition-all ${
                          idx === activeImageIndex
                            ? 'border-amber-300 ring-1 ring-amber-400/60'
                            : 'border-white/20 opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={imgUrl}
                          alt={`Thumbnail ${idx + 1}`}
                          className="h-full w-full object-contain"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
