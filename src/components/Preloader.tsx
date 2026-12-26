import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

const SHARD_COLORS = [
  '#e11d2e',
  '#ff3b1f',
  '#38bdf8',
  '#facc15',
  '#a855f7',
  '#22c55e',
  '#fb7185',
];

const SHARDS = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2;
  const radius = 64 + (i % 4) * 26;
  return {
    id: i,
    angle,
    radius,
    color: SHARD_COLORS[i % SHARD_COLORS.length],
    size: 7 + (i % 3) * 3,
    delay: (i % 7) * 0.03,
  };
});

export function Preloader({ onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<'orbit' | 'burst' | 'done'>('orbit');

  useEffect(() => {
    const t1 = window.setTimeout(() => setPhase('burst'), 950);
    const t2 = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 1550);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] overflow-hidden select-none pointer-events-none"
        >
          {/* Subtle wireframe grid flash during burst */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === 'burst' ? 0.35 : 0.08 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(225,29,46,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(225,29,46,0.14) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />

          {/* Orbiting colorful directional cursor shards (matches 00:45-00:47 of recording) */}
          <div className="relative flex items-center justify-center">
            {SHARDS.map((shard) => {
              const targetRadius = phase === 'burst' ? shard.radius * 4.2 : shard.radius;
              const x = Math.cos(shard.angle) * targetRadius;
              const y = Math.sin(shard.angle) * targetRadius;
              const deg = (shard.angle * 180) / Math.PI + 90;

              return (
                <motion.div
                  key={shard.id}
                  initial={{ x: Math.cos(shard.angle) * 28, y: Math.sin(shard.angle) * 28, opacity: 0, scale: 0.4 }}
                  animate={{
                    x,
                    y,
                    opacity: phase === 'burst' ? 0 : 0.95,
                    scale: phase === 'burst' ? 1.35 : 1,
                    rotate: deg,
                  }}
                  transition={{
                    duration: phase === 'burst' ? 0.55 : 0.75,
                    delay: phase === 'burst' ? 0 : shard.delay,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="absolute"
                  style={{
                    width: 0,
                    height: 0,
                    borderLeft: `${shard.size * 0.45}px solid transparent`,
                    borderRight: `${shard.size * 0.45}px solid transparent`,
                    borderBottom: `${shard.size * 1.25}px solid ${shard.color}`,
                    filter: `drop-shadow(0 0 8px ${shard.color})`,
                  }}
                />
              );
            })}

            {/* Center Crimson Monogram Core */}
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{
                scale: phase === 'burst' ? 1.2 : 1,
                opacity: phase === 'burst' ? 0 : 1,
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#e11d2e] shadow-[0_0_50px_rgba(225,29,46,0.85)]"
            >
              <span className="font-display text-2xl font-black italic tracking-tight text-white">
                PD
              </span>
              <span className="absolute -inset-3 rounded-full border border-[#e11d2e]/40 animate-ping" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
