import { useEffect, useState } from 'react';
import { Award, Cpu, ExternalLink, FileText, Github, Linkedin, Mail, Power, Printer, Terminal } from 'lucide-react';
import { IDENTITY, PROJECTS, RESUME_DATA, TOOLKIT_PANELS } from '../data/portfolioData';
import { DrawerSectionId, WorkstationTab } from '../data/labStations';

interface MonitorOSProps {
  poweredOn: boolean;
  onTogglePower: () => void;
  activeTab: WorkstationTab;
  onSelectTab: (tab: WorkstationTab) => void;
  onFocusWorkstation: () => void;
  onOpenDrawer: (section: DrawerSectionId) => void;
}

const OS_TABS: { id: WorkstationTab; label: string }[] = [
  { id: 'overview', label: 'PRIYAL.OS' },
  { id: 'trustscan', label: 'TrustScan' },
  { id: 'careersphere', label: 'CareerSphere' },
  { id: 'edtube', label: 'EdTube' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export function MonitorOS({
  poweredOn,
  onTogglePower,
  activeTab,
  onSelectTab,
  onFocusWorkstation,
  onOpenDrawer,
}: MonitorOSProps) {
  const [booting, setBooting] = useState(false);

  useEffect(() => {
    if (!poweredOn) {
      setBooting(false);
      return;
    }
    setBooting(true);
    const t = window.setTimeout(() => setBooting(false), 900);
    return () => window.clearTimeout(t);
  }, [poweredOn]);

  if (!poweredOn) {
    return (
      <div
        onClick={onTogglePower}
        className="flex h-[390px] w-[710px] cursor-pointer flex-col items-center justify-center bg-[#040406] text-white select-none border border-white/10"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#e11d2e]/50 bg-[#e11d2e]/10 text-[#ff3b1f] shadow-[0_0_32px_rgba(225,29,46,0.4)] transition-transform hover:scale-105">
          <Power className="h-7 w-7" />
        </div>
        <div className="mt-4 font-display text-3xl font-black italic uppercase tracking-wide text-white">
          PRIYAL.OS STANDBY
        </div>
        <p className="mt-1.5 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-zinc-400">
          Click Power Button to Boot Research Workstation
        </p>
      </div>
    );
  }

  if (booting) {
    return (
      <div className="flex h-[390px] w-[710px] flex-col justify-between bg-[#050507] p-7 text-white select-none border border-[#e11d2e]/40">
        <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#ff4d3b]">
          <span>BOOTING KERNEL // PRIYAL.OS v2.6</span>
          <span>L J UNIVERSITY · M&amp;C</span>
        </div>
        <div className="space-y-2 font-mono-tech text-xs text-zinc-300">
          <div>[ OK ] Initializing Mathematics &amp; Computing Profile (CGPA 9.92)...</div>
          <div>[ OK ] Mounting NLP &amp; BERT Weights — TrustScan (ICRAET 2026)...</div>
          <div>[ OK ] Connecting Django REST &amp; React Modules — CareerSphere / EdTube...</div>
          <div className="text-[#ff4d3b]">[ READY ] Launching Interactive Lab Interface...</div>
        </div>
        <div className="h-1.5 w-full overflow-hidden bg-white/10">
          <div className="h-full w-full origin-left animate-pulse bg-gradient-to-r from-[#e11d2e] to-[#ff3b1f]" />
        </div>
      </div>
    );
  }

  const activeProject =
    PROJECTS.find((p) => p.id === activeTab) ?? null;

  return (
    <div
      onClick={(e) => {
        e.stopPropagation();
        onFocusWorkstation();
      }}
      className="flex h-[390px] w-[710px] flex-col justify-between overflow-hidden bg-[#060609] text-white select-none border border-[#e11d2e]/35 shadow-[0_0_50px_rgba(225,29,46,0.22)]"
    >
      {/* Top OS Bar */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0b0b10] px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#e11d2e] font-display text-[11px] font-black italic">
            PD
          </span>
          <span className="font-mono-tech text-[11px] font-bold tracking-[0.16em] text-white">
            PRIYAL.OS
          </span>
        </div>

        <div className="flex items-center gap-1">
          {OS_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectTab(tab.id);
              }}
              className={`px-2 py-1 font-mono-tech text-[10px] uppercase tracking-wider transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#e11d2e] text-white font-bold'
                  : 'text-zinc-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onTogglePower();
          }}
          title="Power Off Workstation"
          className="flex h-6 w-6 items-center justify-center border border-white/15 bg-black text-[#ff4d3b] hover:border-[#e11d2e] cursor-pointer"
        >
          <Power className="h-3 w-3" />
        </button>
      </div>

      {/* Main OS Viewport */}
      <div className="flex-1 overflow-hidden p-5">
        {activeTab === 'overview' && (
          <div className="grid h-full grid-cols-12 gap-4">
            <div className="col-span-7 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 bg-[#e11d2e]/15 border border-[#e11d2e]/40 px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#ff5a47]">
                  <Terminal className="h-3 w-3" />
                  <span>{IDENTITY.greeting}</span>
                </div>
                <h2 className="mt-2 font-display text-5xl font-black italic uppercase leading-[0.86] text-white">
                  {IDENTITY.firstName} <span className="text-[#e11d2e]">{IDENTITY.lastName}</span>
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  {IDENTITY.roleLine}
                </p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">
                  {IDENTITY.heroShortIntro}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectTab('trustscan');
                  }}
                  className="bg-[#e11d2e] px-3 py-1.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-white hover:bg-[#ff2b39] cursor-pointer"
                >
                  Inspect Projects →
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenDrawer('about');
                  }}
                  className="border border-white/15 bg-black px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-200 hover:border-[#e11d2e] cursor-pointer"
                >
                  Full Dossier
                </button>
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between border border-white/10 bg-[#0b0b10] p-4">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#e11d2e]">
                  {IDENTITY.education.institution}
                </div>
                <div className="mt-1 font-display text-4xl font-black italic text-white">
                  9.92 <span className="text-base not-italic text-zinc-400">CGPA</span>
                </div>
                <div className="mt-1 text-[11px] text-zinc-300">
                  B.E. {IDENTITY.education.major} · {IDENTITY.education.graduation}
                </div>
              </div>

              <div className="space-y-1.5 border-t border-white/10 pt-3 font-mono-tech text-[10px]">
                <div className="flex items-center justify-between text-zinc-300">
                  <span>01 TrustScan</span>
                  <span className="text-[#ff5a47]">ICRAET 2026</span>
                </div>
                <div className="flex items-center justify-between text-zinc-300">
                  <span>02 CareerSphere</span>
                  <span className="text-zinc-400">AI Recruitment</span>
                </div>
                <div className="flex items-center justify-between text-zinc-300">
                  <span>03 EdTube</span>
                  <span className="text-zinc-400">Django</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeProject && (
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono-tech text-xs font-bold text-[#e11d2e]">
                    {activeProject.index}
                  </span>
                  <h3 className="font-display text-3xl font-black italic uppercase text-white">
                    {activeProject.name}
                  </h3>
                  <span className="text-xs text-zinc-400">— {activeProject.subtitle}</span>
                </div>

                {activeProject.recognition && (
                  <span className="inline-flex items-center gap-1 border border-[#e11d2e]/50 bg-[#e11d2e]/15 px-2 py-0.5 font-mono-tech text-[9px] font-bold uppercase text-[#ff6054]">
                    <Award className="h-3 w-3" />
                    ICRAET 2026 Best Poster
                  </span>
                )}
              </div>

              <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                {activeProject.description}
              </p>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="border border-white/10 bg-[#0b0b10] p-3">
                  <div className="font-mono-tech text-[9px] font-bold uppercase tracking-wider text-[#e11d2e]">
                    Architecture
                  </div>
                  <ul className="mt-1.5 space-y-1 text-[10.5px] leading-snug text-zinc-300">
                    {activeProject.architecture.map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                </div>

                <div className="border border-white/10 bg-[#0b0b10] p-3">
                  <div className="font-mono-tech text-[9px] font-bold uppercase tracking-wider text-[#e11d2e]">
                    Implemented Features
                  </div>
                  <ul className="mt-1.5 space-y-1 text-[10.5px] leading-snug text-zinc-300">
                    {activeProject.functionality.map((fn) => (
                      <li key={fn}>• {fn}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-2.5">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/10 bg-black px-2 py-0.5 font-mono-tech text-[10px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2">
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 bg-[#e11d2e] px-2.5 py-1 font-mono-tech text-[10px] font-bold uppercase text-white"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenDrawer('projects');
                  }}
                  className="border border-white/15 bg-black px-2.5 py-1 font-mono-tech text-[10px] uppercase text-zinc-200 hover:border-[#e11d2e] cursor-pointer"
                >
                  Expand View
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'toolkit' && (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-3xl font-black italic uppercase text-white">
                TECHNICAL <span className="text-[#e11d2e]">TOOLKIT</span>
              </h3>
              <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-zinc-400">
                <Cpu className="h-3.5 w-3.5 text-[#e11d2e]" />
                3 Core Domains
              </span>
            </div>

            <div className="grid grid-cols-3 gap-3 my-auto">
              {TOOLKIT_PANELS.map((panel) => (
                <div key={panel.id} className="border border-white/10 bg-[#0b0b10] p-3">
                  <div className="font-mono-tech text-[9px] font-bold text-[#e11d2e]">
                    {panel.index} // {panel.title}
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {panel.items.map((item) => (
                      <span
                        key={item.name}
                        className="border border-white/10 bg-black px-1.5 py-0.5 font-mono-tech text-[9.5px] text-zinc-200"
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDrawer('toolkit');
                }}
                className="bg-[#e11d2e] px-3 py-1 font-mono-tech text-[10px] font-bold uppercase text-white cursor-pointer"
              >
                Open Interactive Toolkit →
              </button>
            </div>
          </div>
        )}

        {activeTab === 'resume' && (
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#e11d2e]">
                  ACADEMIC &amp; TECHNICAL CV
                </div>
                <h3 className="mt-0.5 font-display text-3xl font-black italic uppercase leading-none text-white">
                  PRIYAL DHOLAKIYA <span className="text-[#e11d2e]">RESUME</span>
                </h3>
              </div>
              <span className="border border-white/15 bg-black px-2.5 py-1 font-mono-tech text-[10px] text-zinc-300">
                CGPA 9.92 · 2024–2028
              </span>
            </div>

            <div className="grid grid-cols-12 gap-3 my-auto">
              <div className="col-span-7 border border-white/10 bg-[#0b0b10] p-3">
                <div className="font-mono-tech text-[9px] font-bold uppercase tracking-wider text-[#e11d2e]">
                  Summary &amp; Research
                </div>
                <p className="mt-1.5 text-[10.5px] leading-relaxed text-zinc-300 line-clamp-4">
                  {RESUME_DATA.summary}
                </p>
                <div className="mt-2 font-mono-tech text-[9.5px] text-[#ff5a47]">
                  ★ Best Poster (In-Person), ICRAET-2026 · Odoo &amp; National Highway Hackathons
                </div>
              </div>

              <div className="col-span-5 border border-white/10 bg-[#0b0b10] p-3 flex flex-col justify-between">
                <div>
                  <div className="font-mono-tech text-[9px] font-bold uppercase tracking-wider text-[#e11d2e]">
                    Core Stack &amp; Projects
                  </div>
                  <div className="mt-1.5 text-[10px] leading-snug text-zinc-300">
                    Python · Java · C/C++ · Django · DRF · React.js · NLP · BERT · PostgreSQL
                  </div>
                </div>
                <div className="mt-2 border-t border-white/10 pt-2 text-[9.5px] text-zinc-400">
                  4 Projects: TrustScan, CareerSphere, EdTube, N J Jewellers
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-2.5">
              <div className="flex items-center gap-2">
                <a
                  href={RESUME_DATA.resumeHtmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 border border-white/15 bg-black px-3 py-1 font-mono-tech text-[10px] uppercase text-zinc-200 hover:border-[#e11d2e]"
                >
                  <FileText className="h-3 w-3 text-[#e11d2e]" />
                  <span>Open Formal A4</span>
                </a>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    const w = window.open(RESUME_DATA.resumeHtmlUrl, '_blank', 'noopener,noreferrer');
                    if (w) w.addEventListener('load', () => w.print());
                  }}
                  className="inline-flex items-center gap-1.5 border border-white/15 bg-black px-3 py-1 font-mono-tech text-[10px] uppercase text-zinc-200 hover:border-[#e11d2e] cursor-pointer"
                >
                  <Printer className="h-3 w-3 text-[#e11d2e]" />
                  <span>Print / Save PDF</span>
                </button>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDrawer('resume');
                }}
                className="bg-[#e11d2e] px-3 py-1 font-mono-tech text-[10px] font-bold uppercase text-white cursor-pointer"
              >
                Open Full Resume →
              </button>
            </div>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#e11d2e]">
                DIRECT COMMUNICATIONS
              </div>
              <h3 className="mt-1 font-display text-4xl font-black italic uppercase leading-none text-white">
                LET&apos;S BUILD SOMETHING <span className="text-[#e11d2e]">IMPACTFUL.</span>
              </h3>
              <p className="mt-2 text-xs text-zinc-300">
                Open to Summer 2027 research opportunities in AI, Machine Learning, NLP, and
                research-oriented software engineering.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <a
                href={`mailto:${IDENTITY.email}`}
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col justify-between border border-white/10 bg-[#0b0b10] p-3 hover:border-[#e11d2e]"
              >
                <Mail className="h-4 w-4 text-[#e11d2e]" />
                <div className="mt-2 font-mono-tech text-[10px] text-zinc-200 break-all">
                  {IDENTITY.email}
                </div>
              </a>
              <a
                href={IDENTITY.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col justify-between border border-white/10 bg-[#0b0b10] p-3 hover:border-[#e11d2e]"
              >
                <Github className="h-4 w-4 text-[#e11d2e]" />
                <div className="mt-2 font-mono-tech text-[10px] text-zinc-200">
                  github.com/priyaldholakiya21
                </div>
              </a>
              <a
                href={IDENTITY.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col justify-between border border-white/10 bg-[#0b0b10] p-3 hover:border-[#e11d2e]"
              >
                <Linkedin className="h-4 w-4 text-[#e11d2e]" />
                <div className="mt-2 font-mono-tech text-[10px] text-zinc-200">
                  linkedin.com/in/priyal-dholakiya
                </div>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Status Strip */}
      <div className="flex items-center justify-between border-t border-white/10 bg-[#09090d] px-4 py-1.5 font-mono-tech text-[9.5px] uppercase tracking-wider text-zinc-400">
        <span>SYSTEM ONLINE · CLICK ANY MONITOR OR TAB TO INSPECT</span>
        <span className="text-[#ff4d3b]">CGPA 9.92 · ICRAET 2026</span>
      </div>
    </div>
  );
}
