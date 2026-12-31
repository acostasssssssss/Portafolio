export const THEME = {
  bg: '#0B0F0E',
  surface: '#111716',
  surfaceElevated: '#161E1C',
  accent: '#10B981',
  accentSoft: '#34D399',
  accentDim: '#064E3B',
  textPrimary: '#E2E8F0',
  textSecondary: '#94A3B8',
  borderSubtle: 'rgba(226, 232, 240, 0.08)',
  borderAccent: 'rgba(16, 185, 129, 0.45)',
  three: {
    bg: 0x0b0f0e,
    surface: 0x111716,
    surfaceElevated: 0x161e1c,
    accent: 0x10b981,
    accentSoft: 0x34d399,
    accentDim: 0x064e3b,
    textPrimary: 0xe2e8f0,
    textSecondary: 0x94a3b8,
  },
} as const;

export type Theme = typeof THEME;
