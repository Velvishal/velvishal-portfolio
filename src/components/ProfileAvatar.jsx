import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const AVATAR_SPRING = {
  type: 'spring',
  stiffness: 220,
  damping: 28,
  mass: 0.9,
};

const PROFILE_SOURCES = ['/profile.jpeg', '/profile.jpg'];

const DARK_ORBIT_GRADIENT =
  'conic-gradient(from 0deg, rgba(201, 168, 76, 0.14) 0deg, rgba(201, 168, 76, 0.14) 235deg, #C9A84C 288deg, #E2C779 318deg, #C9A84C 342deg, rgba(201, 168, 76, 0.14) 360deg)';

const LIGHT_ORBIT_GRADIENT =
  'conic-gradient(from 0deg, rgba(154, 103, 0, 0.16) 0deg, rgba(154, 103, 0, 0.16) 235deg, #9A6700 288deg, #C9A84C 318deg, #9A6700 342deg, rgba(154, 103, 0, 0.16) 360deg)';

export default function ProfileAvatar({ variant = 'hero' }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const [sourceIndex, setSourceIndex] = useState(0);
  const [showFallback, setShowFallback] = useState(false);

  const isHero = variant === 'hero';
  const orbitGradient = isLight ? LIGHT_ORBIT_GRADIENT : DARK_ORBIT_GRADIENT;

  const handleImgError = () => {
    if (sourceIndex < PROFILE_SOURCES.length - 1) {
      setSourceIndex((prev) => prev + 1);
    } else {
      setShowFallback(true);
    }
  };

  return (
    <motion.div
      layoutId="velvishal-avatar"
      data-hero-portrait={isHero ? 'true' : undefined}
      transition={AVATAR_SPRING}
      style={{ borderRadius: isHero ? 24 : 9999 }}
      className={
        isHero
          ? 'group/avatar relative flex h-48 w-36 items-center justify-center rounded-3xl sm:h-56 sm:w-44 md:h-60 md:w-48'
          : 'relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full sm:h-10 sm:w-10'
      }
    >
      {/* Mild synced outer ambient halo (hero only, max 18%-22% opacity) */}
      {isHero && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 flex items-center justify-center overflow-hidden rounded-[2rem] opacity-[0.18] blur-xl transition-opacity duration-250 ease-out group-hover/avatar:opacity-[0.22]"
        >
          <span
            className="h-[185%] w-[185%] shrink-0 animate-orbit-gold"
            style={{ background: orbitGradient }}
          />
        </span>
      )}

      {/* Subtle outer thin brushed-gold hairline frame (hero only) */}
      {isHero && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-1.5 rounded-[calc(1.5rem+6px)] border transition-colors duration-250 ease-out ${
            isLight
              ? 'border-[#9A6700]/28 group-hover/avatar:border-[#9A6700]/45'
              : 'border-[#C9A84C]/22 group-hover/avatar:border-[#C9A84C]/35'
          }`}
        />
      )}

      {/* Border shell: Hero uses p-[1.5px] orbiting conic-gradient beam; Navbar stays calm circular ring */}
      <div
        className={
          isHero
            ? 'relative h-full w-full overflow-hidden rounded-3xl p-[1.5px]'
            : `relative h-full w-full overflow-hidden rounded-full border ${
                isLight
                  ? 'border-[#9A6700]/65 bg-[#FFFFFF] shadow-[0_2px_10px_rgba(154,103,0,0.16)]'
                  : 'border-[#C9A84C]/70 bg-[#121215] shadow-[0_0_12px_rgba(201,168,76,0.18)]'
              }`
        }
      >
        {/* Rotating conic-gradient border gleam layer behind photo (hero only) */}
        {isHero && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-85 transition-opacity duration-250 ease-out group-hover/avatar:opacity-100"
          >
            <span
              className="h-[175%] w-[175%] shrink-0 animate-orbit-gold"
              style={{ background: orbitGradient }}
            />
          </span>
        )}

        {/* Inner Portrait Container */}
        <div
          className={
            isHero
              ? `relative z-10 h-full w-full overflow-hidden rounded-[calc(1.5rem-1.5px)] ${
                  isLight ? 'bg-[#FFFFFF]' : 'bg-[#121215]'
                }`
              : `relative z-10 h-full w-full overflow-hidden rounded-full ${
                  isLight ? 'bg-[#FFFFFF]' : 'bg-[#121215]'
                }`
          }
        >
          {!showFallback ? (
            <img
              src={PROFILE_SOURCES[sourceIndex]}
              alt="Velvishal Sathya"
              onError={handleImgError}
              className="h-full w-full object-cover object-[50%_15%]"
              draggable={false}
            />
          ) : (
            <div
              className={`flex h-full w-full items-center justify-center font-display font-semibold tracking-wider ${
                isLight
                  ? 'bg-[#FDF6E7] text-[#9A6700]'
                  : 'bg-[#121215] text-[#E2C779]'
              }`}
            >
              <span className={isHero ? 'text-4xl' : 'text-xs'}>VS</span>
            </div>
          )}

          {/* Subtle inner-edge vignette */}
          <span
            aria-hidden="true"
            className={
              isHero
                ? isLight
                  ? 'pointer-events-none absolute inset-0 rounded-[calc(1.5rem-1.5px)] shadow-[inset_0_0_18px_rgba(20,20,22,0.16)]'
                  : 'pointer-events-none absolute inset-0 rounded-[calc(1.5rem-1.5px)] bg-gradient-to-t from-[#0A0A0C]/45 via-transparent to-[#0A0A0C]/15 shadow-[inset_0_0_24px_rgba(10,10,12,0.55)]'
                : isLight
                  ? 'pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_6px_rgba(20,20,22,0.12)]'
                  : 'pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_10px_rgba(10,10,12,0.45)]'
            }
          />
        </div>
      </div>
    </motion.div>
  );
}
