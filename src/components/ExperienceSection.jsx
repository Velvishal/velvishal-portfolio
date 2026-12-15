import { motion } from 'framer-motion';
import {
  Activity,
  Award,
  Bot,
  Brain,
  Briefcase,
  Building2,
  Calendar,
  CircuitBoard,
  Cpu,
  Eye,
  Microchip,
  Terminal,
  Wrench,
} from 'lucide-react';
import { CERTIFICATIONS, INTERNSHIPS } from '../data/experience';
import { getCertificateImageUrl } from '../lib/portfolioData';
import { useTheme } from '../context/ThemeContext';
import SpotlightCard from './SpotlightCard';

const CERT_ICONS = {
  circuit: CircuitBoard,
  cpu: Cpu,
  microchip: Microchip,
  activity: Activity,
  wrench: Wrench,
  bot: Bot,
  eye: Eye,
  brain: Brain,
  terminal: Terminal,
};

export default function ExperienceSection({
  internships = INTERNSHIPS,
  onViewCertificate,
}) {
  const { theme } = useTheme();
  const isLight = theme === 'light';
  return (
    <motion.section
      id="experience"
      data-section="experience"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="scroll-mt-24 border-b border-[rgba(201,168,76,0.14)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(201,168,76,0.14)] pb-5">
          <div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-[#C9A84C]" strokeWidth={1.8} />
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#C9A84C]">
                05 // EXPERIENCE &amp; CREDENTIALS
              </span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#EAE8E1] sm:text-4xl">
              Internships &amp; Certifications
            </h2>
          </div>

          <span className="font-mono text-xs text-[#96948C]">
            {String(internships.length).padStart(2, '0')} INTERNSHIPS &bull; 09 CERTIFICATIONS
          </span>
        </div>

        {/* A. Internships Interactive Vertical Timeline */}
        <div className="mb-14">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C9A84C]">
                FIELD_&_INDUSTRY_TRAINING
              </span>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#EAE8E1] sm:text-2xl">
                Engineering Internships
              </h3>
            </div>
          </div>

          <div className="relative pl-7 sm:pl-10">
            {/* Vertical Brushed-Gold Timeline Line */}
            <span
              aria-hidden="true"
              className={`absolute bottom-2 left-2.5 top-2 w-px sm:left-3.5 ${
                isLight
                  ? 'bg-gradient-to-b from-[#9A6700]/55 via-[#9A6700]/25 to-transparent'
                  : 'bg-gradient-to-b from-[#C9A84C]/45 via-[rgba(201,168,76,0.28)] to-transparent'
              }`}
            />

            <div className="space-y-6">
              {internships.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.28,
                    ease: 'easeOut',
                    delay: idx * 0.06,
                  }}
                  className="relative"
                >
                  {/* Glowing Gold Milestone Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[23px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-[31px] ${
                      isLight
                        ? 'border-[#9A6700] bg-[#FAF9F6] shadow-[0_0_10px_rgba(154,103,0,0.28)]'
                        : 'border-[#E2C779]/80 bg-[#0A0A0C] shadow-[0_0_12px_rgba(201,168,76,0.45)]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isLight ? 'bg-[#9A6700]' : 'bg-[#E2C779]'
                      }`}
                    />
                  </span>

                  <SpotlightCard className="rounded-lg p-5 sm:p-7">
                    {/* Top Row: Role & Period */}
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                      <div>
                        <h4 className="font-display text-lg font-bold tracking-tight text-[#EAE8E1] sm:text-xl">
                          {item.role}
                        </h4>
                        <div className="mt-1.5 flex items-center gap-2 text-sm font-medium text-[#E2C779]">
                          <Building2
                            className="h-4 w-4 shrink-0 text-[#C9A84C]"
                            strokeWidth={1.8}
                          />
                          <span>{item.organization}</span>
                        </div>
                      </div>

                      <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] px-3 py-1 font-mono text-xs text-[#C9A84C]">
                        <Calendar className="h-3.5 w-3.5" strokeWidth={1.8} />
                        <span>{item.period}</span>
                      </span>
                    </div>

                    {/* Summary */}
                    <p className="mt-4 text-sm leading-relaxed text-[#96948C] sm:text-[15px]">
                      {item.summary}
                    </p>

                    {/* Meta Tags & View Certificate Action */}
                    <div className="mt-5 flex flex-col justify-between gap-4 border-t border-[rgba(201,168,76,0.12)] pt-4 sm:flex-row sm:items-center">
                      <div className="flex flex-wrap gap-2">
                        {item.meta.map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-[rgba(201,168,76,0.16)] bg-[#0A0A0C] px-2.5 py-1 font-mono text-[11px] text-[#EAE8E1]/85"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {Boolean(getCertificateImageUrl(item)) && (
                        <button
                          type="button"
                          onClick={() =>
                            onViewCertificate({
                              ...item,
                              docType: 'internship',
                            })
                          }
                          className="inline-flex min-h-[44px] w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[rgba(201,168,76,0.3)] bg-[#0A0A0C] px-3.5 py-2 font-mono text-xs font-medium text-[#E2C779] transition-colors duration-250 ease-out hover:border-[#E2C779] hover:bg-[#18181D] sm:min-h-0 sm:w-auto sm:py-1.5"
                        >
                          <Eye
                            className="h-3.5 w-3.5 text-[#C9A84C]"
                            strokeWidth={1.85}
                          />
                          <span>View Certificate</span>
                        </button>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* B. Technical Certifications Grid */}
        <div>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(201,168,76,0.14)] pt-10">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#C9A84C]">
                VERIFIED_SPECIALIZATIONS
              </span>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#EAE8E1] sm:text-2xl">
                Technical Certifications
              </h3>
            </div>

            <span className="inline-flex items-center gap-2 rounded-md border border-[rgba(201,168,76,0.28)] bg-[#121215] px-3 py-1.5 font-mono text-xs font-medium text-[#E2C779]">
              <Award className="h-3.5 w-3.5 text-[#C9A84C]" strokeWidth={1.85} />
              <span>09 VERIFIED DOMAINS</span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => {
              const Icon = CERT_ICONS[cert.iconKey] || Cpu;
              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.22,
                    ease: 'easeOut',
                    delay: idx * 0.03,
                  }}
                  whileHover={{ y: -2 }}
                >
                  <SpotlightCard className="group flex min-h-[76px] items-center justify-between gap-4 rounded-lg p-4 sm:p-5">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[rgba(201,168,76,0.22)] bg-[#0A0A0C] text-[#C9A84C] transition-colors duration-250 ease-out group-hover:border-[#E2C779]/60 group-hover:text-[#E2C779]">
                        <Icon className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                      <div className="min-w-0">
                        <h4 className="truncate font-display text-sm font-semibold text-[#EAE8E1] transition-colors duration-250 group-hover:text-[#E2C779] sm:text-base">
                          {cert.title}
                        </h4>
                        <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-[#96948C]">
                          {cert.domain}
                        </p>
                      </div>
                    </div>

                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A84C]/55 transition-colors duration-250 group-hover:bg-[#E2C779]" />
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
