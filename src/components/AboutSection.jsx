import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GraduationCap, Layers } from 'lucide-react';
import { DEFAULT_SKILLS, mapSkillCategoryToTab } from '../data/skills';
import SpotlightCard from './SpotlightCard';

const PREFERRED_TAB_ORDER = [
  'Hardware',
  'Boards',
  'Software',
  'Robotics & IoT',
  'AI & Vision',
];

export default function AboutSection({ skills = DEFAULT_SKILLS }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const normalizedSkills = useMemo(() => {
    const source = Array.isArray(skills) && skills.length > 0 ? skills : DEFAULT_SKILLS;
    return source.map((item) => ({
      ...item,
      tab: mapSkillCategoryToTab(item.category),
    }));
  }, [skills]);

  const tabOptions = useMemo(() => {
    const present = new Set(normalizedSkills.map((s) => s.tab));
    const ordered = PREFERRED_TAB_ORDER.filter((tab) => present.has(tab));
    const extras = [...present].filter(
      (tab) => !PREFERRED_TAB_ORDER.includes(tab)
    );
    return ['All', ...ordered, ...extras];
  }, [normalizedSkills]);

  const effectiveCategory = tabOptions.includes(selectedCategory)
    ? selectedCategory
    : 'All';

  const visibleSkills = useMemo(() => {
    if (effectiveCategory === 'All') return normalizedSkills;
    return normalizedSkills.filter((item) => item.tab === effectiveCategory);
  }, [normalizedSkills, effectiveCategory]);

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
              {tabOptions.map((tab) => {
                const isSelected = effectiveCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(tab)}
                    className={`relative min-h-[40px] cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs transition-colors duration-250 ease-out sm:min-h-0 ${
                      isSelected
                        ? 'font-semibold text-[#0A0A0C]'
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

            {/* Tactile Skill Pills Grid (2-column compact on mobile) */}
            <motion.div
              layout
              className="grid grid-cols-2 gap-2.5 sm:gap-3"
            >
              <AnimatePresence mode="popLayout">
                {visibleSkills.map((item) => (
                  <motion.div
                    layout
                    key={item.id || `${item.category}-${item.name}`}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    whileHover={{ y: -1 }}
                    className="group flex min-w-0 flex-col justify-between gap-1.5 rounded-md border border-[rgba(201,168,76,0.14)] bg-[#0A0A0C]/90 p-2.5 transition-all duration-250 ease-out hover:border-[#C9A84C]/55 hover:bg-[#18181D] hover:shadow-[0_0_18px_rgba(201,168,76,0.1)] sm:flex-row sm:items-center sm:gap-3 sm:p-3.5"
                  >
                    <div className="flex min-w-0 items-start gap-2 sm:items-center sm:gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A84C]/60 transition-colors duration-250 group-hover:bg-[#E2C779] sm:mt-0" />
                      <span className="break-words text-xs font-medium leading-snug text-[#EAE8E1] transition-colors duration-250 group-hover:text-[#E2C779] sm:text-sm">
                        {item.name}
                      </span>
                    </div>
                    <span className="pl-3.5 font-mono text-[10px] uppercase tracking-wider text-[#96948C]/80 group-hover:text-[#C9A84C]/85 sm:shrink-0 sm:pl-0">
                      {item.category}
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
