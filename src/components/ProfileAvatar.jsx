import { useState } from 'react';
import { motion } from 'framer-motion';

const AVATAR_SPRING = {
  type: 'spring',
  stiffness: 220,
  damping: 28,
  mass: 0.9,
};

const PROFILE_SOURCES = ['/profile.jpeg', '/profile.jpg'];

const ORBIT_CONIC_GRADIENT =
  'conic-gradient(from 0deg, rgba(201, 168, 76, 0.14) 0deg, rgba(201, 168, 76, 0.14) 235deg, #C9A84C 288deg, #E2C779 318deg, #C9A84C 342deg, rgba(201, 168, 76, 0.14) 360deg)';

export default function ProfileAvatar({ variant = 'hero' }) {
  const [sourceIndex, setSourceIndex] = useState(0);
  const [showFallback, setShowFallback] = useState(false);

  const isHero = variant === 'hero';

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
          : 'relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full'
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
            style={{ background: ORBIT_CONIC_GRADIENT }}
          />
        </span>
      )}

      {/* Subtle outer thin brushed-gold hairline frame (hero only) */}
      {isHero && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1.5 rounded-[calc(1.5rem+6px)] border border-[#C9A84C]/22 transition-colors duration-250 ease-out group-hover/avatar:border-[#C9A84C]/35"
        />
      )}

      {/* Border shell: Hero uses p-[1.5px] orbiting conic-gradient beam; Navbar stays calm circular ring */}
      <div
        className={
          isHero
            ? 'relative h-full w-full overflow-hidden rounded-3xl p-[1.5px]'
            : 'relative h-full w-full overflow-hidden rounded-full border border-[#C9A84C]/70 bg-[#121215] shadow-[0_0_12px_rgba(201,168,76,0.18)]'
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
              style={{ background: ORBIT_CONIC_GRADIENT }}
            />
          </span>
        )}

        {/* Inner Portrait Container */}
        <div
          className={
            isHero
              ? 'relative z-10 h-full w-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-[#121215]'
              : 'relative z-10 h-full w-full overflow-hidden rounded-full bg-[#121215]'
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
            <div className="flex h-full w-full items-center justify-center bg-[#121215] font-display font-semibold tracking-wider text-[#E2C779]">
              <span className={isHero ? 'text-4xl' : 'text-xs'}>VS</span>
            </div>
          )}

          {/* Subtle dark inner-edge vignette for seamless obsidian blend */}
          <span
            aria-hidden="true"
            className={
              isHero
                ? 'pointer-events-none absolute inset-0 rounded-[calc(1.5rem-1.5px)] bg-gradient-to-t from-[#0A0A0C]/45 via-transparent to-[#0A0A0C]/15 shadow-[inset_0_0_24px_rgba(10,10,12,0.55)]'
                : 'pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_10px_rgba(10,10,12,0.45)]'
            }
          />
        </div>
      </div>
    </motion.div>
  );
}
