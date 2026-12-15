import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Calendar,
  Eye,
  FileCheck,
  MapPin,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { CONFERENCES, PATENT_SPOTLIGHT } from '../data/achievements';
import { getCertificateImageUrl } from '../lib/portfolioData';
import { useTheme } from '../context/ThemeContext';
import SpotlightCard from './SpotlightCard';

export default function AchievementsSection({
  conferences = CONFERENCES,
  patent = PATENT_SPOTLIGHT,
  onInspectProject,
  onViewCertificate,
}) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [selectedFilterKey, setSelectedFilterKey] = useState('all');

  const filterOptions = useMemo(() => {
    const bestCount = conferences.filter((c) => c.isBestPaper).length;
    const intlCount = conferences.filter(
      (c) => c.scope === 'International'
    ).length;
    const natCount = conferences.filter((c) => c.scope === 'National').length;

    return [
      { key: 'all', label: `All (${conferences.length})` },
      { key: 'best', label: `Best Paper Awards (${bestCount})` },
      { key: 'international', label: `International (${intlCount})` },
      { key: 'national', label: `National (${natCount})` },
    ];
  }, [conferences]);

  const filteredConferences = useMemo(() => {
    switch (selectedFilterKey) {
      case 'best':
        return conferences.filter((item) => item.isBestPaper);
      case 'international':
        return conferences.filter((item) => item.scope === 'International');
      case 'national':
        return conferences.filter((item) => item.scope === 'National');
      default:
        return conferences;
    }
  }, [conferences, selectedFilterKey]);

  return (
    <motion.section
      id="achievements"
      data-section="achievements"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="scroll-mt-24 border-b border-[rgba(201,168,76,0.14)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(201,168,76,0.14)] pb-5">
          <div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-[#C9A84C]" strokeWidth={1.8} />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C9A84C]">
                04 // PATENTS, PUBLICATIONS &amp; HONORS
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#EAE8E1] sm:text-4xl">
              Achievements &amp; Research
            </h2>
          </div>

          <span className="font-mono text-xs text-[#96948C]">
            1 PATENT PUBLISHED &bull;{' '}
            {conferences.filter((c) => c.isBestPaper).length} BEST PAPER AWARDS
            &bull; {conferences.length} CONFERENCES
          </span>
        </div>

        {/* A. Patent Spotlight Hero Card */}
        <div className="relative mb-12 overflow-hidden rounded-xl p-[1px]">
          {/* Subtle animated brushed-gold border accent */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 opacity-75 ${
              isLight
                ? 'bg-[linear-gradient(120deg,rgba(154,103,0,0.28)_0%,rgba(154,103,0,0.68)_50%,rgba(154,103,0,0.28)_100%)]'
                : 'bg-[linear-gradient(120deg,rgba(201,168,76,0.22)_0%,rgba(226,199,121,0.58)_50%,rgba(201,168,76,0.2)_100%)]'
            }`}
          />

          <SpotlightCard className="relative z-10 rounded-[11px] border-0 bg-[#121215] p-6 sm:p-8 lg:p-9">
            {/* Top Badges */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#C9A84C] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-[0.08em] text-[#0A0A0C] shadow-[0_0_20px_rgba(201,168,76,0.25)]">
                <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.2} />
                <span>{patent.badge}</span>
              </span>

              <span className="rounded border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-3 py-1 font-mono text-xs uppercase tracking-wider text-[#E2C779]">
                PUBLISHED {patent.publicationDate || patent.date}
              </span>
            </div>

            {/* Title & Verified Journal Details */}
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#EAE8E1] sm:text-3xl">
              {patent.title}
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#96948C] sm:text-base">
              {patent.description}
            </p>

            {/* Journal Record Metadata Grid */}
            <div className="mt-4 grid grid-cols-1 gap-2.5 rounded-lg border border-[rgba(201,168,76,0.16)] bg-[#0A0A0C] p-3.5 font-mono text-xs sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-[#96948C]">
                  Application / Pub. No.
                </span>
                <span className="mt-0.5 block font-semibold text-[#E2C779]">
                  {patent.patentNumber || '202641087567 A'}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-[#96948C]">
                  Filing Date
                </span>
                <span className="mt-0.5 block text-[#EAE8E1]">
                  {patent.filingDate || '17 Jul 2026'}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-[#96948C]">
                  Publication Date
                </span>
                <span className="mt-0.5 block text-[#EAE8E1]">
                  {patent.publicationDate || '07 Aug 2026'}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-[#96948C]">
                  Primary Inventor
                </span>
                <span className="mt-0.5 block text-[#EAE8E1]">
                  {patent.inventor || 'Velvishal S'}
                </span>
              </div>
            </div>

            <p className="mt-3 text-xs text-[#96948C] sm:text-sm">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#C9A84C]">
                Applicant:
              </span>{' '}
              {patent.applicant || 'Meenakshi Sundararajan Engineering College'}
            </p>

            <p className="mt-2 font-mono text-xs leading-relaxed text-[#E2C779] sm:text-[13px]">
              {patent.proposalNote ||
                'Formally submitted as a Technical Proposal to the Government of Tamil Nadu.'}
            </p>

            {/* Key Highlights Strip + Inspect Project CTA */}
            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[rgba(201,168,76,0.14)] pt-5 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-2">
                {patent.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-3 py-1.5 font-mono text-xs text-[#E2C779]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
                    {highlight}
                  </span>
                ))}
              </div>

              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center">
                {Boolean(getCertificateImageUrl(patent)) && (
                  <button
                    type="button"
                    onClick={() =>
                      onViewCertificate({
                        ...patent,
                        docType: 'patent',
                      })
                    }
                    className={`inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-semibold transition-all duration-250 ease-out sm:min-h-0 sm:w-auto ${
                      isLight
                        ? 'border-[#9A6700]/60 bg-gradient-to-r from-[#FDF6E7] to-[#F7E8C1] text-[#7D5300] shadow-[0_2px_10px_rgba(154,103,0,0.12)] hover:border-[#9A6700] hover:text-[#5E3E00]'
                        : 'border-[#E2C779]/65 bg-gradient-to-r from-[#2A200E]/90 to-[#1E180B]/90 text-[#F5E1A4] shadow-[0_0_14px_rgba(201,168,76,0.16)] hover:border-[#F0D78C] hover:text-[#FFF5D6] hover:shadow-[0_0_20px_rgba(226,199,121,0.28)]'
                    }`}
                  >
                    <FileCheck
                      className={`h-3.5 w-3.5 ${isLight ? 'text-[#9A6700]' : 'text-[#E2C779]'}`}
                      strokeWidth={1.9}
                    />
                    <span>View Patent Document</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onInspectProject(patent.projectId)}
                  className="group inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C9A84C]/65 bg-[#0A0A0C] px-4 py-2 font-mono text-xs font-semibold text-[#E2C779] transition-all duration-250 ease-out hover:border-[#E2C779] hover:bg-[#18181D] hover:shadow-[0_0_18px_rgba(201,168,76,0.18)] sm:min-h-0 sm:w-auto"
                >
                  <span>Inspect Project</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#C9A84C] transition-transform duration-250 group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </button>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* B. Conferences & Research Publications */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C9A84C]">
              PEER-REVIEWED PRESENTATIONS
            </span>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#EAE8E1] sm:text-2xl">
              Conferences &amp; Research Publications
            </h3>
          </div>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Conference filter"
          className="mb-7 flex flex-wrap items-center gap-1.5 rounded-lg border border-[rgba(201,168,76,0.14)] bg-[#121215] p-1.5"
        >
          {filterOptions.map((filter) => {
            const isSelected = selectedFilterKey === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedFilterKey(filter.key)}
                className={`relative min-h-[44px] cursor-pointer rounded-md px-3.5 py-2 font-mono text-xs transition-colors duration-250 ease-out sm:min-h-0 sm:py-1.5 ${
                  isSelected
                    ? 'font-semibold text-[#0A0A0C]'
                    : 'text-[#96948C] hover:text-[#EAE8E1]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="achievement-filter"
                    transition={{
                      type: 'spring',
                      stiffness: 320,
                      damping: 30,
                    }}
                    className="absolute inset-0 rounded-md bg-[#C9A84C]"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Desktop / 1-Column Mobile Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredConferences.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
              >
                <SpotlightCard
                  className={`flex h-full flex-col justify-between rounded-lg p-5 sm:p-6 ${
                    item.isBestPaper
                      ? isLight
                        ? '!border-[rgba(154,103,0,0.38)] border-t-2 !border-t-[#9A6700] shadow-[0_10px_28px_-14px_rgba(154,103,0,0.18)]'
                        : '!border-[rgba(226,199,121,0.34)] border-t-2 !border-t-[#E2C779]/80 shadow-[0_0_24px_-12px_rgba(201,168,76,0.22)]'
                      : ''
                  }`}
                >
                  <div>
                    {/* Badges Row */}
                    <div className="mb-4 flex flex-wrap items-center gap-2">
                      {item.isBestPaper && (
                        <span
                          className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                            isLight
                              ? 'border-[#9A6700]/45 bg-[#FDF6E7] text-[#9A6700]'
                              : 'border-[#E2C779]/60 bg-[#C9A84C]/20 text-[#F5E1A4]'
                          }`}
                        >
                          <Trophy
                            className={`h-3 w-3 ${isLight ? 'text-[#9A6700]' : 'text-[#E2C779]'}`}
                            strokeWidth={2}
                          />
                          <span>BEST PAPER AWARD</span>
                        </span>
                      )}

                      <span className="rounded border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#C9A84C]">
                        {item.scope === 'International'
                          ? 'INTERNATIONAL CONFERENCE'
                          : 'NATIONAL CONFERENCE'}
                      </span>
                    </div>

                    {/* Conference Name */}
                    <h4 className="font-display text-lg font-bold tracking-tight text-[#EAE8E1] sm:text-xl">
                      {item.conference}
                    </h4>

                    {/* Paper Title */}
                    <p className="mt-2.5 text-sm leading-relaxed text-[#EAE8E1]/90 italic">
                      &ldquo;{item.paperTitle}&rdquo;
                      {item.projectTag && (
                        <span className="ml-2 inline-block rounded border border-[rgba(201,168,76,0.2)] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[10px] not-italic text-[#E2C779]">
                          {item.projectTag}
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[rgba(201,168,76,0.12)] pt-4">
                    <div className="space-y-1.5 text-xs text-[#96948C]">
                      <div className="flex items-center gap-2 font-mono">
                        <Calendar
                          className="h-3.5 w-3.5 shrink-0 text-[#C9A84C]"
                          strokeWidth={1.8}
                        />
                        <span>{item.date}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A84C]"
                          strokeWidth={1.8}
                        />
                        <span>{item.venue}</span>
                      </div>
                    </div>

                    {/* Credential ID + View Credential Trigger */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      {item.certificateId ? (
                        <span className="font-mono text-[11px] text-[#E2C779]">
                          Certificate ID: {item.certificateId}
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] text-[#96948C]/80">
                          VERIFIED_PRESENTATION
                        </span>
                      )}

                      {Boolean(getCertificateImageUrl(item)) && (
                        <button
                          type="button"
                          onClick={() =>
                            onViewCertificate({
                              ...item,
                              docType: 'conference',
                            })
                          }
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-[rgba(201,168,76,0.3)] bg-[#0A0A0C] px-3.5 py-2 font-mono text-xs font-medium text-[#E2C779] transition-colors duration-250 ease-out hover:border-[#E2C779] hover:bg-[#18181D] sm:min-h-0 sm:py-1.5"
                        >
                          <Eye
                            className="h-3.5 w-3.5 text-[#C9A84C]"
                            strokeWidth={1.85}
                          />
                          <span>View Certificate</span>
                        </button>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
}
