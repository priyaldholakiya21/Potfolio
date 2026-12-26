import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { LabStationId, WorkstationTab } from '../data/labStations';
import { MonitorOS } from './MonitorOS';

interface WorkstationDeskProps {
  poweredOn: boolean;
  onTogglePower: () => void;
  activeStation: LabStationId;
  onSelectStation: (id: LabStationId) => void;
  activeTab: WorkstationTab;
  onSelectTab: (tab: WorkstationTab) => void;
  onOpenDrawer: (section: 'about' | 'projects' | 'timeline' | 'statement' | 'toolkit' | 'contact') => void;
}

function SideMonitor({
  position,
  rotation,
  width,
  height,
  title,
  subtitle,
  poweredOn,
  mode,
  onClick,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  width: number;
  height: number;
  title: string;
  subtitle: string;
  poweredOn: boolean;
  mode: 'core' | 'code';
  onClick: () => void;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ringRef.current) {
      ringRef.current.rotation.z = t * (poweredOn ? 0.45 : 0.08);
    }
    if (innerRef.current) {
      innerRef.current.rotation.z = -t * (poweredOn ? 0.7 : 0.12);
    }
  });

  return (
    <group
      position={position}
      rotation={rotation}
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
      {/* Monitor Chassis */}
      <RoundedBox args={[width, height, 0.045]} radius={0.015} smoothness={2} castShadow>
        <meshStandardMaterial color="#121319" metalness={0.85} roughness={0.28} />
      </RoundedBox>

      {/* Screen Surface */}
      <mesh position={[0, 0, 0.024]}>
        <planeGeometry args={[width - 0.045, height - 0.045]} />
        <meshStandardMaterial
          color={poweredOn ? '#0c0608' : '#050507'}
          emissive={poweredOn ? '#38090e' : '#000000'}
          emissiveIntensity={poweredOn ? 0.9 : 0}
          roughness={0.18}
          metalness={0.25}
        />
      </mesh>

      {/* Screen Graphic Content */}
      {poweredOn && mode === 'core' && (
        <group position={[0, 0.02, 0.028]}>
          <mesh ref={ringRef}>
            <torusGeometry args={[0.17, 0.009, 12, 32]} />
            <meshStandardMaterial
              color="#ff3b1f"
              emissive="#ff3b1f"
              emissiveIntensity={2.2}
              toneMapped={false}
            />
          </mesh>
          <mesh ref={innerRef}>
            <torusGeometry args={[0.11, 0.007, 8, 6]} />
            <meshStandardMaterial
              color="#e11d2e"
              emissive="#e11d2e"
              emissiveIntensity={2.4}
              toneMapped={false}
            />
          </mesh>
          <mesh>
            <circleGeometry args={[0.045, 20]} />
            <meshStandardMaterial
              color="#ff2e1f"
              emissive="#ff2e1f"
              emissiveIntensity={2.8}
              toneMapped={false}
            />
          </mesh>
          <Text position={[0, -0.23, 0]} fontSize={0.036} color="#ffffff" anchorX="center">
            {title}
          </Text>
          <Text position={[0, -0.28, 0]} fontSize={0.024} color="#ff6b57" anchorX="center">
            {subtitle}
          </Text>
        </group>
      )}

      {poweredOn && mode === 'code' && (
        <group position={[0, 0, 0.028]}>
          {/* Simulated telemetry bars / terminal lines */}
          {[-0.18, -0.1, -0.02, 0.06, 0.14].map((yPos, idx) => (
            <mesh key={yPos} position={[-width * 0.1 + (idx % 2) * 0.05, yPos, 0]}>
              <planeGeometry args={[width * (0.52 - idx * 0.05), 0.022]} />
              <meshStandardMaterial
                color={idx % 2 === 0 ? '#ff3b1f' : '#d4d4d8'}
                emissive={idx % 2 === 0 ? '#ff2e1f' : '#52525b'}
                emissiveIntensity={idx % 2 === 0 ? 1.8 : 0.7}
                toneMapped={false}
              />
            </mesh>
          ))}
          <Text position={[0, 0.24, 0]} fontSize={0.042} color="#ffffff" anchorX="center">
            {title}
          </Text>
          <Text position={[0, -0.26, 0]} fontSize={0.026} color="#ff6b57" anchorX="center">
            {subtitle}
          </Text>
        </group>
      )}

      {/* Rear Articulated Stand Arm */}
      <mesh position={[0, -height * 0.42, -0.07]} castShadow>
        <boxGeometry args={[0.05, height * 0.52, 0.05]} />
        <meshStandardMaterial color="#181920" metalness={0.85} roughness={0.3} />
      </mesh>
    </group>
  );
}

function FuturisticErgonomicChair({ poweredOn }: { poweredOn: boolean }) {
  const chairRef = useRef<THREE.Group>(null);
  const ledIntensity = poweredOn ? 2.4 : 0.9;

  useFrame((state) => {
    if (!chairRef.current) return;
    chairRef.current.rotation.y = -0.34 + Math.sin(state.clock.elapsedTime * 0.45) * 0.03;
  });

  return (
    <group ref={chairRef} position={[0.48, 0, 0.92]} rotation={[0, -0.34, 0]}>
      {/* 5-Star Base & Casters */}
      <mesh position={[0, 0.07, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.055, 0.1, 16]} />
        <meshStandardMaterial color="#171820" metalness={0.9} roughness={0.25} />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => {
        const angle = (i / 5) * Math.PI * 2;
        return (
          <group key={i} rotation={[0, angle, 0]}>
            <mesh position={[0, 0.045, 0.17]} rotation={[0.12, 0, 0]} castShadow>
              <boxGeometry args={[0.045, 0.03, 0.34]} />
              <meshStandardMaterial color="#171820" metalness={0.88} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.024, 0.32]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.024, 0.024, 0.03, 12]} />
              <meshStandardMaterial color="#0b0c10" metalness={0.6} roughness={0.4} />
            </mesh>
          </group>
        );
      })}

      {/* Pneumatic Lift Column */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.032, 0.038, 0.32, 16]} />
        <meshStandardMaterial color="#1e1f28" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Seat Cushion */}
      <RoundedBox args={[0.54, 0.1, 0.52]} radius={0.03} smoothness={3} position={[0, 0.44, 0]} castShadow>
        <meshStandardMaterial color="#121319" metalness={0.35} roughness={0.55} />
      </RoundedBox>
      {/* Seat Crimson LED Trim */}
      <mesh position={[0, 0.44, 0.262]}>
        <boxGeometry args={[0.42, 0.014, 0.01]} />
        <meshStandardMaterial
          color="#ff331f"
          emissive="#ff331f"
          emissiveIntensity={ledIntensity}
          toneMapped={false}
        />
      </mesh>

      {/* Armrests */}
      {[-0.29, 0.29].map((xArm) => (
        <group key={xArm} position={[xArm, 0.54, 0.02]}>
          <mesh position={[0, -0.04, 0]} castShadow>
            <boxGeometry args={[0.04, 0.14, 0.04]} />
            <meshStandardMaterial color="#191a22" metalness={0.85} roughness={0.28} />
          </mesh>
          <RoundedBox args={[0.08, 0.035, 0.28]} radius={0.01} smoothness={2} position={[0, 0.04, 0.03]}>
            <meshStandardMaterial color="#14151c" metalness={0.45} roughness={0.45} />
          </RoundedBox>
        </group>
      ))}

      {/* Sculpted High-Back Ergonomic Spine & Backrest (facing away-ish like reference) */}
      <group position={[0, 0.94, -0.22]} rotation={[-0.1, 0, 0]}>
        <RoundedBox args={[0.46, 0.88, 0.1]} radius={0.04} smoothness={3} castShadow>
          <meshStandardMaterial color="#111218" metalness={0.45} roughness={0.48} />
        </RoundedBox>

        {/* Tapered Headrest */}
        <RoundedBox args={[0.28, 0.24, 0.09]} radius={0.035} smoothness={3} position={[0, 0.48, 0]} castShadow>
          <meshStandardMaterial color="#13141b" metalness={0.45} roughness={0.48} />
        </RoundedBox>

        {/* Signature Rear Glowing Crimson Piping (Matches Reference Chair Back!) */}
        <mesh position={[-0.17, 0.02, -0.052]} rotation={[0, 0, -0.08]}>
          <boxGeometry args={[0.016, 0.78, 0.01]} />
          <meshStandardMaterial
            color="#ff331f"
            emissive="#ff331f"
            emissiveIntensity={ledIntensity}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0.17, 0.02, -0.052]} rotation={[0, 0, 0.08]}>
          <boxGeometry args={[0.016, 0.78, 0.01]} />
          <meshStandardMaterial
            color="#ff331f"
            emissive="#ff331f"
            emissiveIntensity={ledIntensity}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, 0.54, -0.048]}>
          <boxGeometry args={[0.16, 0.014, 0.01]} />
          <meshStandardMaterial
            color="#ff331f"
            emissive="#ff331f"
            emissiveIntensity={ledIntensity}
            toneMapped={false}
          />
        </mesh>

        {/* Original PRIYAL Monogram Glow on Chair Back */}
        <Text
          position={[0, 0.22, -0.056]}
          rotation={[0, Math.PI, 0]}
          fontSize={0.046}
          letterSpacing={0.22}
          color="#ff4d3b"
          anchorX="center"
        >
          PRIYAL.LAB
        </Text>
      </group>
    </group>
  );
}

export function WorkstationDesk({
  poweredOn,
  onTogglePower,
  activeStation,
  onSelectStation,
  activeTab,
  onSelectTab,
  onOpenDrawer,
}: WorkstationDeskProps) {
  const [powerHovered, setPowerHovered] = useState(false);
  const ledIntensity = poweredOn ? 3.0 : 1.0;

  return (
    <group position={[0, 0, -1.0]}>
      {/* ================= COMMAND DESK & UNDER-DESK TOWERS ================= */}
      {/* Main Wide Matte Charcoal Desktop */}
      <RoundedBox args={[4.6, 0.08, 1.32]} radius={0.02} smoothness={2} position={[0, 0.78, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#111218" metalness={0.78} roughness={0.32} />
      </RoundedBox>

      {/* Signature Beveled Front Crimson-Orange LED Edge Strip */}
      <mesh position={[0, 0.76, 0.662]}>
        <boxGeometry args={[4.48, 0.02, 0.015]} />
        <meshStandardMaterial
          color="#ff331f"
          emissive="#ff331f"
          emissiveIntensity={ledIntensity}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[-2.302, 0.76, 0]}>
        <boxGeometry args={[0.015, 0.02, 1.24]} />
        <meshStandardMaterial
          color="#ff331f"
          emissive="#ff331f"
          emissiveIntensity={ledIntensity * 0.8}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[2.302, 0.76, 0]}>
        <boxGeometry args={[0.015, 0.02, 1.24]} />
        <meshStandardMaterial
          color="#ff331f"
          emissive="#ff331f"
          emissiveIntensity={ledIntensity * 0.8}
          toneMapped={false}
        />
      </mesh>

      {/* Left & Right Under-Desk Compute Chassis Pedestals */}
      {[-1.78, 1.78].map((xPed) => (
        <group key={xPed} position={[xPed, 0.37, -0.05]}>
          <RoundedBox args={[0.76, 0.72, 0.96]} radius={0.025} smoothness={2} castShadow receiveShadow>
            <meshStandardMaterial color="#0e0f14" metalness={0.84} roughness={0.3} />
          </RoundedBox>
          {/* Glowing Front Diagonal Intake Trim */}
          <mesh position={[0, 0.14, 0.485]}>
            <boxGeometry args={[0.56, 0.022, 0.015]} />
            <meshStandardMaterial
              color="#ff2e1f"
              emissive="#ff2e1f"
              emissiveIntensity={ledIntensity}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0, -0.14, 0.485]}>
            <boxGeometry args={[0.56, 0.018, 0.015]} />
            <meshStandardMaterial
              color="#e11d2e"
              emissive="#e11d2e"
              emissiveIntensity={ledIntensity * 0.8}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      {/* ================= 5-MONITOR PANORAMIC RESEARCH ARRAY (Matches Reference) ================= */}
      {/* 1. Center Primary Monitor — Hosts Live Interactive PRIYAL.OS */}
      <group position={[0, 1.32, -0.44]}>
        <RoundedBox args={[1.52, 0.86, 0.05]} radius={0.02} smoothness={3} castShadow>
          <meshStandardMaterial color="#121319" metalness={0.86} roughness={0.24} />
        </RoundedBox>
        {/* Subtle Crimson Monitor Backlight Halo */}
        <mesh position={[0, 0, -0.032]}>
          <planeGeometry args={[1.44, 0.78]} />
          <meshStandardMaterial
            color="#e11d2e"
            emissive="#e11d2e"
            emissiveIntensity={poweredOn ? 1.5 : 0.25}
            toneMapped={false}
          />
        </mesh>
        {/* Rear Stand Spine */}
        <mesh position={[0, -0.36, -0.07]} castShadow>
          <boxGeometry args={[0.1, 0.44, 0.06]} />
          <meshStandardMaterial color="#191a22" metalness={0.85} roughness={0.3} />
        </mesh>

        {/* Interactive HTML PRIYAL.OS Screen */}
        <Html
          transform
          occlude="blending"
          position={[0, 0, 0.028]}
          scale={0.08}
          zIndexRange={[20, 0]}
        >
          <MonitorOS
            poweredOn={poweredOn}
            onTogglePower={onTogglePower}
            activeTab={activeTab}
            onSelectTab={onSelectTab}
            onFocusWorkstation={() => onSelectStation('workstation')}
            onOpenDrawer={onOpenDrawer}
          />
        </Html>
      </group>

      {/* 2. Inner Left Flank Monitor — TrustScan BERT Diagnostics */}
      <SideMonitor
        position={[-1.08, 1.3, -0.33]}
        rotation={[0, 0.26, 0]}
        width={0.62}
        height={0.76}
        title="TRUSTSCAN // NLP"
        subtitle="ICRAET 2026 BEST POSTER"
        poweredOn={poweredOn}
        mode="core"
        onClick={() => {
          onSelectStation('workstation');
          onSelectTab('trustscan');
        }}
      />

      {/* 3. Outer Left Flank Monitor — CareerSphere Architecture */}
      <SideMonitor
        position={[-1.78, 1.3, -0.06]}
        rotation={[0, 0.5, 0]}
        width={0.86}
        height={0.76}
        title="CAREERSPHERE // DRF"
        subtitle="REACT · POSTGRESQL · AI"
        poweredOn={poweredOn}
        mode="code"
        onClick={() => {
          onSelectStation('workstation');
          onSelectTab('careersphere');
        }}
      />

      {/* 4. Inner Right Flank Monitor — EdTube Django Platform */}
      <SideMonitor
        position={[1.08, 1.3, -0.33]}
        rotation={[0, -0.26, 0]}
        width={0.62}
        height={0.76}
        title="EDTUBE // DJANGO"
        subtitle="GITHUB.COM/PRIYALDHOLAKIYA21"
        poweredOn={poweredOn}
        mode="core"
        onClick={() => {
          onSelectStation('workstation');
          onSelectTab('edtube');
        }}
      />

      {/* 5. Outer Right Flank Monitor — Academic Telemetry */}
      <SideMonitor
        position={[1.78, 1.3, -0.06]}
        rotation={[0, -0.5, 0]}
        width={0.86}
        height={0.76}
        title="L J UNIVERSITY"
        subtitle="B.E. M&C · CGPA 9.76 · 2028"
        poweredOn={poweredOn}
        mode="code"
        onClick={() => {
          onSelectStation('workstation');
          onOpenDrawer('timeline');
        }}
      />

      {/* ================= DESK PERIPHERALS, SPEAKERS & INTERACTIVE POWER BUTTON ================= */}
      {/* Studio Monitor Speakers with Glowing Crimson Rings */}
      {[-1.42, 1.42].map((xSpk) => (
        <group key={xSpk} position={[xSpk, 0.91, 0.12]} rotation={[0, xSpk < 0 ? 0.35 : -0.35, 0]}>
          <RoundedBox args={[0.18, 0.18, 0.2]} radius={0.03} smoothness={2} castShadow>
            <meshStandardMaterial color="#14151c" metalness={0.82} roughness={0.3} />
          </RoundedBox>
          <mesh position={[0, 0, 0.102]}>
            <torusGeometry args={[0.056, 0.008, 12, 28]} />
            <meshStandardMaterial
              color="#ff3b1f"
              emissive="#ff3b1f"
              emissiveIntensity={ledIntensity}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      {/* Illuminated Mechanical Keyboards (Center + Left/Right Consoles matching reference) */}
      {[
        { pos: [0, 0.835, 0.26] as [number, number, number], rot: 0, w: 0.56 },
        { pos: [-1.15, 0.835, 0.24] as [number, number, number], rot: 0.28, w: 0.44 },
        { pos: [1.15, 0.835, 0.24] as [number, number, number], rot: -0.28, w: 0.44 },
      ].map((kb, idx) => (
        <group key={idx} position={kb.pos} rotation={[0, kb.rot, 0]}>
          <RoundedBox args={[kb.w, 0.025, 0.18]} radius={0.006} smoothness={2} castShadow>
            <meshStandardMaterial color="#171820" metalness={0.7} roughness={0.35} />
          </RoundedBox>
          <mesh position={[0, 0.014, 0]}>
            <planeGeometry args={[kb.w - 0.04, 0.13]} />
            <meshStandardMaterial
              color="#22090d"
              emissive="#e11d2e"
              emissiveIntensity={poweredOn ? 1.15 : 0.2}
            />
          </mesh>
        </group>
      ))}

      {/* INTERACTIVE POWER BUTTON CONSOLE (Center-Right Foreground) */}
      <group
        position={[0.38, 0.84, 0.34]}
        onClick={(e) => {
          e.stopPropagation();
          onTogglePower();
        }}
        onPointerOver={() => {
          setPowerHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setPowerHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* Console Base Housing */}
        <RoundedBox args={[0.2, 0.045, 0.16]} radius={0.01} smoothness={2} castShadow>
          <meshStandardMaterial color="#181922" metalness={0.88} roughness={0.22} />
        </RoundedBox>

        {/* Tactile Power Button Cap */}
        <mesh position={[0, poweredOn ? 0.024 : 0.032, 0]} castShadow>
          <cylinderGeometry args={[0.042, 0.046, 0.02, 24]} />
          <meshStandardMaterial
            color={poweredOn ? '#ff2e1f' : '#27272f'}
            emissive={poweredOn ? '#ff2e1f' : '#e11d2e'}
            emissiveIntensity={powerHovered ? 3.8 : poweredOn ? 2.6 : 0.7}
            toneMapped={false}
          />
        </mesh>

        {/* Glowing Power Halo Ring */}
        <mesh position={[0, 0.024, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.052, 0.005, 10, 28]} />
          <meshStandardMaterial
            color="#ff4d3b"
            emissive="#ff4d3b"
            emissiveIntensity={poweredOn ? 3.2 : 1.0}
            toneMapped={false}
          />
        </mesh>

        <Html position={[0, 0.13, 0]} center zIndexRange={[15, 0]}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePower();
            }}
            className={`cursor-pointer whitespace-nowrap rounded-full border px-2 py-0.5 font-mono-tech text-[9px] font-bold uppercase tracking-wider backdrop-blur-md transition-all ${
              poweredOn
                ? 'border-[#ff3b1f] bg-[#e11d2e]/85 text-white shadow-[0_0_16px_rgba(225,29,46,0.75)]'
                : 'border-white/25 bg-black/85 text-zinc-200 hover:border-[#e11d2e]'
            }`}
          >
            {poweredOn ? 'PWR ON · PRIYAL.OS' : 'CLICK TO POWER ON'}
          </button>
        </Html>
      </group>

      {/* ICRAET 2026 Best Poster Acrylic Plaque on Desk */}
      <group
        position={[-0.64, 0.9, 0.28]}
        rotation={[0, 0.25, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectStation('workstation');
          onSelectTab('trustscan');
        }}
      >
        <mesh position={[0, -0.06, 0]} castShadow>
          <boxGeometry args={[0.16, 0.03, 0.08]} />
          <meshStandardMaterial color="#181922" metalness={0.85} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.03, 0]}>
          <boxGeometry args={[0.14, 0.16, 0.015]} />
          <meshStandardMaterial
            color="#26090c"
            emissive="#e11d2e"
            emissiveIntensity={poweredOn ? 0.65 : 0.2}
            transparent
            opacity={0.92}
          />
        </mesh>
        <Text position={[0, 0.05, 0.01]} fontSize={0.017} color="#ffffff" anchorX="center">
          ICRAET 2026
        </Text>
        <Text position={[0, 0.015, 0.01]} fontSize={0.013} color="#ff6b57" anchorX="center">
          BEST POSTER
        </Text>
      </group>

      {/* Futuristic Ergonomic Research Chair */}
      <FuturisticErgonomicChair poweredOn={poweredOn} />

      {/* Workstation Hotspot when viewing overview */}
      {activeStation !== 'workstation' && (
        <Html position={[0, 1.98, -0.45]} center zIndexRange={[10, 0]}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelectStation('workstation');
            }}
            className="flex items-center gap-2 rounded-full border border-[#ff3b1f]/80 bg-[#0a0a0d]/85 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-white backdrop-blur-md shadow-[0_0_24px_rgba(225,29,46,0.45)] hover:bg-[#e11d2e] transition-all cursor-pointer whitespace-nowrap"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff3b1f] animate-pulse" />
            <span>01 · Focus Workstation (PRIYAL.OS)</span>
          </button>
        </Html>
      )}
    </group>
  );
}
