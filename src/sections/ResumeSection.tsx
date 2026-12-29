import { useState } from 'react';
import {
  Award,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
  Printer,
} from 'lucide-react';
import { IDENTITY, RESUME_DATA } from '../data/portfolioData';
import { WireframeReveal } from '../components/WireframeReveal';

export function ResumeSection() {
  const [viewFormat, setViewFormat] = useState<'editorial' | 'a4'>('editorial');

  const handlePrintA4 = () => {
    const win = window.open(RESUME_DATA.resumeHtmlUrl, '_blank', 'noopener,noreferrer');
    if (win) {
      win.addEventListener('load', () => {
        win.print();
      });
    }
  };

  return (
    <section
      id="resume"
      className="relative border-b border-white/10 bg-[#050505] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <WireframeReveal tag="academic.cv" tagColor="#e11d2e">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#e11d2e]">
                <span>06</span>
                <span className="h-[1px] w-6 bg-[#e11d2e]" />
                <span>Curriculum Vitae</span>
              </div>

              <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-8xl font-black italic uppercase leading-[0.84] tracking-tight text-white">
                <span className="block">ACADEMIC</span>
                <span className="block text-[#e11d2e]">RESUME.</span>
              </h2>
            </div>

            {/* Format Switch + Print/Open A4 Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex rounded-full border border-white/12 bg-[#0b0b0e] p-1">
                <button
                  type="button"
                  onClick={() => setViewFormat('editorial')}
                  className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                    viewFormat === 'editorial'
                      ? 'bg-[#e11d2e] text-white font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Interactive CV
                </button>
                <button
                  type="button"
                  onClick={() => setViewFormat('a4')}
                  className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                    viewFormat === 'a4'
                      ? 'bg-[#e11d2e] text-white font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Formal A4 Sheet
                </button>
              </div>

              <a
                href={RESUME_DATA.resumeHtmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0b0e] px-4 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-zinc-200 transition-colors hover:border-[#e11d2e] hover:text-white"
              >
                <FileText className="h-3.5 w-3.5 text-[#e11d2e]" />
                <span>Open A4</span>
                <ExternalLink className="h-3 w-3 opacity-70" />
              </a>

              <button
                type="button"
                onClick={handlePrintA4}
                className="inline-flex items-center gap-2 rounded-full bg-[#e11d2e] px-4 py-2 font-mono-tech text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_0_24px_rgba(225,29,46,0.45)] transition-all hover:bg-[#ff1e27] cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>

          {viewFormat === 'a4' ? (
            <div className="mt-8 overflow-hidden border border-white/15 bg-[#121318] p-2 sm:p-4">
              <iframe
                src={RESUME_DATA.resumeHtmlUrl}
                title="Priyal Dholakiya Formal A4 Resume"
                className="h-[78vh] min-h-[680px] w-full bg-white"
              />
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left Column: Candidate Identity, Education & Skills */}
              <div className="lg:col-span-5 space-y-6">
                {/* Identity Card with Professional Portrait */}
                <div className="panel-border bg-[#0b0b0e] p-6">
                  <div className="flex items-center gap-5">
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-2 border-[#e11d2e] bg-black">
                      <img
                        src={RESUME_DATA.photoUrl}
                        alt={IDENTITY.fullName}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-3xl font-black uppercase tracking-tight text-white">
                        {IDENTITY.fullName}
                      </h3>
                      <p className="mt-1 font-mono-tech text-[10.5px] uppercase tracking-wider text-[#ff4d5a]">
                        {RESUME_DATA.headline}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-4 text-xs text-zinc-300">
                    <div className="flex items-center gap-2.5">
                      <Phone className="h-3.5 w-3.5 text-[#e11d2e]" />
                      <span>{RESUME_DATA.phone}</span>
                    </div>
                    <a
                      href={`mailto:${IDENTITY.email}`}
                      className="flex items-center gap-2.5 hover:text-white"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#e11d2e]" />
                      <span>{IDENTITY.email}</span>
                    </a>
                    <a
                      href={IDENTITY.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 hover:text-white"
                    >
                      <Linkedin className="h-3.5 w-3.5 text-[#e11d2e]" />
                      <span>linkedin.com/in/priyal-dholakiya</span>
                    </a>
                    <a
                      href={IDENTITY.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 hover:text-white"
                    >
                      <Github className="h-3.5 w-3.5 text-[#e11d2e]" />
                      <span>github.com/priyaldholakiya21</span>
                    </a>
                  </div>
                </div>

                {/* Education & Coursework */}
                <div className="panel-border bg-[#0b0b0e] p-6">
                  <div className="flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#e11d2e]">
                    <GraduationCap className="h-4 w-4" />
                    <span>Education</span>
                  </div>
                  <h4 className="mt-3 text-lg font-bold text-white">
                    Bachelor of Mathematics and Computing
                  </h4>
                  <p className="mt-1 font-mono-tech text-xs text-zinc-400">
                    {RESUME_DATA.location}
                  </p>
                  <div className="mt-3 inline-flex items-baseline gap-2 border border-[#e11d2e]/40 bg-[#e11d2e]/10 px-3 py-1">
                    <span className="font-display text-2xl font-black italic text-[#e11d2e]">
                      9.76 / 10
                    </span>
                    <span className="font-mono-tech text-[10px] uppercase text-zinc-300">
                      Official CGPA
                    </span>
                  </div>

                  <div className="mt-4 border-t border-white/10 pt-4">
                    <div className="font-mono-tech text-[10px] uppercase tracking-wider text-zinc-400">
                      Relevant Coursework
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {RESUME_DATA.coursework.map((course) => (
                        <span
                          key={course}
                          className="border border-white/10 bg-black/70 px-2.5 py-1 font-mono-tech text-[11px] text-zinc-300"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Technical Skills Matrix */}
                <div className="panel-border bg-[#0b0b0e] p-6">
                  <div className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#e11d2e]">
                    Technical Skills
                  </div>
                  <div className="mt-4 space-y-3">
                    {RESUME_DATA.skillGroups.map((group) => (
                      <div key={group.label} className="border-b border-white/10 pb-2.5 last:border-none last:pb-0">
                        <div className="text-xs font-semibold text-white">{group.label}</div>
                        <div className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {group.values}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Summary, Projects & Achievements */}
              <div className="lg:col-span-7 space-y-6">
                {/* Professional Summary */}
                <div className="panel-border bg-[#0b0b0e] p-6">
                  <div className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#e11d2e]">
                    Professional Summary
                  </div>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-200">
                    {RESUME_DATA.summary}
                  </p>
                </div>

                {/* Research & Technical Projects */}
                <div className="panel-border bg-[#0b0b0e] p-6">
                  <div className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#e11d2e]">
                    Research &amp; Technical Projects
                  </div>
                  <div className="mt-4 divide-y divide-white/10">
                    {RESUME_DATA.projects.map((proj) => (
                      <div key={proj.title} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <h4 className="text-base font-bold text-white">{proj.title}</h4>
                            <div className="mt-0.5 font-mono-tech text-[11px] text-[#ff5a47]">
                              {proj.tech}
                            </div>
                          </div>
                          {proj.githubUrl && (
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 border border-white/15 bg-black px-2.5 py-1 font-mono-tech text-[10px] uppercase text-zinc-200 hover:border-[#e11d2e]"
                            >
                              <span>Repo</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                        <ul className="mt-2.5 space-y-1.5 text-xs sm:text-sm text-zinc-300">
                          {proj.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#e11d2e]" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Achievements & Research Activities */}
                <div className="panel-border bg-[#0b0b0e] p-6">
                  <div className="flex items-center gap-2 font-mono-tech text-xs font-bold uppercase tracking-[0.18em] text-[#e11d2e]">
                    <Award className="h-4 w-4" />
                    <span>Achievements &amp; Research Activities</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
                    {RESUME_DATA.achievements.map((item) => (
                      <li key={item.highlight} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#e11d2e]" />
                        <span>
                          <strong className="text-white">{item.highlight}</strong> {item.detail}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </WireframeReveal>
      </div>
    </section>
  );
}
