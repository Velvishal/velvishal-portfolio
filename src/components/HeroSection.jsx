import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Award,
  BookOpen,
  Cpu,
  FileText,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { PROJECT_INQUIRY_MAILTO } from '../config/contact';
import { useTheme } from '../context/ThemeContext';
import HeroBackdrop from './HeroBackdrop';
import ProfileAvatar from './ProfileAvatar';

const CREDENTIALS = [
  { label: '1 Indian Patent', icon: ShieldCheck },
  { label: '2 Best Paper Awards', icon: Award },
  { label: '4 Conference Papers', icon: BookOpen },
  { label: '7+ Core Builds', icon: Cpu },
];

export default function HeroSection({
  isAvatarDocked,
  onExploreProjects,
  onOpenResume,
}) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  return (
    <section
      id="home"
      data-section="home"
      className="relative scroll-mt-24 overflow-x-clip overflow-y-hidden border-b border-[rgba(201,168,76,0.14)] pt-16 pb-14 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24"
    >
      {/* Non-interactive ambient oscilloscope & PCB trace backdrop */}
      <HeroBackdrop />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Fixed-size passport portrait slot prevents layout jump when docking to navbar */}
          <div className="relative flex h-48 w-36 items-center justify-center sm:h-56 sm:w-44 md:h-60 md:w-48">
            {!isAvatarDocked ? (
              <ProfileAvatar variant="hero" />
            ) : (
              <div
                aria-hidden="true"
                className="h-48 w-36 rounded-3xl border border-dashed border-[rgba(201,168,76,0.14)] sm:h-56 sm:w-44 md:h-60 md:w-48"
              />
            )}
          </div>

          {/* Monospace Status Tag */}
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[rgba(201,168,76,0.18)] bg-[#121215]/90 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[#96948C] sm:mt-7 sm:text-[11px] sm:tracking-[0.16em]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
            <span>Hardware &amp; Systems Architecture</span>
          </div>

          {/* Name — Brushed Metallic Signature */}
          <h1
            className={`mt-4 bg-[length:200%_auto] bg-[position:0%_50%] bg-clip-text font-display text-3xl font-bold tracking-[0.06em] text-transparent transition-[background-position] duration-1000 ease-out hover:bg-[position:100%_50%] sm:text-5xl sm:tracking-[0.08em] lg:text-6xl lg:leading-[1.06] ${
              isLight
                ? 'bg-[linear-gradient(105deg,#141416_0%,#4A3408_40%,#9A6700_58%,#141416_100%)] drop-shadow-[0_2px_12px_rgba(154,103,0,0.12)]'
                : 'bg-[linear-gradient(105deg,#FFFDF7_0%,#F2E2B6_35%,#FFF8E4_50%,#D4B66A_72%,#F2E2B6_100%)] drop-shadow-[0_0_22px_rgba(201,168,76,0.16)]'
            }`}
          >
            VELVISHAL SATHYA
          </h1>

          {/* Subtitle */}
          <p className="mt-3 font-display text-sm font-medium tracking-wide text-[#C9A84C] sm:text-base lg:text-lg">
            Embedded Systems &bull; IoT &bull; PCB Design &bull; VLSI &amp; Edge AI Engineer
          </p>

          {/* Concise 2-line engineering intro */}
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#96948C] sm:text-base">
            Architecting real-time hardware–software platforms from custom multi-layer PCBs and FPGA logic to bare-metal firmware. Engineered for deterministic reliability across Industrial IoT, robotics, and edge intelligence.
          </p>

          {/* Interactive Credential Strip */}
          <div className="mt-7 grid w-full max-w-md grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:max-w-none sm:flex-wrap sm:items-center sm:justify-center sm:gap-3">
            {CREDENTIALS.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[rgba(201,168,76,0.16)] bg-[#121215] px-2.5 py-2 font-mono text-[11px] text-[#EAE8E1] transition-colors duration-250 ease-out hover:border-[#C9A84C]/55 hover:bg-[#18181D] hover:text-[#E2C779] sm:min-h-0 sm:px-3 sm:py-1.5 sm:text-xs"
                >
                  <Icon
                    className="h-3.5 w-3.5 shrink-0 text-[#C9A84C]"
                    strokeWidth={1.8}
                  />
                  <span className="truncate">{item.label}</span>
                </motion.div>
              );
            })}
          </div>

          {/* 3-Button CTA Row */}
          <div className="mt-8 flex w-full max-w-md flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={onExploreProjects}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C9A84C] px-6 py-3.5 font-display text-sm font-semibold text-[#0A0A0C] shadow-[0_6px_24px_-6px_rgba(201,168,76,0.4)] transition-colors duration-250 ease-out hover:bg-[#E2C779] sm:w-auto sm:text-[15px]"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={2} />
            </motion.button>

            <a
              href={PROJECT_INQUIRY_MAILTO}
              className={`group relative inline-flex min-h-[44px] w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl border px-6 py-3.5 font-display text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 sm:w-auto sm:text-[15px] ${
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
              <span className="relative z-10">Request Project</span>
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className={`group relative inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-xl border px-6 py-3.5 font-display text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 sm:w-auto sm:text-[15px] ${
                isLight
                  ? 'border-[#D6CFC2] bg-gradient-to-r from-[#FFFFFF] to-[#F7F4EC] text-[#141416] shadow-[0_2px_10px_rgba(20,20,22,0.06)] hover:border-[#9A6700]/75 hover:from-[#FFFFFF] hover:to-[#FDF6E7] hover:text-[#9A6700] hover:shadow-[0_4px_16px_rgba(154,103,0,0.14)]'
                  : 'border-[#E8DFC8]/45 bg-gradient-to-r from-[#1E1D1A]/95 to-[#27241D]/95 text-[#F5F1E6] shadow-[0_0_14px_rgba(232,223,200,0.14),inset_0_1px_0_rgba(255,255,255,0.14)] hover:border-[#E2C779]/80 hover:bg-[#2E2A20] hover:from-[#2E2A20] hover:to-[#2E2A20] hover:text-white hover:shadow-[0_0_24px_rgba(226,199,121,0.3),inset_0_1px_0_rgba(255,255,255,0.24)]'
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-[140%]"
              />
              <FileText
                className={`relative z-10 h-4 w-4 transition-colors duration-300 ${
                  isLight
                    ? 'text-[#4B5563] group-hover:text-[#9A6700]'
                    : 'text-[#E8DFC8] group-hover:text-white'
                }`}
                strokeWidth={1.9}
              />
              <span className="relative z-10">View Resume</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
