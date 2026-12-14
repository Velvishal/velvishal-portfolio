import { ArrowUp, Mail } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/contact';
import GitHubIcon from './GitHubIcon';
import LinkedInIcon from './LinkedInIcon';

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[rgba(201,168,76,0.16)] bg-[#0A0A0C]/95 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          {/* Left Identity */}
          <div>
            <p className="font-display text-base font-semibold tracking-[0.07em] text-[#F6F1E5]">
              VELVISHAL SATHYA
            </p>
            <p className="mt-1 font-mono text-xs text-[#96948C]">
              Embedded Systems &bull; IoT &bull; PCB Design &bull; VLSI
            </p>
          </div>

          {/* Right Channels: ONLY Email, GitHub, LinkedIn + Back to Top */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={CONTACT_CONFIG.emailMailto}
              aria-label="Send email to Velvishal Sathya"
              title={CONTACT_CONFIG.email}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#121215] text-[#C9A84C] transition-colors duration-250 ease-out hover:border-[#E2C779]/65 hover:text-[#E2C779] sm:h-10 sm:w-10"
            >
              <Mail className="h-4 w-4" strokeWidth={1.85} />
            </a>

            <a
              href={CONTACT_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Velvishal Sathya on GitHub"
              title="GitHub"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#121215] text-[#C9A84C] transition-colors duration-250 ease-out hover:border-[#E2C779]/65 hover:text-[#E2C779] sm:h-10 sm:w-10"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            <a
              href={CONTACT_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Velvishal Sathya on LinkedIn"
              title="LinkedIn"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(201,168,76,0.2)] bg-[#121215] text-[#C9A84C] transition-colors duration-250 ease-out hover:border-[#E2C779]/65 hover:text-[#E2C779] sm:h-10 sm:w-10"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-[rgba(201,168,76,0.24)] bg-[#121215] px-3.5 py-2 font-mono text-xs text-[#EAE8E1] transition-colors duration-250 ease-out hover:border-[#E2C779]/65 hover:text-[#E2C779] sm:min-h-0 sm:h-10"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#C9A84C]" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-8 border-t border-[rgba(201,168,76,0.1)] pt-5">
          <p className="font-mono text-xs text-[#96948C]">
            &copy; 2026 Velvishal Sathya. Engineered with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
