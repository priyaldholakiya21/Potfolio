import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, OrbitControls, Sparkles } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import gsap from 'gsap';
import { LAB_STATIONS, LabStationId, WorkstationTab } from '../data/labStations';
import { LabRoom } from './LabRoom';
import { WorkstationDesk } from './WorkstationDesk';
import { AvatarStage } from './AvatarStage';

interface LabCanvasProps {
  activeStation: LabStationId;
  onSelectStation: (id: LabStationId) => void;
  poweredOn: boolean;
  onTogglePower: () => void;
  activeTab: WorkstationTab;
  onSelectTab: (tab: WorkstationTab) => void;
  onOpenDrawer: (section: 'about' | 'projects' | 'timeline' | 'statement' | 'toolkit' | 'contact') => void;
  introReady: boolean;
}

function CameraRig({
  activeStation,
  introReady,
}: {
  activeStation: LabStationId;
  introReady: boolean;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const isTransitioning = useRef(false);
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!introReady) return;

    const station =
      LAB_STATIONS.find((s) => s.id === activeStation) ?? LAB_STATIONS[0];

    // On initial reveal, fly in smoothly from the outer lab threshold
    if (!initializedRef.current) {
      initializedRef.current = true;
      camera.position.set(0, 3.1, 8.8);
    }

    isTransitioning.current = true;

    const isCompactViewport = window.innerWidth < 768;
    const zOffset =
      isCompactViewport && activeStation === 'workstation'
        ? 1.1
        : isCompactViewport && activeStation === 'overview'
        ? 1.6
        : 0;

    const camTween = gsap.to(camera.position, {
      x: station.cameraPos[0],
      y: station.cameraPos[1],
      z: station.cameraPos[2] + zOffset,
      duration: 1.35,
      ease: 'power3.inOut',
      onComplete: () => {
        isTransitioning.current = false;
      },
    });

    let targetTween: gsap.core.Tween | null = null;
    if (controlsRef.current) {
      targetTween = gsap.to(controlsRef.current.target, {
        x: station.targetPos[0],
        y: station.targetPos[1],
        z: station.targetPos[2],
        duration: 1.35,
        ease: 'power3.inOut',
        onUpdate: () => {
          controlsRef.current?.update();
        },
      });
    }

    return () => {
      camTween.kill();
      targetTween?.kill();
    };
  }, [activeStation, introReady, camera]);

  // Subtle ambient camera breathing only when in overview and not dragging
  useFrame((state) => {
    if (activeStation === 'overview' && !isTransitioning.current && controlsRef.current) {
      const t = state.clock.elapsedTime;
      camera.position.y += Math.sin(t * 0.7) * 0.0004;
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.06}
      enablePan={false}
      minDistance={1.15}
      maxDistance={7.6}
      minPolarAngle={Math.PI * 0.22}
      maxPolarAngle={Math.PI * 0.54}
      minAzimuthAngle={-Math.PI * 0.36}
      maxAzimuthAngle={Math.PI * 0.36}
      target={[0, 1.15, -1.2]}
    />
  );
}

export function LabCanvas({
  activeStation,
  onSelectStation,
  poweredOn,
  onTogglePower,
  activeTab,
  onSelectTab,
  onOpenDrawer,
  introReady,
}: LabCanvasProps) {
  return (
    <div className="relative h-full w-full bg-[#040406]">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 3.1, 8.8], fov: 44, near: 0.1, far: 45 }}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
          powerPreference: 'high-performance',
        }}
      >
        <color attach="background" args={['#040406']} />
        <fog attach="fog" args={['#040406', 6.5, 17]} />

        {/* Studio + Crimson/Orange Research Facility Lighting Rig */}
        <ambientLight intensity={0.38} color="#1f1f27" />

        {/* Cool-white overhead laboratory task light */}
        <spotLight
          position={[0, 4.4, 0.8]}
          angle={0.75}
          penumbra={0.85}
          intensity={34}
          color="#e8eef8"
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-bias={-0.0004}
        />

        {/* Crimson & Burnt-Orange Facility LED Accent Lights */}
        <pointLight
          position={[0, 2.35, -3.1]}
          intensity={poweredOn ? 9.5 : 3.2}
          distance={9}
          color="#ff2b1f"
        />
        <pointLight
          position={[-3.6, 2.2, -0.8]}
          intensity={5.5}
          distance={7}
          color="#e11d2e"
        />
        <pointLight
          position={[3.6, 2.2, -0.8]}
          intensity={5.5}
          distance={7}
          color="#ff3b1f"
        />
        <pointLight
          position={[0, 0.55, -0.45]}
          intensity={poweredOn ? 4.2 : 1.2}
          distance={5}
          color="#ff261b"
        />

        <Suspense fallback={null}>
          <Environment preset="night" environmentIntensity={0.42} />

          <CameraRig activeStation={activeStation} introReady={introReady} />

          {/* Architectural Capsule Room, Ceiling LEDs, Neural Core Bulkhead, Left/Right Server Racks */}
          <LabRoom
            poweredOn={poweredOn}
            activeStation={activeStation}
            onSelectStation={onSelectStation}
            onOpenDrawer={onOpenDrawer}
          />

          {/* Central 5-Monitor Command Desk, Ergonomic Chair, Hardware & Power Button */}
          <WorkstationDesk
            poweredOn={poweredOn}
            onTogglePower={onTogglePower}
            activeStation={activeStation}
            onSelectStation={onSelectStation}
            activeTab={activeTab}
            onSelectTab={onSelectTab}
            onOpenDrawer={onOpenDrawer}
          />

          {/* Priyal's 3D Portrait Hologram Podium integrated on the left bay */}
          <AvatarStage
            poweredOn={poweredOn}
            isActive={activeStation === 'avatar'}
            onSelect={() => {
              onSelectStation('avatar');
              onOpenDrawer('about');
            }}
          />

          {/* Subtle suspended crimson & warm amber atmospheric dust motes */}
          <Sparkles
            count={65}
            scale={[9, 3.6, 7]}
            position={[0, 1.8, -1.2]}
            size={1.6}
            speed={0.22}
            opacity={0.45}
            color="#ff3b1f"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
