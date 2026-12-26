import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

interface HeroSceneProps {
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  scrollProgressRef: React.MutableRefObject<number>;
}

function PerspectiveFloorGrid() {
  const gridRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!gridRef.current) return;
    // Subtle continuous forward drift on the horizon wireframe grid
    gridRef.current.position.z = (state.clock.elapsedTime * 0.45) % 1.5;
  });

  return (
    <group ref={gridRef} position={[0, -2.05, -2]}>
      <gridHelper args={[48, 34, '#e11d2e', '#24242b']} position={[0, 0, 0]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[52, 52]} />
        <meshBasicMaterial color="#050505" transparent opacity={0.86} />
      </mesh>
    </group>
  );
}

function FloatingTechObjects() {
  return (
    <group>
      {/* Left orbital wireframe octahedron */}
      <Float speed={1.6} rotationIntensity={0.8} floatIntensity={0.8}>
        <mesh position={[-4.8, 1.3, -2.8]} scale={0.7}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#e11d2e"
            wireframe
            emissive="#e11d2e"
            emissiveIntensity={0.55}
          />
        </mesh>
      </Float>

      {/* Right wireframe icosahedron */}
      <Float speed={1.4} rotationIntensity={0.7} floatIntensity={0.9}>
        <mesh position={[4.9, 1.1, -3.2]} scale={0.75}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#ffffff"
            wireframe
            transparent
            opacity={0.28}
          />
        </mesh>
      </Float>

      {/* Background rotating crimson torus ring framing center avatar */}
      <Float speed={1.2} rotationIntensity={0.35} floatIntensity={0.45}>
        <mesh position={[0, 0.25, -2.8]} rotation={[0.25, 0.15, 0]}>
          <torusGeometry args={[2.55, 0.014, 12, 96]} />
          <meshBasicMaterial color="#e11d2e" transparent opacity={0.42} />
        </mesh>
      </Float>

      {/* Outer subtle slate ring */}
      <Float speed={0.9} rotationIntensity={0.25} floatIntensity={0.3}>
        <mesh position={[0, 0.25, -3.3]} rotation={[-0.35, -0.2, 0.2]}>
          <torusGeometry args={[3.25, 0.01, 12, 96]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.14} />
        </mesh>
      </Float>

      {/* Lower floating neural cube */}
      <Float speed={1.8} rotationIntensity={1} floatIntensity={0.6}>
        <mesh position={[-3.4, -1.1, -1.5]} scale={0.35}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#ff3b1f" wireframe emissive="#ff3b1f" emissiveIntensity={0.4} />
        </mesh>
      </Float>
    </group>
  );
}

function AtmosphericParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const count = 240;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#e11d2e'),
      new THREE.Color('#ff3b1f'),
      new THREE.Color('#ffffff'),
      new THREE.Color('#38bdf8'),
    ];

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.35) * 9;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.025;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
      />
    </points>
  );
}

function CameraRig({ mouseRef, scrollProgressRef }: HeroSceneProps) {
  useFrame((state) => {
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;
    const scrollShift = scrollProgressRef.current * 1.1;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, mx * 0.55, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      0.35 + my * 0.25 - scrollShift * 0.4,
      0.05
    );
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 6.2 + scrollShift * 0.8, 0.05);
    state.camera.lookAt(0, 0.1, 0);
  });

  return null;
}

export function HeroScene({ mouseRef, scrollProgressRef }: HeroSceneProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.35, 6.2], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={['#050505', 6, 22]} />
        <ambientLight intensity={0.45} />
        <pointLight position={[3, 2, 3]} intensity={2.2} color="#e11d2e" />
        <pointLight position={[-4, 3, 2]} intensity={1.1} color="#ffffff" />

        <CameraRig mouseRef={mouseRef} scrollProgressRef={scrollProgressRef} />
        <PerspectiveFloorGrid />
        <FloatingTechObjects />
        <AtmosphericParticles />
      </Canvas>
    </div>
  );
}
