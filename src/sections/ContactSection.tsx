import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { IDENTITY } from '../data/portfolioData';
import { ContactSwarm } from '../three/ContactSwarm';
import { WireframeReveal } from '../components/WireframeReveal';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#050505] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle bottom crimson radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(225,29,46,0.28) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-8">
        <WireframeReveal tag="contact.connect" tagColor="#e11d2e">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Side: Oversized Headline + Working Email/GitHub/LinkedIn Links */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#e11d2e]">
                <span>06</span>
                <span className="h-[1px] w-6 bg-[#e11d2e]" />
                <span>Get In Touch</span>
              </div>

              <h2 className="mt-4 font-display text-6xl sm:text-7xl lg:text-[6.2rem] font-black italic uppercase leading-[0.84] tracking-tight text-white">
                <span className="block">LET&apos;S BUILD</span>
                <span className="block">SOMETHING</span>
                <span className="block text-[#e11d2e]">IMPACTFUL.</span>
              </h2>

              <p className="mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-zinc-400">
                Interested in research, intelligent systems, meaningful collaboration and
                challenging technical problems — especially Summer 2027 research opportunities in AI,
                Machine Learning, NLP, and computational sciences.
              </p>

              {/* Direct Email */}
              <div className="mt-7">
                <a
                  href={`mailto:${IDENTITY.email}`}
                  className="group inline-flex items-center gap-2 font-mono-tech text-sm sm:text-base font-medium text-zinc-200 underline decoration-[#e11d2e]/60 underline-offset-8 transition-colors hover:text-[#e11d2e]"
                >
                  <Mail className="h-4 w-4 text-[#e11d2e]" />
                  <span>{IDENTITY.email}</span>
                </a>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${IDENTITY.email}?subject=Research%20%2F%20Collaboration%20Inquiry`}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#e11d2e] px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-[0_0_28px_rgba(225,29,46,0.5)] transition-all hover:bg-[#ff1e27] hover:scale-[1.02]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send an Email</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={IDENTITY.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0b0e] px-5 py-3 text-xs sm:text-sm font-semibold text-zinc-200 transition-colors hover:border-[#e11d2e] hover:text-white"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>

                <a
                  href={IDENTITY.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0b0e] px-5 py-3 text-xs sm:text-sm font-semibold text-zinc-200 transition-colors hover:border-[#e11d2e] hover:text-white"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </div>
            </div>

            {/* Right Side: 3D Particle Swarm Sphere (matches 00:38-00:42) */}
            <div className="lg:col-span-5">
              <ContactSwarm />
            </div>
          </div>
        </WireframeReveal>
      </div>
    </section>
  );
}
