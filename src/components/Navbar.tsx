import { useEffect, useState } from 'react';
import { ArrowUpRight, Box, Menu, X } from 'lucide-react';
import { IDENTITY } from '../data/portfolioData';

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  onNavigate: (id: string) => void;
  onEnterLab?: () => void;
}

export function Navbar({ onNavigate, onEnterLab }: NavbarProps) {
  const [activeId, setActiveId] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const offsets = NAV_LINKS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id: item.id, top: Math.abs(rect.top - 140) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActiveId(offsets[0].id);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-8">
        {/* Left Monogram Badge matching recording */}
        <button
          onClick={() => handleClick('hero')}
          aria-label="Back to top"
          className="group flex items-center gap-2.5 cursor-pointer"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e11d2e] font-display text-base font-black italic tracking-tight text-white shadow-[0_0_20px_rgba(225,29,46,0.55)] transition-transform duration-300 group-hover:scale-105">
            {IDENTITY.initials}
          </span>
          <span className="hidden xl:inline font-mono-tech text-[11px] uppercase tracking-[0.22em] text-zinc-400 group-hover:text-white transition-colors whitespace-nowrap">
            PRIYAL.DEV
          </span>
        </button>

        {/* Center Floating Capsule Nav */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-0.5 lg:gap-1 rounded-full border border-white/10 bg-[#0b0b0e]/85 px-1.5 py-1.5 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.6)]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleClick(link.id)}
                className={`relative whitespace-nowrap rounded-full px-2.5 lg:px-3.5 py-1.5 text-[11px] lg:text-xs font-medium tracking-wide transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Research Availability / 3D Lab Switch */}
        <div className="flex items-center gap-1.5 lg:gap-2 shrink-0">
          {onEnterLab && (
            <button
              type="button"
              onClick={onEnterLab}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#e11d2e]/70 bg-[#e11d2e]/15 px-3 py-1.5 text-[11px] font-mono-tech uppercase tracking-wider text-white backdrop-blur-md transition-all hover:bg-[#e11d2e] cursor-pointer"
            >
              <Box className="h-3.5 w-3.5" />
              <span>3D AI Lab</span>
            </button>
          )}
          <a
            href={`mailto:${IDENTITY.email}`}
            className="hidden sm:inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/12 bg-[#0d0d11]/90 px-3 py-1.5 text-[11px] font-mono-tech uppercase tracking-wider text-zinc-200 backdrop-blur-md transition-all hover:border-[#e11d2e]/70 hover:text-white"
          >
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e]" />
            <span className="hidden xl:inline">Summer 2027 Research</span>
            <span className="xl:hidden">2027 Research</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#e11d2e]" />
          </a>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex md:hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0d0d11]/90 text-white"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden mx-4 mt-3 rounded-2xl border border-white/10 bg-[#0b0b0f]/95 p-4 backdrop-blur-xl shadow-2xl">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleClick(link.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-left transition-colors ${
                    isActive
                      ? 'bg-[#e11d2e] text-white'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
