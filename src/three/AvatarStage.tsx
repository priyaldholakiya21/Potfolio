import { useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Float, Html, Text } from '@react-three/drei';
import * as THREE from 'three';

interface AvatarStageProps {
  poweredOn: boolean;
  isActive: boolean;
  onSelect: () => void;
}

export function AvatarStage({ poweredOn, isActive, onSelect }: AvatarStageProps) {
  const texture = useLoader(THREE.TextureLoader, '/assets/priyal-3d-avatar.png');
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.35;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * 0.5;
    }
  });

  return (
    <group
      position={[-2.95, 0, 0.35]}
      rotation={[0, 0.48, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={() => {
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
    >
      {/* Metallic Hologram Podium Base */}
      <mesh position={[0, 0.08, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.62, 0.72, 0.16, 32]} />
        <meshStandardMaterial color="#121319" metalness={0.88} roughness={0.26} />
      </mesh>

      {/* Glowing Crimson Podium Ring */}
      <mesh position={[0, 0.17, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.58, 0.014, 12, 48]} />
        <meshStandardMaterial
          color="#ff331f"
          emissive="#ff331f"
          emissiveIntensity={poweredOn ? (isActive ? 3.8 : 2.6) : 0.9}
          toneMapped={false}
        />
      </mesh>

      {/* Subtle Volumetric Projection Cone */}
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.42, 0.56, 1.35, 32, 1, true]} />
        <meshBasicMaterial
          color="#e11d2e"
          transparent
          opacity={poweredOn ? 0.08 : 0.03}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Custom Stylized 3D Portrait of Priyal Dholakiya */}
      <Float speed={1.5} rotationIntensity={0.04} floatIntensity={0.14}>
        <group position={[0, 1.15, 0]}>
          {/* Backlit Crimson Rim Frame */}
          <mesh ref={ring1Ref} position={[0, 0.05, -0.06]}>
            <torusGeometry args={[0.56, 0.01, 12, 64]} />
            <meshStandardMaterial
              color="#e11d2e"
              emissive="#e11d2e"
              emissiveIntensity={poweredOn ? 2.4 : 0.8}
              toneMapped={false}
            />
          </mesh>

          <mesh ref={ring2Ref} position={[0, 0.05, -0.08]} rotation={[0.4, 0, 0]}>
            <torusGeometry args={[0.68, 0.007, 10, 64]} />
            <meshStandardMaterial color="#ffffff" transparent opacity={0.22} />
          </mesh>

          <mesh position={[0, 0, 0]}>
            <planeGeometry args={[1.08, 1.44]} />
            <meshBasicMaterial
              map={texture}
              transparent
              alphaTest={0.05}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      </Float>

      {/* Researcher Nameplate on Podium */}
      <Text position={[0, 0.25, 0.58]} fontSize={0.055} letterSpacing={0.14} color="#ffffff" anchorX="center">
        PRIYAL DHOLAKIYA
      </Text>
      <Text position={[0, 0.19, 0.58]} fontSize={0.036} letterSpacing={0.12} color="#ff5a47" anchorX="center">
        M&amp;C · CGPA 9.92
      </Text>

      <Html position={[0, 2.02, 0]} center zIndexRange={[10, 0]}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className={`flex items-center gap-2 rounded-full border px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider backdrop-blur-md transition-all cursor-pointer whitespace-nowrap ${
            isActive
              ? 'border-[#ff3b1f] bg-[#e11d2e] text-white'
              : 'border-white/20 bg-black/80 text-zinc-200 hover:border-[#e11d2e]'
          }`}
        >
          <span className="text-[#ff5a47] font-bold">02</span>
          <span>Priyal · About &amp; Bio</span>
        </button>
      </Html>
    </group>
  );
}
