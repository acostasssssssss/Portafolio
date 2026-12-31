import { Line } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { THEME } from '../../../infrastructure/config/theme';
import { usePortfolio } from '../../hooks/usePortfolio';
import { useSceneState } from '../../hooks/useSceneState';
import { TimelineNode3D } from './TimelineNode3D';

export const TIMELINE_ORIGIN: [number, number, number] = [12, 0, -12];
export const GRID_FLOOR_Y = -2.6;

export const TIMELINE_NODE_POSITIONS: [number, number, number][] = [
  [-4.1, 0.15, 0.1],
  [-2.05, -0.95, -0.1],
  [0.15, 0.45, -0.2],
  [2.25, -0.25, -0.25],
  [4.25, 1.1, -0.15],
];

const CURVE_LEAD_IN_POINT: [number, number, number] = [-5.35, -1.35, 0.2];

export function getTimelineNodeLocalPosition(
  index: number
): [number, number, number] {
  if (index >= 0 && index < TIMELINE_NODE_POSITIONS.length) {
    return TIMELINE_NODE_POSITIONS[index];
  }
  const fallbackIndex = Math.max(0, index);
  return [-4.1 + fallbackIndex * 2.1, -0.2 + fallbackIndex * 0.25, -0.15];
}

export function getTimelineNodeWorldPosition(
  index: number
): [number, number, number] {
  const [x, y, z] = getTimelineNodeLocalPosition(index);
  return [TIMELINE_ORIGIN[0] + x, TIMELINE_ORIGIN[1] + y, TIMELINE_ORIGIN[2] + z];
}

const PULSE_COUNT = 10;

interface DataPulsesProps {
  curve: THREE.CatmullRomCurve3;
}

function DataPulses({ curve }: DataPulsesProps) {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);
  const pointBuffer = useRef(new THREE.Vector3());

  const pulseConfigs = useMemo(
    () =>
      Array.from({ length: PULSE_COUNT }, (_, idx) => ({
        offset: idx / PULSE_COUNT,
        speed: 0.065 + (idx % 3) * 0.012,
      })),
    []
  );

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;
    for (let i = 0; i < pulseConfigs.length; i += 1) {
      const mesh = meshRefs.current[i];
      if (!mesh) continue;

      const { offset, speed } = pulseConfigs[i];
      const t = (elapsed * speed + offset) % 1;
      curve.getPointAt(t, pointBuffer.current);
      mesh.position.copy(pointBuffer.current);
      mesh.rotation.y = elapsed * 2.2 + i;
      mesh.rotation.x = elapsed * 1.4 + i;
    }
  });

  return (
    <group>
      {pulseConfigs.map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            meshRefs.current[idx] = el;
          }}
        >
          <octahedronGeometry args={[0.045, 0]} />
          <meshBasicMaterial color={THEME.accentSoft} />
        </mesh>
      ))}
    </group>
  );
}

export function TimelineSpiral() {
  const { milestones } = usePortfolio();
  const { activeTimelineIndex, setActiveTimelineIndex, selectMilestone } =
    useSceneState();

  const { nodePositions, curve, centerPoints, leftRailPoints, rightRailPoints } =
    useMemo(() => {
      const positions = milestones.map((_, index) =>
        getTimelineNodeLocalPosition(index)
      );

      if (positions.length < 2) {
        return {
          nodePositions: positions,
          curve: null,
          centerPoints: [] as THREE.Vector3[],
          leftRailPoints: [] as THREE.Vector3[],
          rightRailPoints: [] as THREE.Vector3[],
        };
      }

      const vectors = [
        new THREE.Vector3(...CURVE_LEAD_IN_POINT),
        ...positions.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
      ];
      const mainCurve = new THREE.CatmullRomCurve3(vectors, false, 'catmullrom', 0.4);
      const sampled = mainCurve.getPoints(140);

      const leftRail = sampled.map(
        (pt) => new THREE.Vector3(pt.x, pt.y - 0.08, pt.z - 0.12)
      );
      const rightRail = sampled.map(
        (pt) => new THREE.Vector3(pt.x, pt.y - 0.08, pt.z + 0.12)
      );

      return {
        nodePositions: positions,
        curve: mainCurve,
        centerPoints: sampled,
        leftRailPoints: leftRail,
        rightRailPoints: rightRail,
      };
    }, [milestones]);

  return (
    <group position={TIMELINE_ORIGIN}>
      {centerPoints.length >= 2 && (
        <>
          <Line
            points={centerPoints}
            color={THEME.accent}
            lineWidth={2.2}
            transparent
            opacity={0.85}
          />
          <Line
            points={leftRailPoints}
            color={THEME.accentDim}
            lineWidth={1}
            transparent
            opacity={0.4}
          />
          <Line
            points={rightRailPoints}
            color={THEME.accentDim}
            lineWidth={1}
            transparent
            opacity={0.4}
          />
        </>
      )}

      {curve && <DataPulses curve={curve} />}

      {milestones.map((milestone, index) => {
        const localPos = nodePositions[index];
        const floorOffsetY = GRID_FLOOR_Y - (TIMELINE_ORIGIN[1] + localPos[1]);

        return (
          <TimelineNode3D
            key={milestone.id}
            milestone={milestone}
            index={index}
            isActive={index === activeTimelineIndex}
            position={localPos}
            floorOffsetY={floorOffsetY}
            onFocus={setActiveTimelineIndex}
            onSelect={selectMilestone}
          />
        );
      })}
    </group>
  );
}
