
// RIAN Design System

export const colors = {
  primary: '#14283F',
  accent: '#20A879',
  accentDark: '#16865D',
  accentLight: '#8FE1BC',

  background: '#F4F7FB',
  surface: '#FFFFFF',

  text: '#14283F',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  textInverse: '#FFFFFF',

  success: '#16865D',
  successLight: '#DCFCE7',

  danger: '#DC2626',
  dangerLight: '#FEE2E2',

  border: '#DCE4EB',
  disabled: '#A7B8B2',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const typography = {
  caption: 11,
  small: 12,
  body: 15,
  medium: 18,
  subtitle: 20,
  title: 29,
  heading: 34,
  display: 55,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  button: 13,
  lg: 18,
  xl: 22,
  full: 999,
} as const;

export const theme = {
  colors,
  spacing,
  typography,
  radius,
} as const;
