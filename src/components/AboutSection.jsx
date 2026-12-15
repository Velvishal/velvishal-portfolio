import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bot,
  CircuitBoard,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
} from 'lucide-react';
import SpotlightCard from './SpotlightCard';

const SKILL_CATEGORIES = [
  {
    id: 'Hardware',
    icon: CircuitBoard,
    skills: [
      { name: 'Embedded System Design', badge: 'HARDWARE' },
      { name: 'PCB Design (EasyEDA, KiCad)', badge: 'HARDWARE' },
      { name: 'Verilog HDL', badge: 'HARDWARE' },
    ],
  },
  {
    id: 'Boards',
    icon: Cpu,
    skills: [
      { name: 'Microcontrollers', badge: 'BOARDS' },
      { name: 'FPGA Boards', badge: 'BOARDS' },
    ],
  },
  {
    id: 'Software',
    icon: Code2,
    skills: [
      { name: 'MATLAB', badge: 'SOFTWARE / SIMULATION' },
      { name: 'Python', badge: 'SOFTWARE' },
      { name: 'C', badge: 'SOFTWARE' },
      { name: 'Java', badge: 'SOFTWARE' },
      { name: 'Web Development', badge: 'SOFTWARE' },
    ],
  },
  {
    id: 'Robotics & IoT',
    icon: Bot,
    skills: [
      { name: 'IoT / IIoT', badge: 'EMBEDDED & IOT' },
      { name: 'ROS 2 (Robotics)', badge: 'ROBOTICS' },
    ],
  },
  {
    id: 'AI & Vision',
    icon: Bot,
    skills: [
      { name: 'AI/ML', badge: 'AI & VISION' },
      { name: 'OpenCV', badge: 'AI & VISION' },
      { name: 'AI Prompt Engineering', badge: 'AI & VISION' },
    ],
  },
];

const TAB_OPTIONS = ['All', ...SKILL_CATEGORIES.map((c) => c.id)];

export default function AboutSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleSkills = useMemo(() => {
    if (selectedCategory === 'All') {
      return SKILL_CATEGORIES.flatMap((category) =>
        category.skills.map((item) => ({
          skill: item.name,
          badge: item.badge,
          category: category.id,
        }))
      );
    }
    const found = SKILL_CATEGORIES.find((c) => c.id === selectedCategory);
    return found
      ? found.skills.map((item) => ({
          skill: item.name,
          badge: item.badge,
          category: found.id,
        }))
      : [];
  }, [selectedCategory]);

  return (
    <motion.section
      id="about"
      data-section="about"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="scroll-mt-24 border-b border-[rgba(201,168,76,0.14)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(201,168,76,0.14)] pb-5">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#C9A84C]" strokeWidth={1.8} />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C9A84C]">
                02 // ABOUT &amp; CAPABILITIES
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#EAE8E1] sm:text-4xl">
              Engineering Profile
            </h2>
          </div>
          <span className="font-mono text-xs text-[#96948C]">
            SILICON_TO_FIRMWARE // CO-DESIGN
          </span>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: First-Person Profile + Education Card */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <SpotlightCard className="rounded-lg p-6 sm:p-7">
              <div className="mb-4 flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E2C779]">
                  PROFILE_BRIEF
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#C9A84C]" />
              </div>
              <p className="text-sm leading-relaxed text-[#EAE8E1]/90 sm:text-[15px]">
                I am an Electronics and Communication Engineering student focused
                on practical, real-time hardware–software prototyping across{' '}
                <span className="text-[#E2C779]">Embedded Systems</span>,{' '}
                <span className="text-[#E2C779]">IoT</span>,{' '}
                <span className="text-[#E2C779]">PCB Design</span>,{' '}
                <span className="text-[#E2C779]">Robotics</span>, and{' '}
                <span className="text-[#E2C779]">Drone/UAV</span> platforms.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#96948C] sm:text-[15px]">
                From schematic capture and multi-layer board layout to writing
                deterministic Embedded C firmware, Verilog RTL modules, and edge
                vision pipelines, I enjoy taking ideas from breadboard and CAD
                simulation all the way to field-tested hardware.
              </p>
            </SpotlightCard>

            {/* Education Card */}
            <SpotlightCard className="rounded-lg p-6 sm:p-7">
              <div className="mb-4 flex items-center justify-between border-b border-[rgba(201,168,76,0.12)] pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded border border-[rgba(201,168,76,0.28)] bg-[#0A0A0C] text-[#C9A84C]">
                    <GraduationCap className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E2C779]">
                    EDUCATION
                  </span>
                </div>
                <span className="rounded border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-2.5 py-0.5 font-mono text-[11px] text-[#C9A84C]">
                  EXPECTED 2027
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold leading-snug text-[#EAE8E1]">
                B.E. Electronics &amp; Communication Engineering
              </h3>
              <p className="mt-1.5 text-sm text-[#96948C]">
                Meenakshi Sundararajan Engineering College, Anna University
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[rgba(201,168,76,0.14)] bg-[#0A0A0C] px-4 py-2.5">
                <span className="font-mono text-xs uppercase tracking-wider text-[#96948C]">
                  Academic Standing
                </span>
                <span className="font-mono text-sm font-semibold text-[#E2C779]">
                  CGPA: 8.04 / 10
                </span>
              </div>
            </SpotlightCard>
          </div>

          {/* Right Column: Interactive Skill Matrix */}
          <SpotlightCard className="flex flex-col rounded-lg p-6 sm:p-7 lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(201,168,76,0.12)] pb-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E2C779]">
                  TECHNICAL_MATRIX
                </span>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#EAE8E1]">
                  Interactive Skill Stack
                </h3>
              </div>
              <span className="font-mono text-xs text-[#96948C]">
                {visibleSkills.length} MODULES ACTIVE
              </span>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Skill categories"
              className="mb-6 flex flex-wrap gap-1.5 rounded-lg border border-[rgba(201,168,76,0.14)] bg-[#0A0A0C] p-1.5"
            >
              {TAB_OPTIONS.map((tab) => {
                const isSelected = selectedCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(tab)}
                    className={`relative min-h-[44px] cursor-pointer rounded-md px-3 py-2 font-mono text-xs transition-colors duration-250 ease-out sm:min-h-0 sm:py-1.5 ${
                      isSelected
                        ? 'text-[#0A0A0C] font-semibold'
                        : 'text-[#96948C] hover:text-[#EAE8E1]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="skill-category-tab"
                        transition={{
                          type: 'spring',
                          stiffness: 320,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-md bg-[#C9A84C]"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>

            {/* Tactile Skill Pills Grid */}
            <motion.div
              layout
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              <AnimatePresence mode="popLayout">
                {visibleSkills.map(({ skill, badge, category }) => (
                  <motion.div
                    layout
                    key={`${category}-${skill}`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    whileHover={{ y: -1 }}
                    className="group flex min-h-[44px] items-center justify-between gap-3 rounded-md border border-[rgba(201,168,76,0.14)] bg-[#0A0A0C]/90 px-3.5 py-2.5 transition-all duration-250 ease-out hover:border-[#C9A84C]/55 hover:bg-[#18181D] hover:shadow-[0_0_18px_rgba(201,168,76,0.1)] sm:min-h-0"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A84C]/60 transition-colors duration-250 group-hover:bg-[#E2C779]" />
                      <span className="text-sm font-medium text-[#EAE8E1] transition-colors duration-250 group-hover:text-[#E2C779]">
                        {skill}
                      </span>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#96948C]/80 group-hover:text-[#C9A84C]/85">
                      {badge}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </SpotlightCard>
        </div>
      </div>
    </motion.section>
  );
}
