
export const colors = {
  background: '#0D0E12', // Dark almost black
  surface: '#1A1C24', // Card background
  primary: '#CCFF00', // Neon Lime (Anti-gravity vibe)
  secondary: '#6E44FF', // Electric Purple
  text: '#FFFFFF',
  textSecondary: '#A1A1AA',
  border: '#27272A',
  error: '#FF4444',
  success: '#00CC66',
};

export const spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
};

export const typography = {
  h1: { fontSize: 32, fontWeight: 'bold' as const, color: colors.text },
  h2: { fontSize: 24, fontWeight: 'bold' as const, color: colors.text },
  body: { fontSize: 16, color: colors.textSecondary },
  button: { fontSize: 16, fontWeight: '600' as const, color: '#000000' },
};

export const theme = {
  colors,
  spacing,
  typography,
};
