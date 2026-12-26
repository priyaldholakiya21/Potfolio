import { useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, MeshReflectorMaterial, RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { LabStationId } from '../data/labStations';

interface LabRoomProps {
  poweredOn: boolean;
  activeStation: LabStationId;
  onSelectStation: (id: LabStationId) => void;
  onOpenDrawer: (section: 'about' | 'projects' | 'timeline' | 'statement' | 'toolkit' | 'contact') => void;
}

function LedStrip({
  position,
  rotation = [0, 0, 0],
  size,
  color = '#ff2e1f',
  intensity = 2.8,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  size: [number, number, number];
  color?: string;
  intensity?: number;
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={intensity}
        toneMapped={false}
      />
    </mesh>
  );
}

function StationHotspot({
  position,
  label,
  code,
  active,
  onClick,
}: {
  position: [number, number, number];
  label: string;
  code: string;
  active: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Html position={position} center zIndexRange={[10, 0]}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`group flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-mono-tech uppercase tracking-wider backdrop-blur-md transition-all cursor-pointer whitespace-nowrap shadow-lg ${
          active || hovered
            ? 'border-[#ff3b1f] bg-[#e11d2e]/90 text-white scale-105 shadow-[0_0_20px_rgba(225,29,46,0.7)]'
            : 'border-white/20 bg-black/75 text-zinc-200 hover:border-[#e11d2e]'
        }`}
      >
        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-black/50 text-[8px] font-bold text-[#ff5a47]">
          {code}
        </span>
        <span>{label}</span>
      </button>
    </Html>
  );
}

function CentralNeuralTurbine({
  poweredOn,
  isActive,
  onClick,
}: {
  poweredOn: boolean;
  isActive: boolean;
  onClick: () => void;
}) {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const speed = poweredOn ? 1 : 0.25;
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.25 * speed;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.z = -t * 0.45 * speed;
    }
    if (coreMeshRef.current) {
      const pulse = 1 + Math.sin(t * 2.4) * 0.05;
      coreMeshRef.current.scale.setScalar(pulse);
    }
  });

  const ledIntensity = poweredOn ? (isActive ? 4.2 : 3.2) : 1.0;

  return (
    <group position={[0, 2.35, -3.65]}>
      {/* Dark Matte Outer Housing */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <torusGeometry args={[0.62, 0.11, 20, 48]} />
        <meshStandardMaterial color="#121318" metalness={0.85} roughness={0.28} />
      </mesh>

      {/* Outer Glowing Crimson Ring */}
      <mesh ref={outerRingRef} position={[0, 0, 0.04]}>
        <torusGeometry args={[0.5, 0.022, 16, 48]} />
        <meshStandardMaterial
          color="#ff2e1f"
          emissive="#ff2e1f"
          emissiveIntensity={ledIntensity}
          toneMapped={false}
        />
      </mesh>

      {/* Inner Segmented Turbine Ring */}
      <mesh ref={innerRingRef} position={[0, 0, 0.06]}>
        <torusGeometry args={[0.31, 0.025, 12, 6]} />
        <meshStandardMaterial
          color="#ff4d2e"
          emissive="#ff3b1f"
          emissiveIntensity={ledIntensity * 1.1}
          toneMapped={false}
        />
      </mesh>

      {/* Deep Recessed AI Core Lens */}
      <mesh ref={coreMeshRef} position={[0, 0, 0.03]}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial
          color="#e11d2e"
          emissive="#ff2519"
          emissiveIntensity={poweredOn ? 3.5 : 0.8}
          roughness={0.15}
          metalness={0.3}
          toneMapped={false}
        />
      </mesh>

      {/* Backplate Housing */}
      <mesh position={[0, 0, -0.05]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.62, 0.68, 0.14, 32]} />
        <meshStandardMaterial color="#0b0c10" metalness={0.8} roughness={0.4} />
      </mesh>
    </group>
  );
}

export function LabRoom({
  poweredOn,
  activeStation,
  onSelectStation,
  onOpenDrawer,
}: LabRoomProps) {
  const ledPower = poweredOn ? 2.9 : 1.05;

  const rackBladeColors = useMemo(
    () => ['#ff2e1f', '#ff4d2e', '#e11d2e', '#ff3b1f'],
    []
  );

  return (
    <group>
      {/* Reflective Dark Obsidian Lab Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -0.4]} receiveShadow>
        <planeGeometry args={[18, 16]} />
        <MeshReflectorMaterial
          blur={[260, 80]}
          resolution={512}
          mixBlur={0.9}
          mixStrength={32}
          roughness={0.48}
          depthScale={1.1}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#09090d"
          metalness={0.78}
          mirror={0.45}
        />
      </mesh>

      {/* Subtle architectural floor gridlines */}
      <gridHelper args={[14, 22, '#3d1016', '#16161c']} position={[0, 0.004, -0.5]} />

      {/* Floor Perimeter LED Accent Strips */}
      <LedStrip position={[-4.25, 0.02, -0.6]} size={[0.04, 0.03, 6.8]} intensity={ledPower * 0.7} />
      <LedStrip position={[4.25, 0.02, -0.6]} size={[0.04, 0.03, 6.8]} intensity={ledPower * 0.7} />

      {/* ================= BACK FOCAL BULKHEAD WALL (Matches Reference Center) ================= */}
      <group position={[0, 2.15, -3.85]}>
        {/* Main Metallic Charcoal Wall */}
        <mesh receiveShadow>
          <boxGeometry args={[9.2, 4.5, 0.25]} />
          <meshStandardMaterial color="#0b0c10" metalness={0.72} roughness={0.42} />
        </mesh>

        {/* Recessed Inner Frame Panel */}
        <RoundedBox args={[7.2, 3.65, 0.16]} radius={0.22} smoothness={4} position={[0, -0.05, 0.12]}>
          <meshStandardMaterial color="#111218" metalness={0.78} roughness={0.34} />
        </RoundedBox>

        {/* Symmetrical Back Wall LED Arch Frame */}
        <LedStrip position={[0, 1.72, 0.21]} size={[6.6, 0.035, 0.025]} intensity={ledPower} />
        <LedStrip position={[-3.3, 0, 0.21]} size={[0.035, 3.4, 0.025]} intensity={ledPower} />
        <LedStrip position={[3.3, 0, 0.21]} size={[0.035, 3.4, 0.025]} intensity={ledPower} />

        {/* Symmetrical Angled Circuit LED Traces flanking Central Neural Core */}
        <LedStrip position={[-2.2, 0.42, 0.22]} size={[1.45, 0.03, 0.02]} intensity={ledPower} />
        <LedStrip
          position={[-1.22, 0.2, 0.22]}
          rotation={[0, 0, -0.58]}
          size={[0.85, 0.03, 0.02]}
          intensity={ledPower}
        />
        <LedStrip position={[2.2, 0.42, 0.22]} size={[1.45, 0.03, 0.02]} intensity={ledPower} />
        <LedStrip
          position={[1.22, 0.2, 0.22]}
          rotation={[0, 0, 0.58]}
          size={[0.85, 0.03, 0.02]}
          intensity={ledPower}
        />

        {/* Lower diagonal LED accents */}
        <LedStrip
          position={[-1.4, -0.35, 0.22]}
          rotation={[0, 0, 0.45]}
          size={[1.05, 0.025, 0.02]}
          intensity={ledPower * 0.85}
        />
        <LedStrip
          position={[1.4, -0.35, 0.22]}
          rotation={[0, 0, -0.45]}
          size={[1.05, 0.025, 0.02]}
          intensity={ledPower * 0.85}
        />

        {/* Subtle Engraved Facility Header on Bulkhead */}
        <Text
          position={[0, 1.42, 0.23]}
          fontSize={0.14}
          letterSpacing={0.28}
          color="#a1a1aa"
          anchorX="center"
          anchorY="middle"
        >
          PRIYAL DHOLAKIYA // AI &amp; COMPUTING RESEARCH LAB
        </Text>
      </group>

      {/* Central Glowing Circular AI Turbine / Neural Core */}
      <CentralNeuralTurbine
        poweredOn={poweredOn}
        isActive={activeStation === 'neural-core'}
        onClick={() => {
          onSelectStation('neural-core');
          onOpenDrawer('toolkit');
        }}
      />

      {/* ================= CAPSULE CEILING & OVERHEAD VENTING ================= */}
      <group position={[0, 4.35, -0.7]}>
        {/* Main Ceiling Canopy */}
        <mesh>
          <boxGeometry args={[9.4, 0.22, 7.2]} />
          <meshStandardMaterial color="#090a0e" metalness={0.75} roughness={0.38} />
        </mesh>

        {/* Center Recessed Louvered Skylight Panel */}
        <mesh position={[0, -0.1, -0.3]}>
          <boxGeometry args={[2.5, 0.14, 5.4]} />
          <meshStandardMaterial color="#14151c" metalness={0.85} roughness={0.28} />
        </mesh>
        {[-2.2, -1.3, -0.4, 0.5, 1.4].map((zOff) => (
          <mesh key={zOff} position={[0, -0.18, zOff]}>
            <boxGeometry args={[2.2, 0.04, 0.18]} />
            <meshStandardMaterial color="#1f2029" metalness={0.8} roughness={0.3} />
          </mesh>
        ))}

        {/* Twin Parallel Overhead Crimson/Orange LED Strips (Matches Reference Ceiling) */}
        <LedStrip position={[-1.55, -0.13, -0.2]} size={[0.045, 0.025, 5.8]} intensity={ledPower} />
        <LedStrip position={[-1.78, -0.13, -0.2]} size={[0.03, 0.02, 5.8]} intensity={ledPower * 0.75} />
        <LedStrip position={[1.55, -0.13, -0.2]} size={[0.045, 0.025, 5.8]} intensity={ledPower} />
        <LedStrip position={[1.78, -0.13, -0.2]} size={[0.03, 0.02, 5.8]} intensity={ledPower * 0.75} />

        {/* Curved Outer Ceiling Cove Trim */}
        <LedStrip position={[-3.7, -0.24, -0.2]} size={[0.04, 0.03, 6.2]} intensity={ledPower * 0.85} />
        <LedStrip position={[3.7, -0.24, -0.2]} size={[0.04, 0.03, 6.2]} intensity={ledPower * 0.85} />
      </group>

      {/* Angled Metallic Ceiling Chamfers */}
      <mesh position={[-4.05, 3.85, -0.7]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[1.4, 0.18, 7.2]} />
        <meshStandardMaterial color="#0d0e13" metalness={0.8} roughness={0.35} />
      </mesh>
      <mesh position={[4.05, 3.85, -0.7]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[1.4, 0.18, 7.2]} />
        <meshStandardMaterial color="#0d0e13" metalness={0.8} roughness={0.35} />
      </mesh>

      {/* ================= LEFT BAY: DIAGNOSTIC EQUIPMENT SHELVING & COMMS ================= */}
      <group position={[-4.45, 2.0, -0.8]}>
        {/* Left Structural Wall */}
        <mesh receiveShadow>
          <boxGeometry args={[0.25, 4.2, 6.8]} />
          <meshStandardMaterial color="#0b0c10" metalness={0.75} roughness={0.42} />
        </mesh>

        {/* Industrial Shelving Frame */}
        <mesh position={[0.38, -0.15, -0.3]} castShadow receiveShadow>
          <boxGeometry args={[0.55, 2.4, 3.6]} />
          <meshStandardMaterial color="#121319" metalness={0.8} roughness={0.35} />
        </mesh>

        {/* Horizontal Metallic Shelves */}
        {[-0.85, -0.15, 0.55, 1.15].map((yPos, idx) => (
          <group key={yPos} position={[0.45, yPos, -0.3]}>
            <mesh castShadow>
              <boxGeometry args={[0.68, 0.045, 3.45]} />
              <meshStandardMaterial color="#1b1d25" metalness={0.85} roughness={0.28} />
            </mesh>
            <LedStrip
              position={[0.34, -0.015, 0]}
              size={[0.018, 0.016, 3.4]}
              intensity={ledPower * (idx % 2 === 0 ? 0.85 : 0.5)}
            />
          </group>
        ))}

        {/* Lab Hardware Modules & Diagnostic Boxes on Shelves */}
        {[-1.4, -0.6, 0.15, 0.9].map((zOff, i) => (
          <group key={zOff} position={[0.44, 0.05 + (i % 2) * 0.7, zOff]}>
            <mesh castShadow>
              <boxGeometry args={[0.42, 0.36, 0.52]} />
              <meshStandardMaterial color="#171820" metalness={0.85} roughness={0.25} />
            </mesh>
            <LedStrip
              position={[0.22, 0.08, 0]}
              size={[0.015, 0.03, 0.32]}
              color={i % 2 === 0 ? '#e11d2e' : '#ff4d2e'}
              intensity={ledPower * 0.9}
            />
          </group>
        ))}

        {/* Circular Diagnostic Fan / Telemetry Ring on Left Bay */}
        <group position={[0.48, -0.45, -0.75]} rotation={[0, Math.PI / 2, 0]}>
          <mesh>
            <torusGeometry args={[0.22, 0.035, 16, 32]} />
            <meshStandardMaterial color="#181920" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <torusGeometry args={[0.16, 0.014, 12, 32]} />
            <meshStandardMaterial
              color="#ff2e1f"
              emissive="#ff2e1f"
              emissiveIntensity={ledPower}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Left Bay Communications Terminal Screen */}
        <group
          position={[0.52, -0.45, 0.65]}
          rotation={[0, Math.PI / 2.4, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectStation('contact-terminal');
            onOpenDrawer('contact');
          }}
          onPointerOver={() => {
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          <mesh castShadow>
            <boxGeometry args={[0.92, 0.62, 0.05]} />
            <meshStandardMaterial color="#14151b" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[0.84, 0.54]} />
            <meshStandardMaterial
              color="#140709"
              emissive="#e11d2e"
              emissiveIntensity={poweredOn ? 0.45 : 0.1}
            />
          </mesh>
          <Text position={[0, 0.09, 0.036]} fontSize={0.058} color="#ffffff" anchorX="center">
            COMMS // CONNECT
          </Text>
          <Text position={[0, -0.04, 0.036]} fontSize={0.036} color="#ff6b57" anchorX="center">
            SUMMER 2027 RESEARCH
          </Text>
        </group>
      </group>

      {/* ================= RIGHT BAY: COMPUTE CLUSTER, GPU BLADES & TIMELINE ================= */}
      <group
        position={[4.45, 2.0, -0.8]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectStation('server-bay');
          onOpenDrawer('timeline');
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Right Structural Wall */}
        <mesh receiveShadow>
          <boxGeometry args={[0.25, 4.2, 6.8]} />
          <meshStandardMaterial color="#0b0c10" metalness={0.75} roughness={0.42} />
        </mesh>

        {/* Mounted GPU Compute Cluster Frame */}
        <mesh position={[-0.36, 0.1, -0.25]} castShadow>
          <boxGeometry args={[0.52, 2.55, 3.6]} />
          <meshStandardMaterial color="#101116" metalness={0.84} roughness={0.3} />
        </mesh>

        {/* Wall-Mounted Server Blades & Instrumentation Rails */}
        {[-1.3, -0.45, 0.4, 1.2].map((zOff, i) => (
          <group key={zOff} position={[-0.56, 0.15, zOff]}>
            <RoundedBox args={[0.28, 1.65, 0.56]} radius={0.03} smoothness={3} castShadow>
              <meshStandardMaterial color="#181922" metalness={0.88} roughness={0.22} />
            </RoundedBox>
            {/* Glowing Crimson Blade Bar */}
            <LedStrip
              position={[-0.15, 0.25 - i * 0.1, 0]}
              size={[0.02, 0.95, 0.04]}
              color={rackBladeColors[i % rackBladeColors.length]}
              intensity={ledPower}
            />
            {/* Small Rack Status LEDs */}
            {[-0.4, -0.15, 0.1, 0.35].map((yLed) => (
              <LedStrip
                key={yLed}
                position={[-0.15, yLed, 0.16]}
                size={[0.015, 0.025, 0.05]}
                color={yLed > 0 ? '#ff3b1f' : '#38bdf8'}
                intensity={poweredOn ? 2.2 : 0.4}
              />
            ))}
          </group>
        ))}

        {/* Right Bay Academic Timeline Plaque */}
        <group position={[-0.65, 1.28, 0.1]} rotation={[0, -Math.PI / 2, 0]}>
          <Text fontSize={0.11} letterSpacing={0.22} color="#ffffff" anchorX="center">
            COMPUTE CLUSTER // 2024—2027
          </Text>
        </group>

        {/* Floor Compute Unit on Right */}
        <mesh position={[-0.6, -1.45, 0.7]} castShadow receiveShadow>
          <boxGeometry args={[0.72, 1.05, 0.85]} />
          <meshStandardMaterial color="#121319" metalness={0.82} roughness={0.32} />
        </mesh>
        <LedStrip position={[-0.96, -1.15, 0.7]} size={[0.02, 0.03, 0.78]} intensity={ledPower} />
      </group>

      {/* ================= CLICKABLE 3D STATION HOTSPOTS ================= */}
      <StationHotspot
        position={[0, 3.05, -3.25]}
        code="03"
        label="Neural Core · Toolkit"
        active={activeStation === 'neural-core'}
        onClick={() => {
          onSelectStation('neural-core');
          onOpenDrawer('toolkit');
        }}
      />
      <StationHotspot
        position={[3.45, 2.15, -0.8]}
        code="04"
        label="Cluster · 2024–2027"
        active={activeStation === 'server-bay'}
        onClick={() => {
          onSelectStation('server-bay');
          onOpenDrawer('timeline');
        }}
      />
      <StationHotspot
        position={[-3.75, 2.25, -1.35]}
        code="05"
        label="Comms · Contact"
        active={activeStation === 'contact-terminal'}
        onClick={() => {
          onSelectStation('contact-terminal');
          onOpenDrawer('contact');
        }}
      />
    </group>
  );
}
