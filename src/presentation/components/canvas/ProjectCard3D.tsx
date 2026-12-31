import { Edges, RoundedBox, Text } from '@react-three/drei';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Project } from '../../../domain/entities/Project';
import { soundService } from '../../../infrastructure/audio/soundService';
import { THEME } from '../../../infrastructure/config/theme';
import { useLanguage } from '../../../infrastructure/i18n/languageStore';
import { useSceneState } from '../../hooks/useSceneState';

interface ProjectCard3DProps {
  project: Project;
  index: number;
  isActive: boolean;
  position: [number, number, number];
  rotation: [number, number, number];
  onFocus: (index: number) => void;
  onSelect: (project: Project) => void;
}

export function ProjectCard3D({
  project,
  index,
  isActive,
  position,
  rotation,
  onFocus,
  onSelect,
}: ProjectCard3DProps) {
  const animatedRef = useRef<THREE.Group>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { setHoveredId } = useSceneState();
  const { t } = useLanguage();

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  useFrame((state, delta) => {
    const group = animatedRef.current;
    if (!group) return;

    const clampedDelta = Math.min(delta, 0.05);
    const targetY = Math.sin(state.clock.elapsedTime * 1.1 + index * 1.4) * 0.06;
    const targetScale = isHovered ? 1.06 : isActive ? 1.02 : 0.92;
    const targetZ = isActive || isHovered ? 0.3 : 0;

    group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 6, clampedDelta);
    group.position.z = THREE.MathUtils.damp(group.position.z, targetZ, 7, clampedDelta);

    const nextScale = THREE.MathUtils.damp(group.scale.x, targetScale, 8, clampedDelta);
    group.scale.setScalar(nextScale);
  });

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    setIsHovered(true);
    setHoveredId(project.id);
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
      onSelect(project);
    } else {
      soundService.playNavigate();
      onFocus(index);
    }
  };

  const stackLabel = project.techStack.slice(0, 3).join(' · ');

  return (
    <group position={position} rotation={rotation}>
      <group
        ref={animatedRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        <RoundedBox args={[3.1, 2.05, 0.08]} radius={0.07} smoothness={4}>
          <meshStandardMaterial
            color={THEME.surface}
            roughness={0.55}
            metalness={0.2}
          />
          <Edges
            scale={1.002}
            threshold={15}
            color={isActive || isHovered ? THEME.accent : '#25312E'}
          />
        </RoundedBox>

        <Text
          position={[-1.32, 0.78, 0.055]}
          fontSize={0.11}
          color={THEME.accent}
          anchorX="left"
          anchorY="top"
        >
          {`${project.index} // ${project.category.toUpperCase()}`}
        </Text>

        <Text
          position={[1.32, 0.78, 0.055]}
          fontSize={0.1}
          color={THEME.textSecondary}
          anchorX="right"
          anchorY="top"
        >
          {project.year}
        </Text>

        <Text
          position={[-1.32, 0.42, 0.055]}
          fontSize={0.26}
          color={THEME.textPrimary}
          anchorX="left"
          anchorY="top"
        >
          {project.title}
        </Text>

        <Text
          position={[-1.32, 0.02, 0.055]}
          fontSize={0.115}
          maxWidth={2.65}
          lineHeight={1.35}
          color={THEME.textSecondary}
          anchorX="left"
          anchorY="top"
        >
          {project.shortDescription}
        </Text>

        <Text
          position={[-1.32, -0.76, 0.055]}
          fontSize={0.095}
          color={THEME.textSecondary}
          anchorX="left"
          anchorY="bottom"
        >
          {stackLabel}
        </Text>

        <Text
          position={[1.32, -0.76, 0.055]}
          fontSize={0.095}
          color={isActive ? THEME.accentSoft : THEME.textSecondary}
          anchorX="right"
          anchorY="bottom"
        >
          {isActive ? t.cards3d.explore : t.cards3d.focus}
        </Text>
      </group>
    </group>
  );
}
