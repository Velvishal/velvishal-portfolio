import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function HeroBackdrop() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  const primaryStroke = isLight ? '#9A6700' : '#C9A84C';
  const secondaryStroke = isLight ? '#4B5563' : '#E2C779';
  const viaFill = isLight ? '#FAF9F6' : '#0A0A0C';
  const waveOpacity = isLight ? 'opacity-[0.12]' : 'opacity-[0.14]';
  const traceOpacity = isLight ? 'opacity-[0.11]' : 'opacity-[0.13]';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      style={{
        maskImage:
          'radial-gradient(ellipse 80% 70% at 50% 45%, black 22%, transparent 82%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 80% 70% at 50% 45%, black 22%, transparent 82%)',
      }}
    >
      {/* Wide Sweeping Brushed-Gold Oscilloscope Waveforms */}
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        className={`absolute inset-0 h-full w-full ${waveOpacity}`}
      >
        <motion.path
          d="M -240 210 C -180 145, -120 145, -60 210 C 0 275, 60 275, 120 210 C 180 145, 240 145, 300 210 C 360 275, 420 275, 480 210 C 540 145, 600 145, 660 210 C 720 275, 780 275, 840 210 C 900 145, 960 145, 1020 210 C 1080 275, 1140 275, 1200 210 C 1260 145, 1320 145, 1380 210 C 1440 275, 1500 275, 1560 210 C 1620 145, 1680 145, 1740 210"
          fill="none"
          stroke={primaryStroke}
          strokeWidth="1.2"
          animate={{ x: [0, -360] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
        />

        <motion.path
          d="M -360 245 C -315 295, -270 195, -225 245 C -180 295, -135 195, -90 245 C -45 295, 0 195, 45 245 C 90 295, 135 195, 180 245 C 225 295, 270 195, 315 245 C 360 295, 405 195, 450 245 C 495 295, 540 195, 585 245 C 630 295, 675 195, 720 245 C 765 295, 810 195, 855 245 C 900 295, 945 195, 990 245 C 1035 295, 1080 195, 1125 245 C 1170 295, 1215 195, 1260 245 C 1305 295, 1350 195, 1395 245 C 1440 295, 1485 195, 1530 245 C 1575 295, 1620 195, 1665 245 C 1710 295, 1755 195, 1800 245"
          fill="none"
          stroke={secondaryStroke}
          strokeWidth="0.9"
          strokeOpacity="0.65"
          animate={{ x: [-360, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {/* Ultra-Faint Architectural PCB Trace Lines + Calm Signal Pulses */}
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMid slice"
        className={`absolute inset-0 h-full w-full ${traceOpacity}`}
      >
        <g fill="none" stroke={primaryStroke} strokeWidth="1" strokeOpacity="0.55">
          <path d="M 0 130 L 160 130 L 210 180 L 340 180" />
          <path d="M 0 156 L 145 156 L 195 206 L 310 206" />
          <path d="M 0 410 L 180 410 L 235 355 L 365 355" />
          <circle cx="340" cy="180" r="3" fill={viaFill} />
          <circle cx="310" cy="206" r="2.5" fill={viaFill} />
          <circle cx="365" cy="355" r="3" fill={viaFill} />
        </g>

        <motion.path
          d="M 0 130 L 160 130 L 210 180 L 340 180"
          fill="none"
          stroke={secondaryStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="28 380"
          animate={{ strokeDashoffset: [408, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M 0 410 L 180 410 L 235 355 L 365 355"
          fill="none"
          stroke={secondaryStroke}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="24 380"
          animate={{ strokeDashoffset: [404, 0] }}
          transition={{
            duration: 7.5,
            repeat: Infinity,
            ease: 'linear',
            delay: 2.2,
          }}
        />

        <g fill="none" stroke={primaryStroke} strokeWidth="1" strokeOpacity="0.55">
          <path d="M 1440 145 L 1280 145 L 1225 200 L 1095 200" />
          <path d="M 1440 390 L 1265 390 L 1210 335 L 1080 335" />
          <path d="M 1440 416 L 1280 416 L 1225 361 L 1110 361" />
          <circle cx="1095" cy="200" r="3" fill={viaFill} />
          <circle cx="1080" cy="335" r="3" fill={viaFill} />
          <circle cx="1110" cy="361" r="2.5" fill={viaFill} />
        </g>

        <motion.path
          d="M 1440 145 L 1280 145 L 1225 200 L 1095 200"
          fill="none"
          stroke={secondaryStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="28 380"
          animate={{ strokeDashoffset: [408, 0] }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'linear',
            delay: 1.1,
          }}
        />
        <motion.path
          d="M 1440 390 L 1265 390 L 1210 335 L 1080 335"
          fill="none"
          stroke={secondaryStroke}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="24 380"
          animate={{ strokeDashoffset: [404, 0] }}
          transition={{
            duration: 6.2,
            repeat: Infinity,
            ease: 'linear',
            delay: 3.4,
          }}
        />
      </svg>
    </div>
  );
}
