import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { WireframeReveal } from '../components/WireframeReveal';

export function StatementSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.25 });

  return (
    <section
      id="statement"
      className="relative overflow-hidden border-b border-white/10 bg-[#050505] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <WireframeReveal tag="ethos.build" tagColor="#ff3b1f">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Side: Giant Condensed Statement Typography (matches 00:26-00:29) */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#e11d2e]">
                <span>04</span>
                <span className="h-[1px] w-6 bg-[#e11d2e]" />
                <span>Engineering Ethos</span>
              </div>

              <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[6rem] font-black italic uppercase leading-[0.84] tracking-tight text-white">
                <span className="block">LESS TALK.</span>
                <span className="block text-[#e11d2e]">MORE</span>
                <span className="block">INNOVATION.</span>
              </h2>

              <p className="mt-6 max-w-lg text-sm sm:text-base leading-relaxed text-zinc-400">
                Real engineering lives in experimentation, rigorous iteration, and turning complex
                mathematical and AI concepts into intelligent applications that solve real-world
                problems through continuous learning.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 font-mono-tech text-[11px] uppercase tracking-wider text-zinc-400">
                <span className="border border-white/10 bg-[#0b0b0e] px-3 py-1.5 text-zinc-200">
                  Experimentation
                </span>
                <span className="border border-white/10 bg-[#0b0b0e] px-3 py-1.5 text-zinc-200">
                  Intelligent Systems
                </span>
                <span className="border border-white/10 bg-[#0b0b0e] px-3 py-1.5 text-zinc-200">
                  Continuous Learning
                </span>
              </div>
            </div>

            {/* Right Side: Glowing Tilted Crimson-Orange Contrasting Panel (matches 00:27-00:29) */}
            <div ref={cardRef} className="lg:col-span-6 flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, rotate: -3, scale: 0.94 }}
                animate={
                  isInView
                    ? { opacity: 1, rotate: -1.5, scale: 1 }
                    : { opacity: 0, rotate: -3, scale: 0.94 }
                }
                whileHover={{ rotate: 0, scale: 1.015 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="crimson-glow relative w-full max-w-xl overflow-hidden border border-[#ff6b4a]/60 bg-gradient-to-br from-[#e11d2e] via-[#ef2b24] to-[#ff3b1f] p-8 sm:p-11"
              >
                {/* Subtle inner scan-grid */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-15"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(0,0,0,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.35) 1px, transparent 1px)',
                    backgroundSize: '26px 26px',
                  }}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between font-mono-tech text-[11px] font-bold uppercase tracking-[0.2em] text-black/75">
                    <span>SYSTEM_PRINCIPLE // 01</span>
                    <span className="h-2 w-2 rounded-full bg-black/80" />
                  </div>

                  <p className="mt-5 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-black italic uppercase leading-[0.9] tracking-tight text-[#08080a]">
                    IF IT ISN&apos;T BUILT WITH RIGOR, IT&apos;S JUST A THEORY.
                  </p>

                  <div className="mt-7 flex items-center justify-between border-t border-black/20 pt-4 font-mono-tech text-xs font-semibold uppercase tracking-wider text-black/80">
                    <span>Research → Prototype → System</span>
                    <span>Priyal Dholakiya</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </WireframeReveal>
      </div>
    </section>
  );
}
