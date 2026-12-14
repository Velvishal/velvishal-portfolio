import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function EceBlueprintWatermarks({ containerRef }) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const prefersReducedMotion = useReducedMotion();

  const primaryStroke = isLight ? '#9A6700' : '#C9A84C';
  const accentStroke = isLight ? '#7D5300' : '#E2C779';
  const opacityClass = isLight ? 'opacity-[0.075]' : 'opacity-[0.07]';
  const solderOpacityClass = isLight ? 'opacity-[0.07]' : 'opacity-[0.065]';

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxDownSlow = useTransform(scrollYProgress, [0, 1], [-40, 40]);
  const parallaxUpSlow = useTransform(scrollYProgress, [0, 1], [38, -38]);
  const parallaxDownMid = useTransform(scrollYProgress, [0, 1], [-48, 48]);
  const parallaxUpMid = useTransform(scrollYProgress, [0, 1], [44, -44]);

  const pulseTransition = prefersReducedMotion
    ? undefined
    : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden select-none md:block"
    >
      {/* 1. Digital Multimeter — Outer Right Margin (About zone) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxDownSlow }}
        className={`absolute right-2 top-[5%] w-36 ${opacityClass} lg:right-5 lg:w-44 xl:right-10 xl:w-48`}
      >
        <svg
          viewBox="0 0 180 240"
          fill="none"
          stroke={primaryStroke}
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-auto w-full"
        >
          {/* Meter Body Outline */}
          <rect x="34" y="16" width="112" height="178" rx="14" />
          <rect x="42" y="24" width="96" height="162" rx="9" strokeOpacity="0.45" />
          {/* LCD Readout Frame */}
          <rect x="52" y="34" width="76" height="36" rx="4" stroke={accentStroke} />
          <path d="M62 56 H70 M76 56 H84 M92 56 L96 46 L100 56 M106 48 H118" strokeOpacity="0.6" />
          {/* Rotary Selector Dial */}
          <circle cx="90" cy="116" r="28" />
          <circle cx="90" cy="116" r="20" strokeOpacity="0.45" />
          <line x1="76" y1="102" x2="104" y2="130" stroke={accentStroke} />
          {/* Dial Detent Ticks */}
          <line x1="90" y1="82" x2="90" y2="85" />
          <line x1="114" y1="92" x2="112" y2="94" />
          <line x1="124" y1="116" x2="121" y2="116" />
          <line x1="66" y1="92" x2="68" y2="94" />
          <line x1="56" y1="116" x2="59" y2="116" />
          {/* Terminal Jacks (VΩ, COM, 10A) */}
          <circle cx="62" cy="168" r="6" />
          <circle cx="90" cy="168" r="6" />
          <circle cx="118" cy="168" r="6" />
          {/* Probe Leads */}
          <path d="M62 174 C56 205, 32 215, 22 232" strokeOpacity="0.65" />
          <path d="M118 174 C126 205, 148 214, 158 232" stroke={accentStroke} strokeOpacity="0.65" />
          {/* Animated Continuity / Active Measurement LED */}
          <motion.circle
            cx="120"
            cy="42"
            r="2.2"
            fill={accentStroke}
            stroke="none"
            animate={prefersReducedMotion ? undefined : { opacity: [0.2, 0.95, 0.2] }}
            transition={pulseTransition}
          />
        </svg>
      </motion.div>

      {/* 2. Oscilloscope CRT / Grid Trace — Outer Left Margin (Projects zone) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxUpSlow }}
        className={`absolute left-2 top-[29%] w-40 ${opacityClass} lg:left-5 lg:w-48 xl:left-10 xl:w-56`}
      >
        <svg
          viewBox="0 0 220 170"
          fill="none"
          stroke={primaryStroke}
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-auto w-full"
        >
          {/* Instrument Chassis */}
          <rect x="12" y="14" width="196" height="136" rx="10" />
          {/* CRT Screen Frame + Reticle */}
          <rect x="24" y="28" width="114" height="92" rx="6" stroke={accentStroke} />
          <g strokeOpacity="0.35" strokeDasharray="2 3">
            <line x1="24" y1="51" x2="138" y2="51" />
            <line x1="24" y1="74" x2="138" y2="74" />
            <line x1="24" y1="97" x2="138" y2="97" />
            <line x1="52" y1="28" x2="52" y2="120" />
            <line x1="81" y1="28" x2="81" y2="120" />
            <line x1="110" y1="28" x2="110" y2="120" />
          </g>
          {/* Sine Trace Inside CRT */}
          <path
            d="M28 74 C40 42, 52 42, 64 74 C76 106, 88 106, 100 74 C112 42, 124 42, 134 74"
            stroke={accentStroke}
            strokeWidth="1.2"
          />
          {/* Control Dials & Trigger Knobs */}
          <circle cx="164" cy="44" r="10" />
          <line x1="164" y1="44" x2="169" y2="38" />
          <circle cx="188" cy="44" r="7" strokeOpacity="0.6" />
          <circle cx="164" cy="76" r="10" />
          <line x1="164" y1="76" x2="158" y2="72" />
          <circle cx="188" cy="76" r="7" strokeOpacity="0.6" />
          {/* BNC Input Connectors */}
          <circle cx="156" cy="112" r="5" />
          <circle cx="180" cy="112" r="5" />
          {/* Trigger Pulse LED */}
          <motion.circle
            cx="152"
            cy="30"
            r="2.2"
            fill={accentStroke}
            stroke="none"
            animate={prefersReducedMotion ? undefined : { opacity: [0.25, 0.95, 0.25] }}
            transition={{ ...pulseTransition, delay: 0.9 }}
          />
        </svg>
      </motion.div>

      {/* 3. Precision Soldering Iron & Probe — Outer Right Margin (Achievements / Experience zone) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxDownMid }}
        className={`absolute right-2 top-[56%] w-36 ${solderOpacityClass} lg:right-6 lg:w-44 xl:right-12 xl:w-48`}
      >
        <svg
          viewBox="0 0 180 210"
          fill="none"
          stroke={primaryStroke}
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-auto w-full"
        >
          {/* Angled Precision Soldering Wand */}
          <g transform="rotate(-32 90 100)">
            {/* Ergonomic Handle */}
            <rect x="76" y="88" width="22" height="72" rx="6" />
            <line x1="76" y1="104" x2="98" y2="104" strokeOpacity="0.45" />
            <line x1="76" y1="112" x2="98" y2="112" strokeOpacity="0.45" />
            {/* Collar Ring */}
            <rect x="79" y="78" width="16" height="10" rx="2" stroke={accentStroke} />
            {/* Heating Barrel */}
            <rect x="83" y="42" width="8" height="36" rx="1.5" />
            {/* Fine Conical Tip */}
            <path d="M84 42 L87 22 L90 42 Z" stroke={accentStroke} />
            {/* Strain Relief Boot */}
            <path d="M82 160 L84 176 H90 L92 160" strokeOpacity="0.65" />
          </g>
          {/* Curved Cable Loop */}
          <path d="M126 164 C148 184, 152 200, 128 204" strokeOpacity="0.55" />
          {/* Subtle Tip Heat Pulse Dot */}
          <motion.circle
            cx="47"
            cy="35"
            r="2.4"
            fill={accentStroke}
            stroke="none"
            animate={prefersReducedMotion ? undefined : { opacity: [0.15, 0.9, 0.15] }}
            transition={{ ...pulseTransition, delay: 1.5 }}
          />
        </svg>
      </motion.div>

      {/* 4. QFP Microcontroller IC & Circuit Nodes — Outer Left Margin (Experience / Contact zone) */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: parallaxUpMid }}
        className={`absolute left-2 top-[79%] w-40 ${opacityClass} lg:left-5 lg:w-48 xl:left-10 xl:w-52`}
      >
        <svg
          viewBox="0 0 200 200"
          fill="none"
          stroke={primaryStroke}
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-auto w-full"
        >
          {/* QFP Package */}
          <rect x="58" y="58" width="84" height="84" rx="6" stroke={accentStroke} />
          <rect x="68" y="68" width="64" height="64" rx="3" strokeOpacity="0.4" />
          {/* Pin-1 Index */}
          <circle cx="75" cy="75" r="2.5" stroke={accentStroke} />

          {/* Top & Bottom Pins */}
          {[74, 86, 98, 110, 122].map((pos) => (
            <g key={`tb-${pos}`}>
              <line x1={pos} y1="48" x2={pos} y2="58" />
              <line x1={pos} y1="142" x2={pos} y2="152" />
            </g>
          ))}

          {/* Left & Right Pins */}
          {[74, 86, 98, 110, 122].map((pos) => (
            <g key={`lr-${pos}`}>
              <line x1="48" y1={pos} x2="58" y2={pos} />
              <line x1="142" y1={pos} x2="152" y2={pos} />
            </g>
          ))}

          {/* 45-Degree Fan-Out PCB Traces & Via Pads */}
          <path d="M74 48 L74 30 L56 14" strokeOpacity="0.6" />
          <circle cx="54" cy="12" r="2.8" />
          <path d="M122 48 L122 28 L146 14" strokeOpacity="0.6" />
          <circle cx="148" cy="13" r="2.8" />
          <path d="M152 86 L174 86 L188 72" strokeOpacity="0.6" />
          <circle cx="190" cy="70" r="2.8" />
          <path d="M48 110 L26 110 L14 124" strokeOpacity="0.6" />
          <circle cx="12" cy="126" r="2.8" />
          <path d="M98 152 L98 176 L116 188" strokeOpacity="0.6" />
          <circle cx="118" cy="190" r="2.8" />

          {/* Clock / Heartbeat Signal Node */}
          <motion.circle
            cx="100"
            cy="100"
            r="2.4"
            fill={accentStroke}
            stroke="none"
            animate={prefersReducedMotion ? undefined : { opacity: [0.2, 0.95, 0.2] }}
            transition={{ ...pulseTransition, delay: 2.1 }}
          />
        </svg>
      </motion.div>
    </div>
  );
}
