import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Send,
  Terminal,
} from 'lucide-react';
import { PROJECT_INQUIRY_MAILTO } from '../config/contact';
import { CONTACT_CONFIG } from '../data/contact';
import { useTheme } from '../context/ThemeContext';
import GitHubIcon from './GitHubIcon';
import LinkedInIcon from './LinkedInIcon';
import SpotlightCard from './SpotlightCard';

const WHATSAPP_CONNECT_URL =
  'https://wa.me/919489421818?text=Hi%20Velvishal%2C%20I%20viewed%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you.';

export default function ContactSection() {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(CONTACT_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback copy if clipboard API is unavailable
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_CONFIG.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.section
      id="contact"
      data-section="contact"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="scroll-mt-24 py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(201,168,76,0.14)] pb-5">
          <div>
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-[#C9A84C]" strokeWidth={1.8} />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C9A84C]">
                06 // CONTACT
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#EAE8E1] sm:text-4xl">
              Let&apos;s Connect &amp; Build
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#96948C] sm:text-base">
              Open to hardware–firmware collaborations, embedded engineering
              project requests, and career opportunities.
            </p>
          </div>

          <span className="font-mono text-xs text-[#96948C]">
            DIRECT_CHANNELS // 03 ACTIVE
          </span>
        </div>

        {/* Balanced 3-Card Interactive Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* 1. Direct Email Card (Featured subtle gold-tinted highlight) */}
          <motion.div
            whileHover={{ y: -3 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <SpotlightCard
              onClick={() => {
                window.location.href = CONTACT_CONFIG.emailMailto;
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  window.location.href = CONTACT_CONFIG.emailMailto;
                }
              }}
              className={`group flex h-full cursor-pointer flex-col justify-between rounded-lg p-6 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A84C] ${
                isLight
                  ? '!border-[#9A6700]/40 bg-[linear-gradient(155deg,#FDF6E7_0%,#FFFFFF_62%)] shadow-[0_10px_28px_-14px_rgba(154,103,0,0.16)]'
                  : '!border-[rgba(226,199,121,0.34)] bg-[linear-gradient(155deg,rgba(201,168,76,0.09)_0%,#121215_58%)] shadow-[0_0_28px_-14px_rgba(201,168,76,0.22)]'
              }`}
            >
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2C779]/45 bg-[#0A0A0C] text-[#E2C779] shadow-[0_0_14px_rgba(201,168,76,0.16)]">
                    <Mail className="h-5 w-5" strokeWidth={1.85} />
                  </span>
                  <span className="rounded border border-[#E2C779]/35 bg-[#C9A84C]/12 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#F5E1A4]">
                    PRIMARY CHANNEL
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#EAE8E1]">
                  Direct Email
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <p className="break-all font-mono text-xs text-[#E2C779] sm:text-[13px]">
                    {CONTACT_CONFIG.email}
                  </p>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[28px] cursor-pointer items-center gap-1 rounded-md border border-[rgba(201,168,76,0.3)] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[11px] text-[#EAE8E1] transition-colors duration-250 ease-out hover:border-[#E2C779] hover:text-[#E2C779]"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3 w-3 text-[#E2C779]"
                          strokeWidth={2.2}
                        />
                        <span className="text-[#E2C779]">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy
                          className="h-3 w-3 text-[#C9A84C]"
                          strokeWidth={1.85}
                        />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#96948C]">
                  Launch your mail client with a pre-formatted greeting or copy
                  the address in one click.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[rgba(201,168,76,0.14)] pt-4">
                <a
                  href={CONTACT_CONFIG.emailMailto}
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#C9A84C] px-3.5 py-2 font-mono text-xs font-semibold text-[#0A0A0C] transition-colors duration-250 ease-out hover:bg-[#E2C779] sm:min-h-0"
                >
                  <span>Send an Email</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
                </a>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* 2. GitHub Card */}
          <motion.a
            href={CONTACT_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="block h-full"
          >
            <SpotlightCard className="group flex h-full flex-col justify-between rounded-lg p-6">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(201,168,76,0.24)] bg-[#0A0A0C] text-[#C9A84C] transition-colors duration-250 group-hover:border-[#E2C779]/60 group-hover:text-[#E2C779]">
                    <GitHubIcon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#96948C]">
                    CODE &amp; HARDWARE
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#EAE8E1] transition-colors duration-250 group-hover:text-[#E2C779]">
                  GitHub
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#96948C]">
                  Explore firmware, PCB &amp; Edge-AI repositories
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[rgba(201,168,76,0.12)] pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#E2C779]">
                  <span>Visit GitHub</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#C9A84C] transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </span>
                <span className="font-mono text-[11px] text-[#96948C]">
                  OPEN_PROFILE
                </span>
              </div>
            </SpotlightCard>
          </motion.a>

          {/* 3. LinkedIn Card */}
          <motion.a
            href={CONTACT_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="block h-full"
          >
            <SpotlightCard className="group flex h-full flex-col justify-between rounded-lg p-6">
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(201,168,76,0.24)] bg-[#0A0A0C] text-[#C9A84C] transition-colors duration-250 group-hover:border-[#E2C779]/60 group-hover:text-[#E2C779]">
                    <LinkedInIcon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#96948C]">
                    PROFESSIONAL NETWORK
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-[#EAE8E1] transition-colors duration-250 group-hover:text-[#E2C779]">
                  LinkedIn
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#96948C]">
                  Connect professionally &amp; view updates
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[rgba(201,168,76,0.12)] pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#E2C779]">
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#C9A84C] transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </span>
                <span className="font-mono text-[11px] text-[#96948C]">
                  OPEN_PROFILE
                </span>
              </div>
            </SpotlightCard>
          </motion.a>
        </div>

        {/* Prominent Request Project Inquiry Banner */}
        <SpotlightCard className="mt-6 flex flex-col items-start justify-between gap-4 rounded-lg p-5 sm:flex-row sm:items-center sm:p-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C9A84C]">
              COMMISSION_OR_PROTOTYPE
            </span>
            <h3 className="mt-1 font-display text-lg font-bold text-[#EAE8E1] sm:text-xl">
              Have a custom hardware, PCB, or embedded AI build in mind?
            </h3>
            <p className="mt-1 text-sm text-[#96948C]">
              Share your requirements and timeline to kick off a tailored
              engineering collaboration.
            </p>
          </div>

          <div className="flex w-full shrink-0 flex-wrap items-center gap-3 sm:w-auto">
            <a
              href={WHATSAPP_CONNECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border px-5 py-3 font-display text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 sm:flex-initial sm:text-[15px] ${
                isLight
                  ? 'border-[#E5E0D5] bg-[#FFFFFF] text-[#141416] shadow-[0_2px_10px_rgba(20,20,22,0.06)] hover:border-[#9A6700]/60 hover:bg-[#FAF9F6] hover:text-[#9A6700]'
                  : 'border-[rgba(201,168,76,0.34)] bg-[#0A0A0C] text-[#EAE8E1] shadow-[0_0_14px_rgba(201,168,76,0.1)] hover:border-[#E2C779] hover:bg-[#18181D] hover:text-[#E2C779]'
              }`}
            >
              <MessageCircle
                className={`h-4 w-4 shrink-0 ${
                  isLight ? 'text-[#9A6700]' : 'text-[#C9A84C]'
                }`}
                strokeWidth={1.9}
              />
              <span className="whitespace-nowrap">Message on WhatsApp</span>
            </a>

            <a
              href={PROJECT_INQUIRY_MAILTO}
              className={`group relative inline-flex min-h-[46px] flex-1 items-center justify-center gap-2.5 overflow-hidden rounded-xl border px-6 py-3 font-display text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 sm:flex-initial sm:text-[15px] ${
                isLight
                  ? 'border-[#9A6700]/60 bg-gradient-to-r from-[#FDF6E7] via-[#F8EBC7] to-[#FDF6E7] text-[#7D5300] shadow-[0_2px_12px_rgba(154,103,0,0.14)] hover:border-[#9A6700] hover:from-[#F8EBC7] hover:to-[#F2DFAD] hover:text-[#5E3E00] hover:shadow-[0_6px_20px_rgba(154,103,0,0.22)]'
                  : 'border-[#E2C779]/55 bg-gradient-to-r from-[#2A200E]/95 via-[#352711]/95 to-[#261D0D]/95 text-[#F5E1A4] shadow-[0_0_16px_rgba(201,168,76,0.22),inset_0_1px_0_rgba(245,225,164,0.18)] hover:border-[#F0D78C] hover:from-[#3A2C13] hover:to-[#473517] hover:text-[#FFF5D6] hover:shadow-[0_0_26px_rgba(226,199,121,0.38),inset_0_1px_0_rgba(255,245,214,0.3)]'
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-[140%]"
              />
              <Send
                className={`relative z-10 h-4 w-4 transition-colors duration-300 ${
                  isLight
                    ? 'text-[#9A6700] group-hover:text-[#5E3E00]'
                    : 'text-[#F5E1A4] group-hover:text-[#FFF5D6]'
                }`}
                strokeWidth={1.9}
              />
              <span className="relative z-10 whitespace-nowrap">
                Request Project
              </span>
            </a>
          </div>
        </SpotlightCard>
      </div>
    </motion.section>
  );
}
