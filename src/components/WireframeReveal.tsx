import { ReactNode, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface WireframeRevealProps {
  children: ReactNode;
  tag?: string;
  tagColor?: string;
  className?: string;
  delay?: number;
}

/**
 * Reproduces the signature blueprint wireframe bounding-box & multiplayer tag
 * transition observed between sections in the reference recording.
 */
export function WireframeReveal({
  children,
  tag = 'section.render',
  tagColor = '#e11d2e',
  className = '',
  delay = 0,
}: WireframeRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.12 });

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Transient blueprint wireframe outline overlay */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.85, scale: 0.985 }}
        animate={
          isInView
            ? { opacity: 0, scale: 1 }
            : { opacity: 0.85, scale: 0.985 }
        }
        transition={{ duration: 0.85, delay: delay + 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute -inset-2 z-20 border border-dashed border-[#e11d2e]/45"
      >
        <div
          className="absolute -top-3 left-3 flex items-center gap-1.5 rounded px-2 py-0.5 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-white shadow-lg"
          style={{ backgroundColor: tagColor }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          {tag}
        </div>
        {/* Corner alignment ticks */}
        <span className="absolute -top-1 -left-1 h-2 w-2 border-t-2 border-l-2 border-[#e11d2e]" />
        <span className="absolute -top-1 -right-1 h-2 w-2 border-t-2 border-r-2 border-[#e11d2e]" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 border-b-2 border-l-2 border-[#e11d2e]" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 border-b-2 border-r-2 border-[#e11d2e]" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
        transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
