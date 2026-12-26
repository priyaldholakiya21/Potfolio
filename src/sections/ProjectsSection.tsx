import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  ChevronDown,
  Cpu,
  Database,
  ExternalLink,
  Layers,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';
import { WireframeReveal } from '../components/WireframeReveal';

function ProjectArchitecturePreview({ project }: { project: ProjectItem }) {
  return (
    <div className="relative overflow-hidden border border-white/10 bg-[#070709] p-5">
      {/* Subtle blueprint grid inside preview */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
          <Terminal className="h-3.5 w-3.5 text-[#e11d2e]" />
          <span>System Architecture Preview — {project.name}</span>
        </div>
        <span className="border border-white/10 bg-black/70 px-2 py-0.5 font-mono-tech text-[10px] text-zinc-300">
          {project.year}
        </span>
      </div>

      {/* Interactive Pipeline Visual Blocks */}
      <div className="relative z-10 mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {project.architecture.map((layer, idx) => (
          <div
            key={layer}
            className="flex flex-col justify-between border border-white/10 bg-[#0d0d11]/95 p-3.5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#e11d2e]">
                Layer 0{idx + 1}
              </span>
              {idx === 0 ? (
                <Layers className="h-3.5 w-3.5 text-zinc-400" />
              ) : idx === 1 ? (
                <Cpu className="h-3.5 w-3.5 text-zinc-400" />
              ) : (
                <Database className="h-3.5 w-3.5 text-zinc-400" />
              )}
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-zinc-200">{layer}</p>
          </div>
        ))}
      </div>

      {/* Technology Stack Bar */}
      <div className="relative z-10 mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="border border-white/10 bg-black/80 px-2.5 py-1 font-mono-tech text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {project.recognition && (
          <div className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#e11d2e]">
            <Award className="h-3.5 w-3.5" />
            <span>{project.recognition}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const [expandedId, setExpandedId] = useState<string>('trustscan');

  const toggleProject = (id: string) => {
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="projects"
      className="relative border-b border-white/10 bg-[#050505] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <WireframeReveal tag="work.shipped" tagColor="#e11d2e">
          {/* Header Row matching 00:12-00:14 of video */}
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#e11d2e]">
                <span>02</span>
                <span className="h-[1px] w-6 bg-[#e11d2e]" />
                <span>Selected Work</span>
              </div>

              <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-8xl font-black italic uppercase leading-[0.84] tracking-tight text-white">
                <span className="block">THINGS I&apos;VE</span>
                <span className="block text-[#e11d2e]">SHIPPED.</span>
              </h2>
            </div>

            <p className="max-w-md text-sm sm:text-base leading-relaxed text-zinc-400">
              AI research prototypes and full-stack software systems built around Natural Language
              Processing, semantic retrieval, and structured web engineering.
            </p>
          </div>

          {/* Horizontal Full-Width Project Rows matching 00:14-00:18 */}
          <div className="divide-y divide-white/10">
            {PROJECTS.map((project) => {
              const isOpen = expandedId === project.id;

              return (
                <div key={project.id} className="group transition-colors">
                  {/* Main Horizontal Row */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleProject(project.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleProject(project.id);
                      }
                    }}
                    className="grid cursor-pointer grid-cols-1 items-center gap-5 py-7 sm:py-9 lg:grid-cols-12 lg:gap-6 transition-colors hover:bg-white/[0.02] px-1 sm:px-3"
                  >
                    {/* Left: Project Index + Giant Italic Title */}
                    <div className="lg:col-span-5 flex items-baseline gap-4">
                      <span className="font-mono-tech text-xs font-bold text-[#e11d2e]">
                        {project.index}
                      </span>
                      <div>
                        <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black italic uppercase leading-none tracking-tight text-white transition-colors group-hover:text-[#e11d2e]">
                          {project.name}
                        </h3>
                        <p className="mt-1.5 font-mono-tech text-xs uppercase tracking-wider text-zinc-400">
                          {project.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Center: Concise Description + Tech Pills */}
                    <div className="lg:col-span-4">
                      <p className="text-sm leading-relaxed text-zinc-300">
                        {project.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border border-white/10 bg-[#0d0d11] px-2.5 py-0.5 font-mono-tech text-[11px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right: Recognition / Year / Expand */}
                    <div className="lg:col-span-3 flex flex-wrap items-center justify-between lg:justify-end gap-4">
                      <div className="text-left lg:text-right">
                        <div className="inline-flex items-center gap-1.5 bg-[#e11d2e]/15 border border-[#e11d2e]/40 px-2.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#ff4d5a]">
                          {project.recognition ? <Award className="h-3 w-3" /> : <ShieldCheck className="h-3 w-3" />}
                          <span>{project.badge}</span>
                        </div>
                        <div className="mt-1.5 font-display text-2xl font-black italic text-white">
                          {project.year}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`${project.name} GitHub repository`}
                            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-black text-zinc-200 transition-colors hover:border-[#e11d2e] hover:text-[#e11d2e]"
                          >
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        )}
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-black text-zinc-300 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 border-[#e11d2e] text-[#e11d2e]' : ''
                          }`}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Expandable Detailed Architecture & Implementation Drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-6 bg-[#09090c] p-5 sm:p-7 border-t border-white/10 lg:grid-cols-12">
                          {/* Architecture Visual Preview */}
                          <div className="lg:col-span-7">
                            <ProjectArchitecturePreview project={project} />
                          </div>

                          {/* Problem, Functionality & Recognition */}
                          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
                            <div>
                              <h4 className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#e11d2e]">
                                Problem Statement
                              </h4>
                              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                                {project.problemStatement}
                              </p>

                              <h4 className="mt-5 font-mono-tech text-[11px] font-bold uppercase tracking-[0.18em] text-[#e11d2e]">
                                Key Implemented Functionality
                              </h4>
                              <ul className="mt-2 space-y-2">
                                {project.functionality.map((fn) => (
                                  <li
                                    key={fn}
                                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                                  >
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#e11d2e]" />
                                    <span>{fn}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {project.githubUrl ? (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-fit items-center gap-2 border border-[#e11d2e] bg-[#e11d2e]/10 px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#e11d2e]"
                              >
                                <span>View Source on GitHub</span>
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <div className="font-mono-tech text-[11px] uppercase tracking-wider text-zinc-500">
                                Private / academic repository — architecture overview provided above
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </WireframeReveal>
      </div>
    </section>
  );
}
