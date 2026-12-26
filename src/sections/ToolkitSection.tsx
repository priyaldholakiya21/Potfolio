import { useState } from 'react';
import { TOOLKIT_PANELS, TOOLKIT_TICKER_ITEMS, ToolkitPanel } from '../data/portfolioData';
import { TechIcon } from '../components/TechIcons';
import { TechTicker } from '../components/TechTicker';
import { WireframeReveal } from '../components/WireframeReveal';

function InteractiveToolkitCard({ panel }: { panel: ToolkitPanel }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 7,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.22s ease-out',
      }}
      className="panel-border panel-border-hover group relative flex flex-col justify-between overflow-hidden bg-[#0b0b0e] p-6 sm:p-8"
    >
      {/* Interactive cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle 220px at ${tilt.gx}% ${tilt.gy}%, rgba(225,29,46,0.14), transparent 75%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-mono-tech text-xs font-bold tracking-[0.2em] text-[#e11d2e]">
            PANEL {panel.index}
          </span>
          <span className="h-2 w-2 rounded-full bg-white/20 transition-colors group-hover:bg-[#e11d2e]" />
        </div>

        <h3 className="mt-5 font-display text-3xl sm:text-4xl font-black uppercase tracking-tight text-white">
          {panel.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          {panel.summary}
        </p>

        {/* Technology Items with real icons — zero arbitrary percentages */}
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {panel.items.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-2.5 border border-white/10 bg-black/70 px-3 py-2.5 transition-colors hover:border-[#e11d2e]/50"
            >
              <TechIcon iconKey={item.iconKey} className="h-4 w-4 shrink-0" />
              <span className="text-xs sm:text-[13px] font-medium text-zinc-200">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 mt-7 flex items-center justify-between border-t border-white/10 pt-3 font-mono-tech text-[10px] uppercase tracking-widest text-zinc-500">
        <span>{panel.items.length} Core Technologies</span>
        <span className="text-[#e11d2e] opacity-0 transition-opacity group-hover:opacity-100">
          ACTIVE STACK
        </span>
      </div>
    </div>
  );
}

export function ToolkitSection() {
  return (
    <section
      id="toolkit"
      className="relative border-b border-white/10 bg-[#050505] pt-20 sm:pt-28 lg:pt-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 pb-16 sm:pb-24">
        <WireframeReveal tag="stack.toolkit" tagColor="#e11d2e">
          {/* Header Row matching 00:31-00:33 */}
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#e11d2e]">
                <span>05</span>
                <span className="h-[1px] w-6 bg-[#e11d2e]" />
                <span>Capabilities</span>
              </div>

              <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-8xl font-black italic uppercase leading-[0.84] tracking-tight text-white">
                <span className="block">THE</span>
                <span className="block text-[#e11d2e]">TOOLKIT</span>
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base leading-relaxed text-zinc-400">
              Languages, web frameworks, databases, and AI/ML technologies I use to architect
              research systems and full-stack software.
            </p>
          </div>

          {/* 3 Interactive Bento Technology Panels */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {TOOLKIT_PANELS.map((panel) => (
              <InteractiveToolkitCard key={panel.id} panel={panel} />
            ))}
          </div>
        </WireframeReveal>
      </div>

      {/* Bottom Toolkit Marquee matching 00:34-00:36 */}
      <TechTicker items={TOOLKIT_TICKER_ITEMS} />
    </section>
  );
}
