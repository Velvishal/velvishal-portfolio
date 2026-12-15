import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Microchip, Play } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import { normalizeProjectImages } from '../lib/portfolioData';
import GitHubIcon from './GitHubIcon';
import SpotlightCard from './SpotlightCard';

export default function ProjectsSection({
  projects = PROJECTS,
  onSelectProject,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <motion.section
      id="projects"
      data-section="projects"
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
              <Microchip className="h-4 w-4 text-[#C9A84C]" strokeWidth={1.8} />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C9A84C]">
                03 // HARDWARE &amp; EMBEDDED SYSTEMS
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#EAE8E1] sm:text-4xl">
              Core Engineering Builds
            </h2>
          </div>

          <span className="font-mono text-xs text-[#96948C]">
            {filteredProjects.length} OF {projects.length} SYSTEMS INDEXED
          </span>
        </div>

        {/* Animated Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="mb-8 flex flex-wrap items-center gap-1.5 rounded-lg border border-[rgba(201,168,76,0.14)] bg-[#121215] p-1.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(category)}
                className={`relative min-h-[44px] cursor-pointer rounded-md px-3.5 py-2 font-mono text-xs transition-colors duration-250 ease-out sm:min-h-0 sm:py-1.5 ${
                  isSelected
                    ? 'font-semibold text-[#0A0A0C]'
                    : 'text-[#96948C] hover:text-[#EAE8E1]'
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{
                      type: 'spring',
                      stiffness: 320,
                      damping: 30,
                    }}
                    className="absolute inset-0 rounded-md bg-[#C9A84C]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Responsive Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isAll = selectedCategory === 'All';
              const bentoSpanClass = isAll
                ? index === 0
                  ? 'md:col-span-2 xl:col-span-2'
                  : index === filteredProjects.length - 1
                    ? 'xl:col-span-2'
                    : ''
                : '';
              const visibleStack = project.techStack.slice(0, 4);
              const extraCount = project.techStack.length - visibleStack.length;
              const cardImage = normalizeProjectImages(project)[0] || '';
              const hasVideo = Boolean((project.videoUrl || '').trim());

              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                  className={bentoSpanClass}
                >
                  <SpotlightCard
                    onClick={() => onSelectProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    className="group flex h-full cursor-pointer flex-col justify-between rounded-lg p-6 text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A84C]"
                  >
                    <div>
                      {/* Conditional Hardware / PCB Photo (rendered only when imageUrl is set) */}
                      {cardImage && (
                        <div className="mb-4 flex h-44 items-center justify-center overflow-hidden rounded-md border border-[rgba(201,168,76,0.18)] bg-black/40 p-1.5">
                          <img
                            src={cardImage}
                            alt={`${project.title} hardware preview`}
                            className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                            loading="lazy"
                          />
                        </div>
                      )}

                      {/* Top Row: Date + Gold Highlight Badge */}
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs text-[#96948C]">
                          {project.date}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {hasVideo && (
                            <span className="inline-flex items-center gap-1 rounded border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#C9A84C]">
                              <Play className="h-2.5 w-2.5" strokeWidth={2.2} />
                              <span>DEMO</span>
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1.5 rounded border border-[rgba(201,168,76,0.3)] bg-[#C9A84C]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[#E2C779]">
                            <span className="h-1 w-1 rounded-full bg-[#C9A84C]" />
                            {project.badge}
                          </span>
                        </div>
                      </div>

                      {/* Domain & Title */}
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C9A84C]/85">
                        {project.domain}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[#EAE8E1] transition-colors duration-250 group-hover:text-[#E2C779]">
                        {project.title}
                      </h3>

                      {/* Crisp Complete Summary */}
                      <p className="mt-2.5 text-sm leading-relaxed text-[#96948C]">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6">
                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {visibleStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-[rgba(201,168,76,0.14)] bg-[#0A0A0C] px-2.5 py-0.5 font-mono text-[11px] text-[#EAE8E1]/85"
                          >
                            {tech}
                          </span>
                        ))}
                        {extraCount > 0 && (
                          <span className="rounded border border-[rgba(201,168,76,0.1)] bg-[#0A0A0C] px-2 py-0.5 font-mono text-[11px] text-[#96948C]">
                            +{extraCount}
                          </span>
                        )}
                      </div>

                      {/* Bottom Action Row */}
                      <div className="mt-5 flex items-center justify-between border-t border-[rgba(201,168,76,0.12)] pt-4">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#E2C779] transition-transform duration-250 ease-out group-hover:translate-x-0.5">
                          <span>View details</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 text-[#C9A84C] transition-transform duration-250 group-hover:translate-x-0.5"
                            strokeWidth={2}
                          />
                        </span>

                        <a
                          href={project.githubRepo}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open ${project.title} GitHub repository`}
                          title="Open GitHub Repository"
                          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[rgba(201,168,76,0.16)] bg-[#0A0A0C] text-[#96948C] transition-colors duration-250 ease-out hover:border-[#C9A84C]/65 hover:text-[#E2C779] sm:h-9 sm:w-9"
                        >
                          <GitHubIcon className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
}
