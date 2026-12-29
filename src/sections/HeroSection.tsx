import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, FileText, Github, Mail } from 'lucide-react';
import { HERO_TICKER_ITEMS, IDENTITY } from '../data/portfolioData';
import { HeroScene } from '../three/HeroScene';
import { TechTicker } from '../components/TechTicker';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onNavigate: (id: string) => void;
}

export function HeroSection({ ready, onNavigate }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const avatarWrapRef = useRef<HTMLDivElement>(null);
  const backdropTextRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseRef.current.x = nx;
      mouseRef.current.y = ny;

      if (avatarWrapRef.current) {
        gsap.to(avatarWrapRef.current, {
          rotateY: nx * 6,
          rotateX: ny * 4,
          x: nx * 12,
          y: -ny * 8,
          duration: 0.7,
          ease: 'power2.out',
        });
      }

      if (backdropTextRef.current) {
        gsap.to(backdropTextRef.current, {
          x: -nx * 16,
          duration: 0.9,
          ease: 'power2.out',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          if (avatarWrapRef.current) {
            gsap.set(avatarWrapRef.current, {
              scale: 1 - self.progress * 0.08,
            });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#050505] pt-20 sm:pt-24"
    >
      {/* 3D WebGL perspective grid + floating tech geometry + atmospheric particles */}
      <HeroScene mouseRef={mouseRef} scrollProgressRef={scrollProgressRef} />

      {/* Crimson ambient top & behind-avatar radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(225,29,46,0.28) 0%, rgba(225,29,46,0.06) 36%, rgba(5,5,5,0) 68%)',
        }}
      />

      {/* Main Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 sm:px-8 pb-6">
        {/* Giant Oversized Crimson PORTFOLIO Backdrop Typography */}
        <div
          ref={backdropTextRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 sm:top-4 md:top-2 z-0 flex items-center justify-center select-none overflow-hidden"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[21vw] sm:text-[18.5vw] lg:text-[16.5vw] font-black uppercase leading-[0.82] tracking-[-0.04em] text-[#e11d2e] opacity-90 drop-shadow-[0_0_60px_rgba(225,29,46,0.35)]"
          >
            PORTFOLIO
          </motion.span>
        </div>

        {/* 3-Column Hero Composition matching reference recording */}
        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4 pt-12 sm:pt-16 lg:pt-8">
          {/* LEFT SIDE: Greeting, Giant Name, Role & Buttons */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 lg:order-1 lg:col-span-4 flex flex-col items-start text-left"
          >
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3 py-1 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e11d2e]" />
              <span className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.2em] text-zinc-300">
                {IDENTITY.greeting}
              </span>
            </div>

            <h1 className="font-display text-6xl sm:text-7xl xl:text-[5.5rem] font-black italic uppercase leading-[0.86] tracking-tight text-white">
              <span className="block">{IDENTITY.firstName}</span>
              <span className="block">{IDENTITY.lastName}</span>
            </h1>

            <div className="mt-4 inline-flex items-center bg-[#e11d2e] px-3 py-1 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_24px_rgba(225,29,46,0.45)]">
              {IDENTITY.roleBadge}
            </div>

            <p className="mt-4 max-w-sm text-sm sm:text-[15px] font-medium leading-relaxed text-zinc-200">
              {IDENTITY.roleLine}
            </p>
            <p className="mt-2 max-w-sm text-xs sm:text-sm leading-relaxed text-zinc-400">
              {IDENTITY.heroShortIntro}
            </p>

            {/* Contact, Resume & GitHub Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('contact')}
                className="group inline-flex items-center gap-2 rounded-full bg-[#e11d2e] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_28px_rgba(225,29,46,0.5)] transition-all hover:bg-[#ff1e27] hover:scale-[1.02] cursor-pointer"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Me</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <button
                onClick={() => onNavigate('resume')}
                className="inline-flex items-center gap-2 rounded-full border border-[#e11d2e]/60 bg-[#e11d2e]/15 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md transition-all hover:bg-[#e11d2e] cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                <span>Resume</span>
              </button>

              <a
                href={IDENTITY.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/70 px-5 py-2.5 text-xs sm:text-sm font-semibold text-zinc-200 backdrop-blur-md transition-all hover:border-[#e11d2e]/70 hover:text-white"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* CENTER: Stylized 3D Portrait Figure */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={ready ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2 lg:col-span-4 relative flex items-end justify-center"
            style={{ perspective: '1200px' }}
          >
            <div
              ref={avatarWrapRef}
              className="relative mx-auto flex w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[440px] items-end justify-center will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Crimson volumetric backlight halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-10 h-[72%] w-[78%] rounded-full blur-3xl opacity-45"
                style={{
                  background:
                    'radial-gradient(circle, rgba(225,29,46,0.65) 0%, rgba(255,59,31,0.22) 45%, transparent 75%)',
                }}
              />

              {/* Subtle 3D wireframe HUD ring accent behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-12 bottom-16 rounded-full border border-[#e11d2e]/20"
              />

              <img
                src="/assets/priyal-3d-avatar.png"
                alt="Stylized 3D developer portrait of Priyal Dholakiya"
                className="relative z-10 w-full h-auto object-contain select-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.95)]"
              />

              {/* Bottom grid blend mask */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-20 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
              />
            </div>
          </motion.div>

          {/* RIGHT SIDE: Academic Info, CGPA 9.76 & Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={ready ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 lg:col-span-4 flex flex-col items-start lg:items-end lg:text-right"
          >
            <div className="rounded-2xl border border-white/10 bg-[#0a0a0d]/80 p-5 sm:p-6 backdrop-blur-md shadow-[0_20px_60px_rgba(0,0,0,0.75)] max-w-md w-full">
              <div className="flex items-center lg:justify-end gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#e11d2e]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#e11d2e]" />
                <span>{IDENTITY.locationLabel}</span>
              </div>

              <h2 className="mt-2.5 text-lg sm:text-xl font-bold leading-snug text-white">
                {IDENTITY.rightHeadline}
              </h2>

              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-400">
                {IDENTITY.rightSubtext}
              </p>

              {/* 3 Compact Metrics separated by subtle hairlines (matching video 00:01) */}
              <div className="mt-5 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 pt-4 text-left lg:text-right">
                {IDENTITY.heroStats.map((stat, idx) => (
                  <div key={stat.label} className={idx > 0 ? 'pl-3 sm:pl-4' : 'pr-2'}>
                    <div
                      className={`font-display text-2xl sm:text-3xl font-black italic tracking-tight ${
                        idx === 0 ? 'text-[#e11d2e]' : 'text-white'
                      }`}
                    >
                      {stat.value}
                    </div>
                    <div className="mt-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-zinc-400">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Animated Technology Ticker */}
      <div className="relative z-20 mt-4">
        <TechTicker items={HERO_TICKER_ITEMS} />
      </div>
    </section>
  );
}
