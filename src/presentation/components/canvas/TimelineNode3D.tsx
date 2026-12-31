import { Billboard, Edges, Line, RoundedBox, Text } from '@react-three/drei';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Milestone } from '../../../domain/entities/Milestone';
import { soundService } from '../../../infrastructure/audio/soundService';
import { THEME } from '../../../infrastructure/config/theme';
import { useLanguage } from '../../../infrastructure/i18n/languageStore';
import { useSceneState } from '../../hooks/useSceneState';

interface TimelineNode3DProps {
  milestone: Milestone;
  index: number;
  isActive: boolean;
  position: [number, number, number];
  floorOffsetY: number;
  onFocus: (index: number) => void;
  onSelect: (milestone: Milestone) => void;
}

export function TimelineNode3D({
  milestone,
  index,
  isActive,
  position,
  floorOffsetY,
  onFocus,
  onSelect,
}: TimelineNode3DProps) {
  const assemblyRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const cageRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const outerRingRef = useRef<THREE.Mesh>(null);
  const hudPopRef = useRef<THREE.Group>(null);

  const [isHovered, setIsHovered] = useState(false);
  const { setHoveredId } = useSceneState();
  const { t } = useLanguage();

  const isHighlighted = isActive || isHovered;
  const orderLabel = String(milestone.order).padStart(2, '0');
  const stackLabel = milestone.technologies.slice(0, 3).join(' · ');
  const targetCardY = position[1] > 0.25 ? -1.05 : 1.02;
  const targetCardX = index === 0 ? 0.55 : index === 4 ? -0.55 : 0;

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;

    const assembly = assemblyRef.current;
    if (assembly) {
      const targetScale = isHighlighted ? 1.2 : 0.9;
      const nextScale = THREE.MathUtils.damp(
        assembly.scale.x,
        targetScale,
        7,
        clampedDelta
      );
      assembly.scale.setScalar(nextScale);
    }

    const core = coreRef.current;
    if (core) {
      core.rotation.y += clampedDelta * (isHighlighted ? 1.2 : 0.45);
      core.rotation.x += clampedDelta * 0.35;
    }

    const cage = cageRef.current;
    if (cage) {
      cage.rotation.y -= clampedDelta * (isHighlighted ? 0.55 : 0.22);
      cage.rotation.z += clampedDelta * 0.16;
    }

    const innerRing = innerRingRef.current;
    if (innerRing) {
      innerRing.rotation.x = Math.PI * 0.35 + elapsed * 0.4 + index * 0.5;
      innerRing.rotation.y = elapsed * 0.25 + index * 0.4;
    }

    const outerRing = outerRingRef.current;
    if (outerRing) {
      outerRing.rotation.x = -Math.PI * 0.3 + elapsed * 0.22 - index * 0.3;
      outerRing.rotation.z = elapsed * 0.3 + index * 0.6;
    }

    const hudPop = hudPopRef.current;
    if (hudPop && isActive) {
      hudPop.position.z = THREE.MathUtils.damp(
        hudPop.position.z,
        0.95,
        7,
        clampedDelta
      );
      const nextHudScale = THREE.MathUtils.damp(
        hudPop.scale.x,
        1.03,
        7,
        clampedDelta
      );
      hudPop.scale.setScalar(nextHudScale);
    }
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    setIsHovered(true);
    setHoveredId(milestone.id);
    soundService.playHover();
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    setIsHovered(false);
    setHoveredId(null);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (isActive) {
      soundService.playSelect();
      onSelect(milestone);
    } else {
      soundService.playNavigate();
      onFocus(index);
    }
  };

  return (
    <group position={position}>
      {/* Vertical anchor to spatial Grid */}
      <Line
        points={[
          [0, -0.24, 0],
          [0, floorOffsetY, 0],
        ]}
        color={isActive ? THEME.accent : '#1A2D28'}
        lineWidth={1}
        transparent
        opacity={isActive ? 0.65 : 0.2}
      />

      <mesh
        position={[0, floorOffsetY + 0.02, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[0.14, 0.19, 32]} />
        <meshBasicMaterial
          color={isActive ? THEME.accent : '#1A2D28'}
          transparent
          opacity={isActive ? 0.8 : 0.25}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Wireframe technological node */}
      <group
        ref={assemblyRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <mesh ref={coreRef}>
          <octahedronGeometry args={[0.09, 0]} />
          <meshStandardMaterial
            color={isHighlighted ? THEME.accentSoft : THEME.accentDim}
            emissive={THEME.accent}
            emissiveIntensity={isHighlighted ? 1.45 : 0.2}
            roughness={0.3}
            metalness={0.5}
          />
        </mesh>

        <mesh ref={cageRef}>
          <icosahedronGeometry args={[0.21, 1]} />
          <meshBasicMaterial
            color={isHighlighted ? THEME.accent : '#1E332D'}
            wireframe
            transparent
            opacity={isHighlighted ? 0.92 : 0.3}
          />
        </mesh>

        <mesh ref={innerRingRef}>
          <torusGeometry args={[0.31, 0.006, 12, 64]} />
          <meshBasicMaterial
            color={isHighlighted ? THEME.accentSoft : '#1B2E29'}
            transparent
            opacity={isHighlighted ? 0.85 : 0.22}
          />
        </mesh>

        <mesh ref={outerRingRef}>
          <torusGeometry args={[0.38, 0.0045, 12, 64]} />
          <meshBasicMaterial
            color={isHighlighted ? THEME.accent : '#162622'}
            transparent
            opacity={isHighlighted ? 0.65 : 0.16}
          />
        </mesh>
      </group>

      {/* Active HUD card projecting forward along Z vs dimmed inactive label */}
      {isActive ? (
        <>
          <Line
            points={[
              [0, 0, 0],
              [targetCardX * 0.45, targetCardY * 0.42, 0.85],
            ]}
            color={THEME.accent}
            lineWidth={1}
            transparent
            opacity={0.55}
          />

          <group
            ref={hudPopRef}
            position={[targetCardX, targetCardY, 0.2]}
            scale={0.9}
          >
            <Billboard follow>
              <group
                onPointerOver={handlePointerOver}
                onPointerOut={handlePointerOut}
                onClick={handleClick}
              >
                <RoundedBox
                  args={[2.75, 1.28, 0.05]}
                  radius={0.055}
                  smoothness={4}
                >
                  <meshStandardMaterial
                    color={THEME.surface}
                    roughness={0.45}
                    metalness={0.2}
                  />
                  <Edges scale={1.003} threshold={15} color={THEME.accent} />
                </RoundedBox>

                <Text
                  position={[-1.2, 0.48, 0.04]}
                  fontSize={0.09}
                  color={THEME.accent}
                  anchorX="left"
                  anchorY="top"
                >
                  {`${orderLabel} // ${milestone.year}`}
                </Text>

                <Text
                  position={[-1.2, 0.28, 0.04]}
                  fontSize={0.162}
                  maxWidth={2.4}
                  lineHeight={1.18}
                  color={THEME.textPrimary}
                  anchorX="left"
                  anchorY="top"
                >
                  {milestone.title}
                </Text>

                <Text
                  position={[-1.2, -0.09, 0.04]}
                  fontSize={0.092}
                  maxWidth={2.4}
                  lineHeight={1.25}
                  color={THEME.textSecondary}
                  anchorX="left"
                  anchorY="top"
                >
                  {milestone.organization}
                </Text>

                <Text
                  position={[-1.2, -0.45, 0.04]}
                  fontSize={0.082}
                  maxWidth={1.3}
                  color={THEME.textSecondary}
                  anchorX="left"
                  anchorY="middle"
                >
                  {stackLabel}
                </Text>

                <group position={[0.66, -0.43, 0.035]}>
                  <RoundedBox
                    args={[1.08, 0.23, 0.02]}
                    radius={0.04}
                    smoothness={4}
                  >
                    <meshBasicMaterial
                      color={THEME.accentDim}
                      transparent
                      opacity={0.8}
                    />
                    <Edges scale={1.005} threshold={15} color={THEME.accent} />
                  </RoundedBox>
                  <Text
                    position={[0, 0, 0.02]}
                    fontSize={0.084}
                    color={THEME.accentSoft}
                    anchorX="center"
                    anchorY="middle"
                  >
                    {t.cards3d.viewDetail}
                  </Text>
                </group>
              </group>
            </Billboard>
          </group>
        </>
      ) : (
        <Billboard follow position={[0, -0.58, 0]}>
          <group
            onPointerOver={handlePointerOver}
            onPointerOut={handlePointerOut}
            onClick={handleClick}
          >
            <Text
              position={[0, 0.12, 0]}
              fontSize={0.088}
              color={isHovered ? THEME.accent : THEME.textSecondary}
              fillOpacity={isHovered ? 0.95 : 0.55}
              anchorX="center"
              anchorY="middle"
            >
              {`${orderLabel} // ${milestone.year}`}
            </Text>
            <Text
              position={[0, -0.07, 0]}
              fontSize={0.11}
              maxWidth={1.85}
              textAlign="center"
              lineHeight={1.2}
              color={isHovered ? THEME.textPrimary : THEME.textSecondary}
              fillOpacity={isHovered ? 0.95 : 0.52}
              anchorX="center"
              anchorY="middle"
            >
              {milestone.title}
            </Text>
          </group>
        </Billboard>
      )}
    </group>
  );
}
