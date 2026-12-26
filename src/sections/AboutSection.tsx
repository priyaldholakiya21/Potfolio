import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BookOpen, Compass, Cpu } from 'lucide-react';
import { ABOUT_PILLARS } from '../data/portfolioData';
import { WireframeReveal } from '../components/WireframeReveal';

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS = [BookOpen, Cpu, Compass];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.about-pillar', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-pillars-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative border-b border-white/10 bg-[#050505] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <WireframeReveal tag="about.philosophy" tagColor="#e11d2e">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column (~30%) */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#e11d2e]">
                  <span>01</span>
                  <span className="h-[1px] w-6 bg-[#e11d2e]" />
                  <span>About</span>
                </div>

                <h2 className="mt-4 font-display text-5xl sm:text-6xl font-black uppercase leading-[0.88] tracking-tight text-white">
                  Background &amp;
                  <span className="block text-[#e11d2e]">Philosophy</span>
                </h2>
              </div>

              <div className="mt-8 hidden lg:flex flex-col gap-3 border-l border-white/10 pl-4">
                {ABOUT_PILLARS.map((p) => (
                  <div
                    key={p.code}
                    className="flex items-center gap-3 font-mono-tech text-xs text-zinc-400"
                  >
                    <span className="text-[#e11d2e] font-semibold">{p.code}</span>
                    <span>—</span>
                    <span className="text-zinc-300">{p.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column (~70%): Editorial Highlight Paragraph + 3 Dark Panels */}
            <div className="lg:col-span-8">
              <p className="text-2xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.22] tracking-tight text-zinc-100">
                I am a{' '}
                <span className="text-[#e11d2e] font-semibold">
                  Mathematics and Computing undergraduate
                </span>{' '}
                passionate about{' '}
                <span className="text-[#e11d2e] font-semibold">
                  building intelligent systems
                </span>
                ,{' '}
                <span className="text-white underline decoration-[#e11d2e]/60 underline-offset-8">
                  exploring computational problems
                </span>{' '}
                and transforming ideas into{' '}
                <span className="text-[#e11d2e] font-semibold">
                  meaningful software solutions
                </span>
                .
              </p>

              {/* 3 Compact Information Areas */}
              <div className="about-pillars-grid mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
                {ABOUT_PILLARS.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx] ?? Cpu;
                  return (
                    <div
                      key={pillar.code}
                      className="about-pillar panel-border panel-border-hover group relative flex flex-col justify-between bg-[#0b0b0e] p-6"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono-tech text-xs font-bold tracking-widest text-[#e11d2e]">
                            {pillar.code}
                          </span>
                          <div className="flex h-8 w-8 items-center justify-center border border-white/10 bg-black/60 text-zinc-400 transition-colors group-hover:border-[#e11d2e]/50 group-hover:text-[#e11d2e]">
                            <Icon className="h-4 w-4" />
                          </div>
                        </div>

                        <h3 className="mt-5 font-display text-2xl font-extrabold uppercase tracking-tight text-white">
                          {pillar.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                          {pillar.description}
                        </p>
                      </div>

                      <div className="mt-6 h-[1px] w-full bg-gradient-to-r from-[#e11d2e]/40 via-white/10 to-transparent" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </WireframeReveal>
      </div>
    </section>
  );
}
