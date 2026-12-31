import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useRef, type ReactNode } from 'react';
import * as THREE from 'three';
import { THEME } from '../../../infrastructure/config/theme';
import { useSceneState } from '../../hooks/useSceneState';
import { BackgroundParticles } from './BackgroundParticles';
import { CameraRig } from './CameraRig';
import { FloatingGallery } from './FloatingGallery';
import { Lighting } from './Lighting';
import { TimelineSpiral } from './TimelineSpiral';

interface SceneCanvasProps {
  children?: ReactNode;
}

function AmbientCore3D() {
  const coreRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);

  const coreMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const innerRingMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const outerRingMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const fadeProgress = useRef(0);

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.05);

    fadeProgress.current = THREE.MathUtils.damp(
      fadeProgress.current,
      1,
      2.2,
      clampedDelta
    );

    if (coreMatRef.current) {
      coreMatRef.current.opacity = 0.09 * fadeProgress.current;
    }
    if (innerRingMatRef.current) {
      innerRingMatRef.current.opacity = 0.15 * fadeProgress.current;
    }
    if (outerRingMatRef.current) {
      outerRingMatRef.current.opacity = 0.12 * fadeProgress.current;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += clampedDelta * 0.1;
      coreRef.current.rotation.x += clampedDelta * 0.05;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.z += clampedDelta * 0.07;
      innerRingRef.current.rotation.y -= clampedDelta * 0.04;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.x -= clampedDelta * 0.06;
      outerRingRef.current.rotation.z -= clampedDelta * 0.035;
    }
  });

  return (
    <group position={[0, 0.2, -14.5]}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[2.6, 1]} />
        <meshBasicMaterial
          ref={coreMatRef}
          color={THEME.accent}
          wireframe
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={innerRingRef} rotation={[Math.PI * 0.32, 0.25, 0]}>
        <torusGeometry args={[3.9, 0.008, 12, 80]} />
        <meshBasicMaterial
          ref={innerRingMatRef}
          color={THEME.accentDim}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>

      <mesh ref={outerRingRef} rotation={[-Math.PI * 0.28, -0.4, 0.2]}>
        <torusGeometry args={[4.8, 0.006, 12, 80]} />
        <meshBasicMaterial
          ref={outerRingMatRef}
          color={THEME.accentSoft}
          transparent
          opacity={0}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export function SceneCanvas({ children }: SceneCanvasProps) {
  const { activeSection } = useSceneState();

  return (
    <div className="fixed inset-0 w-full h-full">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.25, -4.6], fov: 45, near: 0.1, far: 100 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={[THEME.bg]} />
        <fog attach="fog" args={[THEME.bg, 16, 40]} />
        <Suspense fallback={null}>
          <CameraRig />
          <Lighting />
          <BackgroundParticles />
          {activeSection === 'timeline' && <TimelineSpiral />}
          {(activeSection === 'gallery' || activeSection === 'hero') && (
            <FloatingGallery />
          )}
          {(activeSection === 'about' || activeSection === 'contact') && (
            <AmbientCore3D />
          )}
          {children}
        </Suspense>
      </Canvas>
    </div>
  );
}
