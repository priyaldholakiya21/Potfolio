import { ArrowUp } from 'lucide-react';
import { IDENTITY } from '../data/portfolioData';

interface FooterSectionProps {
  onBackToTop: () => void;
}

export function FooterSection({ onBackToTop }: FooterSectionProps) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050505] pt-10 pb-8">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Giant Full-Width Outlined Typography matching 00:42-00:44 */}
        <div className="select-none overflow-hidden py-2 text-center">
          <div className="font-display text-[13vw] sm:text-[11.5vw] font-black italic uppercase leading-[0.86] tracking-tight text-stroke-white transition-all duration-500">
            {IDENTITY.fullName.toUpperCase()}
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-zinc-400 sm:flex-row">
          <div className="font-mono-tech uppercase tracking-wider text-center sm:text-left">
            © 2026 {IDENTITY.fullName} · {IDENTITY.education.institution}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 font-mono-tech uppercase tracking-wider">
            <a
              href={`mailto:${IDENTITY.email}`}
              className="transition-colors hover:text-[#e11d2e]"
            >
              Email
            </a>
            <a
              href={IDENTITY.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#e11d2e]"
            >
              GitHub
            </a>
            <a
              href={IDENTITY.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#e11d2e]"
            >
              LinkedIn
            </a>
          </div>

          <button
            onClick={onBackToTop}
            className="inline-flex items-center gap-1.5 font-mono-tech uppercase tracking-wider text-zinc-300 transition-colors hover:text-[#e11d2e] cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
