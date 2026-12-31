import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { usePortfolio } from '../../hooks/usePortfolio';
import { useSceneState } from '../../hooks/useSceneState';
import { ProjectCard3D } from './ProjectCard3D';

const RADIUS = 5.6;
const ANGLE_STEP = 0.58;

export function FloatingGallery() {
  const pivotRef = useRef<THREE.Group>(null);
  const { projects } = usePortfolio();
  const { activeGalleryIndex, setActiveGalleryIndex, selectProject } = useSceneState();

  useFrame((_, delta) => {
    const pivot = pivotRef.current;
    if (!pivot) return;

    const clampedDelta = Math.min(delta, 0.05);
    const targetRotationY = -activeGalleryIndex * ANGLE_STEP;

    pivot.rotation.y = THREE.MathUtils.damp(
      pivot.rotation.y,
      targetRotationY,
      5,
      clampedDelta
    );
  });

  return (
    <group ref={pivotRef} position={[0, 0, -14.8]}>
      {projects.map((project, index) => {
        const angle = index * ANGLE_STEP;
        const x = Math.sin(angle) * RADIUS;
        const z = Math.cos(angle) * RADIUS;

        return (
          <ProjectCard3D
            key={project.id}
            project={project}
            index={index}
            isActive={index === activeGalleryIndex}
            position={[x, 0, z]}
            rotation={[0, angle, 0]}
            onFocus={setActiveGalleryIndex}
            onSelect={selectProject}
          />
        );
      })}
    </group>
  );
}
