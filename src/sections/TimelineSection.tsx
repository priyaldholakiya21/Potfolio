import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Target } from 'lucide-react';
import { IDENTITY, TIMELINE_MILESTONES } from '../data/portfolioData';
import { WireframeReveal } from '../components/WireframeReveal';

gsap.registerPlugin(ScrollTrigger);

export function TimelineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [cgpaDisplay, setCgpaDisplay] = useState('0.00');

  useEffect(() => {
    if (!sectionRef.current) return;

    const counter = { value: 0 };
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        value: 9.76,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
        onUpdate: () => {
          setCgpaDisplay(counter.value.toFixed(2));
        },
      });

      gsap.from('.timeline-row', {
        x: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.timeline-rows-wrap',
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="timeline"
      ref={sectionRef}
      className="relative border-b border-white/10 bg-[#050505] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <WireframeReveal tag="academic.timeline" tagColor="#e11d2e">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
            {/* LEFT SIDE: Sticky Academic Foundation & Oversized 9.76 CGPA (matches 00:20-00:24) */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#e11d2e]">
                  <span>03</span>
                  <span className="h-[1px] w-6 bg-[#e11d2e]" />
                  <span>Education &amp; Milestones</span>
                </div>

                <h2 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-black italic uppercase leading-[0.86] tracking-tight text-white">
                  <span className="block">ACADEMIC</span>
                  <span className="block">FOUNDATION.</span>
                </h2>

                {/* Oversized Crimson CGPA Display */}
                <div className="mt-6 flex items-baseline gap-4">
                  <span className="font-display text-7xl sm:text-8xl xl:text-[7.5rem] font-black italic leading-none tracking-tighter text-[#e11d2e] drop-shadow-[0_0_35px_rgba(225,29,46,0.35)]">
                    {cgpaDisplay}
                  </span>
                  <div className="font-mono-tech text-xs uppercase tracking-widest text-zinc-400">
                    <span className="block text-white font-bold">Official CGPA</span>
                    <span className="block">Scale / 10.00</span>
                  </div>
                </div>

                {/* Editorial University Block */}
                <div className="mt-6 border border-white/10 bg-[#0b0b0e] p-5 sm:p-6">
                  <div className="flex items-center gap-2.5 text-[#e11d2e]">
                    <GraduationCap className="h-5 w-5" />
                    <span className="font-mono-tech text-xs font-bold uppercase tracking-[0.18em]">
                      {IDENTITY.education.institution}
                    </span>
                  </div>

                  <div className="mt-3 font-display text-3xl sm:text-4xl font-black uppercase leading-tight text-white">
                    {IDENTITY.education.degree}
                  </div>
                  <div className="mt-1 text-base font-medium text-zinc-300">
                    {IDENTITY.education.major}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/10 pt-3 font-mono-tech text-xs text-zinc-400">
                    <span>
                      Expected Graduation:{' '}
                      <strong className="text-white">{IDENTITY.education.graduation}</strong>
                    </span>
                    <span className="text-white/20">|</span>
                    <span>
                      CGPA: <strong className="text-[#e11d2e]">{IDENTITY.education.cgpa}</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Vertical Milestone Rows with Bold Crimson Years (2024–2027) */}
            <div className="timeline-rows-wrap lg:col-span-7 flex flex-col divide-y divide-white/10 border-y border-white/10">
              {TIMELINE_MILESTONES.map((item) => (
                <div
                  key={item.year}
                  className="timeline-row group flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-center sm:gap-6 px-2 sm:px-4 transition-colors hover:bg-white/[0.02]"
                >
                  <div className="max-w-xl">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#e11d2e] transition-colors">
                        {item.title}
                      </h3>
                      {item.isGoal && (
                        <span className="inline-flex items-center gap-1 border border-[#ff3b1f]/50 bg-[#ff3b1f]/15 px-2 py-0.5 font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#ff6b4a]">
                          <Target className="h-3 w-3" />
                          <span>Goal / Aspiration</span>
                        </span>
                      )}
                    </div>

                    <div className="mt-1 font-mono-tech text-xs uppercase tracking-wider text-zinc-400">
                      {item.context}
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-white/10 bg-[#0d0d11] px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Far-right Bold Crimson Year matching 00:21-00:24 */}
                  <div className="shrink-0 text-left sm:text-right">
                    <span
                      className={`font-display text-5xl sm:text-6xl font-black italic tracking-tight ${
                        item.isGoal ? 'text-[#ff3b1f]' : 'text-[#e11d2e]'
                      }`}
                    >
                      {item.year}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </WireframeReveal>
      </div>
    </section>
  );
}
