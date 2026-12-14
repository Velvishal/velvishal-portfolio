import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cpu, FileText, Menu, Moon, Send, Sun, X } from 'lucide-react';
import { PROJECT_INQUIRY_MAILTO } from '../config/contact';
import { useTheme } from '../context/ThemeContext';
import { NAV_SECTIONS } from '../data/sections';
import ProfileAvatar from './ProfileAvatar';

const TRANSITION = { duration: 0.25, ease: 'easeOut' };

export default function Navbar({
  activeTab,
  isAvatarDocked,
  onNavigate,
  onOpenResume,
}) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const handleLinkClick = (id) => {
    if (mobileOpen) {
      document.body.style.overflow = '';
      setMobileOpen(false);
      if (scrollTimerRef.current) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        onNavigate(id);
      }, 150);
      return;
    }
    onNavigate(id);
  };

  const handleMobileLinkClick = (e, id) => {
    e.preventDefault();
    document.body.style.overflow = '';
    setMobileOpen(false);
    if (scrollTimerRef.current) {
      window.clearTimeout(scrollTimerRef.current);
    }
    scrollTimerRef.current = window.setTimeout(() => {
      onNavigate(id);
    }, 150);
  };

  const requestBtnClass = isLight
    ? 'border-[#9A6700]/60 bg-gradient-to-r from-[#FDF6E7] via-[#F8EBC7] to-[#FDF6E7] text-[#7D5300] shadow-[0_2px_12px_rgba(154,103,0,0.14)] hover:border-[#9A6700] hover:from-[#F8EBC7] hover:to-[#F2DFAD] hover:text-[#5E3E00] hover:shadow-[0_6px_20px_rgba(154,103,0,0.22)]'
    : 'border-[#E2C779]/55 bg-gradient-to-r from-[#2A200E]/95 via-[#352711]/95 to-[#261D0D]/95 text-[#F5E1A4] shadow-[0_0_16px_rgba(201,168,76,0.22),inset_0_1px_0_rgba(245,225,164,0.18)] hover:border-[#F0D78C] hover:from-[#3A2C13] hover:to-[#473517] hover:text-[#FFF5D6] hover:shadow-[0_0_26px_rgba(226,199,121,0.38),inset_0_1px_0_rgba(255,245,214,0.3)]';

  const requestIconClass = isLight
    ? 'text-[#9A6700] group-hover:text-[#5E3E00]'
    : 'text-[#F5E1A4] group-hover:text-[#FFF5D6]';

  const resumeBtnClass = isLight
    ? 'border-[#D6CFC2] bg-gradient-to-r from-[#FFFFFF] to-[#F7F4EC] text-[#141416] shadow-[0_2px_10px_rgba(20,20,22,0.06)] hover:border-[#9A6700]/75 hover:from-[#FFFFFF] hover:to-[#FDF6E7] hover:text-[#9A6700] hover:shadow-[0_4px_16px_rgba(154,103,0,0.14)]'
    : 'border-[#E8DFC8]/45 bg-gradient-to-r from-[#1E1D1A]/95 to-[#27241D]/95 text-[#F5F1E6] shadow-[0_0_14px_rgba(232,223,200,0.14),inset_0_1px_0_rgba(255,255,255,0.14)] hover:border-[#E2C779]/80 hover:bg-[#2E2A20] hover:from-[#2E2A20] hover:to-[#2E2A20] hover:text-white hover:shadow-[0_0_24px_rgba(226,199,121,0.3),inset_0_1px_0_rgba(255,255,255,0.24)]';

  const resumeIconClass = isLight
    ? 'text-[#4B5563] group-hover:text-[#9A6700]'
    : 'text-[#E8DFC8] group-hover:text-white';

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b backdrop-blur-md transition-colors duration-300 ${
        isLight
          ? 'border-[#E5E0D5] bg-[#FAF9F6]/88 shadow-[0_1px_16px_rgba(20,20,22,0.05)]'
          : 'border-[rgba(201,168,76,0.16)] bg-[#0A0A0C]/85'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-3 px-4 sm:h-[78px] sm:px-6 lg:h-[84px] lg:px-8 xl:px-10">
        {/* Brand Identity + Dockable Avatar Slot */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group flex min-w-0 shrink-0 items-center gap-3 focus:outline-none"
        >
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center">
            {isAvatarDocked ? (
              <ProfileAvatar variant="navbar" />
            ) : (
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-250 ease-out ${
                  isLight
                    ? 'border-[#E5E0D5] bg-[#FFFFFF] text-[#9A6700] group-hover:border-[#9A6700]/65'
                    : 'border-[rgba(201,168,76,0.26)] bg-[#121215] text-[#C9A84C] group-hover:border-[#C9A84C]/65 group-hover:text-[#E2C779]'
                }`}
              >
                <Cpu className="h-[18px] w-[18px]" strokeWidth={1.75} />
              </span>
            )}
          </div>

          <div className="flex min-w-0 flex-col">
            <span className="truncate font-display text-base font-semibold tracking-[0.07em] text-[#F6F1E5] sm:text-lg lg:text-base xl:text-lg">
              VELVISHAL SATHYA
            </span>
            <span className="truncate font-mono text-[10px] uppercase tracking-[0.15em] text-[#ABA79E] sm:text-xs lg:text-[10px] xl:text-xs">
              ECE // EMBEDDED &amp; VLSI
            </span>
          </div>
        </a>

        {/* Desktop Navigation (Single line across 1024px+ and spacious 1280px+) */}
        <nav
          aria-label="Primary"
          className="hidden items-center lg:flex lg:gap-0.5 xl:gap-1.5"
        >
          {NAV_SECTIONS.map((section) => {
            const isActive = activeTab === section.id;
            return (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(section.id);
                }}
                className={`relative whitespace-nowrap rounded-xl px-2.5 py-1.5 text-sm font-medium transition-colors duration-250 ease-out xl:px-3.5 xl:py-2 xl:text-[15px] 2xl:text-base ${
                  isActive
                    ? isLight
                      ? 'font-semibold text-[#9A6700]'
                      : 'font-semibold text-[#F8E7B5]'
                    : isLight
                      ? 'text-[#4B5563] hover:text-[#141416]'
                      : 'text-[#C2BEB4] hover:text-[#FFF8E7]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={TRANSITION}
                    className={`absolute inset-0 -z-10 rounded-xl border ${
                      isLight
                        ? 'border-[#9A6700]/35 bg-[#FDF6E7] shadow-[0_2px_10px_rgba(154,103,0,0.08)]'
                        : 'border-[#E2C779]/50 bg-[#C9A84C]/16 shadow-[0_0_16px_rgba(201,168,76,0.14)]'
                    }`}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {isActive && (
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isLight
                          ? 'bg-[#9A6700]'
                          : 'bg-[#E2C779] shadow-[0_0_8px_rgba(226,199,121,0.8)]'
                      }`}
                    />
                  )}
                  {section.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Right Action Group: Desktop CTAs + Theme Toggle + Tablet/Mobile Drawer Toggle */}
        <div className="flex shrink-0 items-center gap-2 xl:gap-2.5">
          <a
            href={PROJECT_INQUIRY_MAILTO}
            className={`group relative hidden items-center gap-2 overflow-hidden whitespace-nowrap rounded-xl border px-3 py-2 font-mono text-[13px] font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 lg:inline-flex xl:px-4 xl:py-2.5 xl:text-sm ${requestBtnClass}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-[140%]"
            />
            <Send
              className={`relative z-10 h-4 w-4 transition-colors duration-300 ${requestIconClass}`}
              strokeWidth={1.9}
            />
            <span className="relative z-10">Request Project</span>
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className={`group relative hidden cursor-pointer items-center gap-2 overflow-hidden whitespace-nowrap rounded-xl border px-3 py-2 font-mono text-[13px] font-semibold uppercase tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 lg:inline-flex xl:px-4 xl:py-2.5 xl:text-sm ${resumeBtnClass}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-[140%]"
            />
            <FileText
              className={`relative z-10 h-4 w-4 transition-colors duration-300 ${resumeIconClass}`}
              strokeWidth={1.9}
            />
            <span className="relative z-10">Resume</span>
          </button>

          {/* Desktop Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            className={`hidden h-10 w-10 cursor-pointer items-center justify-center rounded-xl border transition-all duration-250 ease-out lg:inline-flex xl:h-[42px] xl:w-[42px] ${
              isLight
                ? 'border-[#E5E0D5] bg-[#FFFFFF] text-[#9A6700] shadow-xs hover:border-[#9A6700]/65 hover:bg-[#FDF6E7]'
                : 'border-[rgba(201,168,76,0.28)] bg-[#121215] text-[#E2C779] hover:border-[#E2C779]/65 hover:bg-[#18181D] hover:shadow-[0_0_14px_rgba(201,168,76,0.16)]'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isLight ? (
                <motion.span
                  key="moon"
                  initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex"
                >
                  <Moon className="h-[17px] w-[17px]" strokeWidth={1.9} />
                </motion.span>
              ) : (
                <motion.span
                  key="sun"
                  initial={{ opacity: 0, rotate: 30, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -30, scale: 0.8 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex"
                >
                  <Sun className="h-[17px] w-[17px]" strokeWidth={1.9} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Mobile/Tablet Hamburger Button */}
          <button
            type="button"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border transition-colors duration-250 ease-out lg:hidden ${
              isLight
                ? 'border-[#E5E0D5] bg-[#FFFFFF] text-[#141416] hover:border-[#9A6700]/60 hover:text-[#9A6700]'
                : 'border-[rgba(201,168,76,0.24)] bg-[#121215] text-[#F5F2EB] hover:border-[#C9A84C]/65 hover:text-[#E2C779]'
            }`}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.85} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.85} />
            )}
          </button>
        </div>
      </div>

      {/* Tablet & Mobile Glass Slide-Down Drawer (< lg) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={TRANSITION}
            className={`absolute left-0 right-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t backdrop-blur-md lg:hidden ${
              isLight
                ? 'border-[#E5E0D5] bg-[#FAF9F6]/96 shadow-[0_24px_60px_-15px_rgba(20,20,22,0.14)]'
                : 'border-[rgba(201,168,76,0.16)] bg-[#0A0A0C]/95 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]'
            }`}
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4 sm:px-6">
              {NAV_SECTIONS.map((section) => {
                const isActive = activeTab === section.id;
                return (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    onClick={(e) => handleMobileLinkClick(e, section.id)}
                    className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-3 text-base font-medium transition-all duration-250 ease-out ${
                      isActive
                        ? isLight
                          ? 'border-[#9A6700]/40 bg-[#FDF6E7] font-semibold text-[#9A6700]'
                          : 'border-[#E2C779]/50 bg-[#C9A84C]/16 font-semibold text-[#F8E7B5] shadow-[0_0_16px_rgba(201,168,76,0.12)]'
                        : isLight
                          ? 'border-transparent text-[#4B5563] hover:border-[#E5E0D5] hover:bg-[#FFFFFF] hover:text-[#141416]'
                          : 'border-transparent text-[#C2BEB4] hover:border-[rgba(201,168,76,0.18)] hover:bg-[#121215]/80 hover:text-[#FFF8E7]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {isActive && (
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isLight
                              ? 'bg-[#9A6700]'
                              : 'bg-[#E2C779] shadow-[0_0_8px_rgba(226,199,121,0.8)]'
                          }`}
                        />
                      )}
                      <span>{section.label}</span>
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        isActive
                          ? isLight
                            ? 'text-[#9A6700]'
                            : 'text-[#E2C779]'
                          : isLight
                            ? 'text-[#4B5563]'
                            : 'text-[#ABA79E]'
                      }`}
                    >
                      {section.code.split(' ')[0]}
                    </span>
                  </a>
                );
              })}

              {/* Mobile / Tablet Theme Switcher */}
              <button
                type="button"
                onClick={toggleTheme}
                className={`mt-2 flex min-h-[48px] w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-2.5 font-mono text-xs font-medium transition-colors duration-250 ${
                  isLight
                    ? 'border-[#E5E0D5] bg-[#FFFFFF] text-[#141416] hover:border-[#9A6700]/60'
                    : 'border-[rgba(201,168,76,0.22)] bg-[#121215] text-[#EAE8E1] hover:border-[#C9A84C]/55'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {isLight ? (
                    <Moon className="h-4 w-4 text-[#9A6700]" strokeWidth={1.9} />
                  ) : (
                    <Sun className="h-4 w-4 text-[#E2C779]" strokeWidth={1.9} />
                  )}
                  <span>
                    {isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
                  </span>
                </span>
                <span
                  className={`rounded px-2 py-0.5 text-[10px] uppercase ${
                    isLight
                      ? 'bg-[#FDF6E7] text-[#9A6700]'
                      : 'bg-[#0A0A0C] text-[#C9A84C]'
                  }`}
                >
                  {isLight ? 'LIGHT' : 'DARK'}
                </span>
              </button>

              <div className="mt-2 flex flex-col gap-2.5 border-t border-[rgba(201,168,76,0.14)] pt-3.5">
                <a
                  href={PROJECT_INQUIRY_MAILTO}
                  onClick={() => setMobileOpen(false)}
                  className={`group relative inline-flex min-h-[48px] w-full items-center justify-center gap-2 overflow-hidden rounded-xl border px-4 py-2.5 font-mono text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${requestBtnClass}`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-[140%]"
                  />
                  <Send
                    className={`relative z-10 h-4 w-4 transition-colors duration-300 ${requestIconClass}`}
                    strokeWidth={1.9}
                  />
                  <span className="relative z-10">Request Project</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenResume();
                  }}
                  className={`group relative inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl border px-4 py-2.5 font-mono text-sm font-semibold uppercase tracking-wide transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${resumeBtnClass}`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-[140%]"
                  />
                  <FileText
                    className={`relative z-10 h-4 w-4 transition-colors duration-300 ${resumeIconClass}`}
                    strokeWidth={1.9}
                  />
                  <span className="relative z-10">Resume</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
