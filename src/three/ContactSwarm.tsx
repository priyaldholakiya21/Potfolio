import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SWARM_COLORS = [
  '#e11d2e',
  '#ff3b1f',
  '#38bdf8',
  '#facc15',
  '#a855f7',
  '#22c55e',
  '#fb7185',
];

function SwarmParticles() {
  const groupRef = useRef<THREE.Group>(null);
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  const particles = useMemo(() => {
    const count = 48;
    return Array.from({ length: count }, (_, i) => {
      // Fibonacci sphere distribution for crisp orbital symmetry
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 1.45 + (i % 3) * 0.28;
      return {
        pos: new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.sin(phi) * Math.sin(theta),
          radius * Math.cos(phi)
        ),
        color: SWARM_COLORS[i % SWARM_COLORS.length],
        speed: 0.4 + (i % 5) * 0.12,
        scale: 0.8 + (i % 3) * 0.22,
      };
    });
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.22 + state.pointer.x * 0.4;
      groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.15 + state.pointer.y * 0.25;
    }

    meshRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const p = particles[idx];
      const pulse = 1 + Math.sin(t * 1.8 + idx) * 0.08;
      mesh.position.copy(p.pos).multiplyScalar(pulse);
      mesh.lookAt(0, 0, 0);
    });
  });

  return (
    <group ref={groupRef}>
      {/* Central Crimson Energy Core */}
      <mesh>
        <sphereGeometry args={[0.42, 24, 24]} />
        <meshStandardMaterial
          color="#e11d2e"
          emissive="#e11d2e"
          emissiveIntensity={1.6}
          roughness={0.2}
        />
      </mesh>

      {/* Subtle Orbital Wireframe Sphere */}
      <mesh>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.07} />
      </mesh>

      {/* Directional Colorful Shard Arrows matching 00:38-00:42 */}
      {particles.map((p, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
          position={p.pos}
          scale={p.scale}
        >
          <coneGeometry args={[0.07, 0.22, 3]} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.color}
            emissiveIntensity={1.1}
          />
        </mesh>
      ))}
    </group>
  );
}

export function ContactSwarm() {
  return (
    <div className="relative flex h-[320px] sm:h-[390px] w-full flex-col items-center justify-center">
      <div className="h-full w-full">
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 4.6], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.6} />
          <pointLight position={[3, 3, 3]} intensity={2} color="#e11d2e" />
          <SwarmParticles />
        </Canvas>
      </div>
      <div className="pointer-events-none -mt-4 font-mono-tech text-[10px] uppercase tracking-[0.26em] text-zinc-400">
        INTERACTIVE 3D NEURAL SWARM
      </div>
    </div>
  );
}
