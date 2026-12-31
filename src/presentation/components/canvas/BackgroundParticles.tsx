import { Grid } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { THEME } from '../../../infrastructure/config/theme';

const PRIMARY_PARTICLE_COUNT = 1400;
const DEPTH_PARTICLE_COUNT = 180;

function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function BackgroundParticles() {
  const primaryGroupRef = useRef<THREE.Group>(null);
  const depthGroupRef = useRef<THREE.Group>(null);

  const primaryGeometry = useMemo(() => {
    const random = createSeededRandom(42);
    const positions = new Float32Array(PRIMARY_PARTICLE_COUNT * 3);
    const colors = new Float32Array(PRIMARY_PARTICLE_COUNT * 3);

    const primaryColor = new THREE.Color(THEME.textPrimary);
    const secondaryColor = new THREE.Color(THEME.textSecondary);
    const accentColor = new THREE.Color(THEME.accent);
    const accentSoftColor = new THREE.Color(THEME.accentSoft);
    const color = new THREE.Color();

    for (let i = 0; i < PRIMARY_PARTICLE_COUNT; i += 1) {
      const i3 = i * 3;
      positions[i3] = THREE.MathUtils.lerp(-22, 34, random());
      positions[i3 + 1] = THREE.MathUtils.lerp(-14, 14, random());
      positions[i3 + 2] = THREE.MathUtils.lerp(-34, 4, random());

      const colorRoll = random();
      if (colorRoll < 0.14) {
        color.copy(accentColor);
      } else if (colorRoll < 0.25) {
        color.copy(accentSoftColor);
      } else if (colorRoll < 0.62) {
        color.copy(primaryColor);
      } else {
        color.copy(secondaryColor);
      }

      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    const bufferGeometry = new THREE.BufferGeometry();
    bufferGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    bufferGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return bufferGeometry;
  }, []);

  const depthGeometry = useMemo(() => {
    const random = createSeededRandom(1337);
    const positions = new Float32Array(DEPTH_PARTICLE_COUNT * 3);

    for (let i = 0; i < DEPTH_PARTICLE_COUNT; i += 1) {
      const i3 = i * 3;
      positions[i3] = THREE.MathUtils.lerp(-18, 30, random());
      positions[i3 + 1] = THREE.MathUtils.lerp(-10, 10, random());
      positions[i3 + 2] = THREE.MathUtils.lerp(-26, 2, random());
    }

    const bufferGeometry = new THREE.BufferGeometry();
    bufferGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return bufferGeometry;
  }, []);

  useEffect(() => {
    return () => {
      primaryGeometry.dispose();
      depthGeometry.dispose();
    };
  }, [primaryGeometry, depthGeometry]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const lerpFactor = 1 - Math.exp(-clampedDelta * 2.5);

    const primaryGroup = primaryGroupRef.current;
    if (primaryGroup) {
      primaryGroup.rotation.y += clampedDelta * 0.012;
      primaryGroup.rotation.x += clampedDelta * 0.003;

      const targetX = state.pointer.x * 0.65;
      const targetY = state.pointer.y * 0.45;
      primaryGroup.position.x = THREE.MathUtils.lerp(primaryGroup.position.x, targetX, lerpFactor);
      primaryGroup.position.y = THREE.MathUtils.lerp(primaryGroup.position.y, targetY, lerpFactor);
    }

    const depthGroup = depthGroupRef.current;
    if (depthGroup) {
      depthGroup.rotation.y -= clampedDelta * 0.018;
      depthGroup.rotation.z += clampedDelta * 0.004;

      const targetX = state.pointer.x * 1.15;
      const targetY = state.pointer.y * 0.75;
      depthGroup.position.x = THREE.MathUtils.lerp(depthGroup.position.x, targetX, lerpFactor);
      depthGroup.position.y = THREE.MathUtils.lerp(depthGroup.position.y, targetY, lerpFactor);
    }
  });

  return (
    <>
      <group ref={primaryGroupRef}>
        <points geometry={primaryGeometry}>
          <pointsMaterial
            size={0.075}
            vertexColors
            transparent
            opacity={0.85}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>

      <group ref={depthGroupRef}>
        <points geometry={depthGeometry}>
          <pointsMaterial
            size={0.12}
            color={THEME.accentSoft}
            transparent
            opacity={0.35}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      </group>

      <Grid
        position={[6, -2.6, -12]}
        infiniteGrid
        cellSize={0.9}
        cellThickness={0.5}
        cellColor="#13221E"
        sectionSize={4.5}
        sectionThickness={0.9}
        sectionColor="#10B981"
        fadeDistance={28}
        fadeStrength={2.2}
        followCamera={false}
      />
    </>
  );
}
