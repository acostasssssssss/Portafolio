import { useFrame, useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  sceneStore,
  useSceneState,
  type SceneSection,
} from '../../hooks/useSceneState';
import {
  TIMELINE_ORIGIN,
  getTimelineNodeWorldPosition,
} from './TimelineSpiral';

interface CameraPreset {
  readonly position: readonly [number, number, number];
  readonly target: readonly [number, number, number];
}

export const CAMERA_PRESETS: Record<SceneSection, CameraPreset> = {
  hero: {
    position: [0, 0.2, -3.2],
    target: [0, 0, -9.2],
  },
  gallery: {
    position: [0, 0.25, -4.6],
    target: [0, 0, -9.2],
  },
  timeline: {
    position: [12, 1.0, -7.2],
    target: [12, 0, -14],
  },
  about: {
    position: [-2.5, 0.6, -2.5],
    target: [0, 0, -9.2],
  },
  contact: {
    position: [2.5, -0.4, -2.5],
    target: [0, 0, -9.2],
  },
};

export function CameraRig() {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  const { activeSection, activeTimelineIndex } = useSceneState();

  const basePosition = useRef(
    new THREE.Vector3(...CAMERA_PRESETS.gallery.position)
  );
  const lookAtTarget = useRef(
    new THREE.Vector3(...CAMERA_PRESETS.gallery.target)
  );

  useEffect(() => {
    let targetPos: readonly [number, number, number];
    let targetLookAt: readonly [number, number, number];
    let duration = 1.35;
    let ease = 'power3.inOut';
    const aspect = size.width / Math.max(size.height, 1);

    if (activeSection === 'timeline') {
      const [nx, ny] = getTimelineNodeWorldPosition(activeTimelineIndex);
      const dx = nx - TIMELINE_ORIGIN[0];
      const dy = ny - TIMELINE_ORIGIN[1];
      const responsiveZ =
        aspect < 0.85
          ? 12.6
          : aspect < 1.35
            ? 10.2
            : aspect < 1.6
              ? 9.1
              : 8.35;

      targetPos = [
        TIMELINE_ORIGIN[0] + dx * 0.22,
        TIMELINE_ORIGIN[1] + 0.45 + dy * 0.14,
        TIMELINE_ORIGIN[2] + responsiveZ,
      ];
      targetLookAt = [
        TIMELINE_ORIGIN[0] + dx * 0.18,
        TIMELINE_ORIGIN[1] + 0.18 + dy * 0.12,
        TIMELINE_ORIGIN[2] - 0.5,
      ];
      duration = 0.9;
      ease = 'power2.out';
    } else if (activeSection === 'gallery' || activeSection === 'hero') {
      const preset = CAMERA_PRESETS[activeSection];
      const mobileZ = activeSection === 'gallery' ? -2.0 : -0.8;
      targetPos =
        aspect < 0.85
          ? [preset.position[0], preset.position[1], mobileZ]
          : preset.position;
      targetLookAt = preset.target;
    } else {
      const preset = CAMERA_PRESETS[activeSection];
      targetPos = preset.position;
      targetLookAt = preset.target;
    }

    const posTween = gsap.to(basePosition.current, {
      x: targetPos[0],
      y: targetPos[1],
      z: targetPos[2],
      duration,
      ease,
      overwrite: 'auto',
    });

    const targetTween = gsap.to(lookAtTarget.current, {
      x: targetLookAt[0],
      y: targetLookAt[1],
      z: targetLookAt[2],
      duration,
      ease,
      overwrite: 'auto',
    });

    return () => {
      posTween.kill();
      targetTween.kill();
    };
  }, [activeSection, activeTimelineIndex, size.width, size.height]);

  useFrame((state, delta) => {
    const { selectedProject, selectedMilestone } = sceneStore.getSnapshot();
    const isModalOpen = Boolean(selectedProject || selectedMilestone);

    const parallaxX = isModalOpen ? 0 : state.pointer.x * 0.35;
    const parallaxY = isModalOpen ? 0 : state.pointer.y * 0.2;

    const clampedDelta = Math.min(delta, 0.05);
    const smoothing = 4;

    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      basePosition.current.x + parallaxX,
      smoothing,
      clampedDelta
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      basePosition.current.y + parallaxY,
      smoothing,
      clampedDelta
    );
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      basePosition.current.z,
      smoothing,
      clampedDelta
    );

    camera.lookAt(
      lookAtTarget.current.x,
      lookAtTarget.current.y,
      lookAtTarget.current.z
    );
  });

  return null;
}
