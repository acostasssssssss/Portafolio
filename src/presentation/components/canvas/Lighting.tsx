import { THEME } from '../../../infrastructure/config/theme';

export function Lighting() {
  return (
    <>
      <ambientLight intensity={0.45} color="#E2E8F0" />
      <directionalLight position={[5, 6, 8]} intensity={1.1} color="#F8FAFC" />
      <pointLight
        position={[-6, -3, -4]}
        intensity={0.8}
        distance={20}
        color={THEME.accent}
      />
    </>
  );
}
