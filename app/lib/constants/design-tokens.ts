// Design tokens and constants for MaxiVale presentation

export const COLORS = {
  // MaxiVale Brand Colors
  primary: {
    blue: '#0066CC',
    dark: '#004499', 
    light: '#3388DD',
  },
  accent: {
    purple: '#8B5CF6',
    green: '#10B981',
    orange: '#F59E0B',
    red: '#EF4444',
  },
  neutral: {
    50: '#F8FAFC',
    100: '#F1F5F9',
    900: '#0F172A',
  },
  status: {
    critico: '#EF4444',
    alto: '#F59E0B',
    medio: '#FBBF24',
    bajo: '#10B981',
  },
} as const

export const GRADIENTS = {
  primary: 'linear-gradient(135deg, #0066CC, #8B5CF6)',
  success: 'linear-gradient(135deg, #10B981, #3388DD)',
  warning: 'linear-gradient(135deg, #F59E0B, #EF4444)',
  hero: 'linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 50%, #F1F5F9 100%)',
} as const

export const TYPOGRAPHY = {
  headingXL: {
    fontSize: '4rem',
    lineHeight: '1.1',
    letterSpacing: '-0.02em',
    fontWeight: '700',
  },
  headingL: {
    fontSize: '3rem',
    lineHeight: '1.2', 
    letterSpacing: '-0.01em',
    fontWeight: '700',
  },
  headingM: {
    fontSize: '2rem',
    lineHeight: '1.3',
    fontWeight: '600',
  },
  bodyL: {
    fontSize: '1.25rem',
    lineHeight: '1.5',
    fontWeight: '500',
  },
  bodyM: {
    fontSize: '1rem',
    lineHeight: '1.5',
    fontWeight: '400',
  },
  caption: {
    fontSize: '0.875rem',
    lineHeight: '1.4',
    fontWeight: '400',
  },
} as const

export const SPACING = {
  slideContainer: {
    padding: '2rem',
    maxWidth: '1400px',
    margin: '0 auto',
  },
  section: {
    marginBottom: '3rem',
  },
  component: {
    gap: '1.5rem',
  },
} as const

export const ANIMATIONS = {
  duration: {
    fast: '0.15s',
    normal: '0.3s',
    slow: '0.5s',
  },
  ease: {
    default: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
  stagger: {
    children: 0.1,
    fast: 0.05,
    slow: 0.2,
  },
} as const

export const BREAKPOINTS = {
  mobile: '320px',
  tablet: '768px',
  desktop: '1024px',
  large: '1440px',
} as const

export const SLIDE_DIMENSIONS = {
  aspectRatio: '16:9',
  width: {
    mobile: '100vw',
    desktop: '1400px',
  },
  height: {
    mobile: '100vh',
    desktop: '787.5px',
  },
} as const

export const CHART_COLORS = [
  '#0066CC', // Primary blue
  '#8B5CF6', // Accent purple  
  '#10B981', // Accent green
  '#F59E0B', // Accent orange
  '#EF4444', // Accent red
  '#3388DD', // Primary light
  '#06B6D4', // Cyan
  '#8B5A2B', // Brown
  '#7C3AED', // Violet
  '#059669', // Emerald
] as const

export const STATUS_INDICATORS = {
  critico: {
    color: '#EF4444',
    bgColor: '#FEF2F2',
    borderColor: '#FECACA',
    label: 'Crítico',
  },
  alto: {
    color: '#F59E0B',
    bgColor: '#FFFBEB',
    borderColor: '#FDE68A',
    label: 'Alto',
  },
  medio: {
    color: '#FBBF24',
    bgColor: '#FEFCE8',
    borderColor: '#FEF08A',
    label: 'Medio',
  },
  bajo: {
    color: '#10B981',
    bgColor: '#ECFDF5',
    borderColor: '#A7F3D0',
    label: 'Bajo',
  },
} as const

export const READINESS_LEVELS = {
  'muy-alta': {
    value: 5,
    color: '#10B981',
    label: 'Muy Alta',
    description: 'Excelente preparación',
  },
  'alta': {
    value: 4,
    color: '#3B82F6',
    label: 'Alta',
    description: 'Buena preparación',
  },
  'media': {
    value: 3,
    color: '#FBBF24',
    label: 'Media',
    description: 'Preparación regular',
  },
  'baja': {
    value: 2,
    color: '#F59E0B',
    label: 'Baja',
    description: 'Preparación limitada',
  },
  'muy-baja': {
    value: 1,
    color: '#EF4444',
    label: 'Muy Baja',
    description: 'Preparación insuficiente',
  },
} as const

export const SLIDE_TRANSITIONS = {
  enter: {
    opacity: 0,
    x: 50,
    scale: 0.95,
  },
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: {
    opacity: 0,
    x: -50,
    scale: 0.95,
  },
} as const

export const DASHBOARD_GRID = {
  cols: {
    mobile: 1,
    tablet: 2,
    desktop: 3,
    large: 4,
  },
  gap: '1.5rem',
} as const

export const ICON_SIZES = {
  xs: '1rem',
  sm: '1.25rem',
  md: '1.5rem',
  lg: '2rem',
  xl: '2.5rem',
  '2xl': '3rem',
} as const

export const BORDER_RADIUS = {
  sm: '0.375rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1rem',
  '2xl': '1.5rem',
  full: '9999px',
} as const

export const SHADOWS = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)',
  glass: '0 8px 32px 0 rgb(31 38 135 / 0.37)',
} as const

export const Z_INDEX = {
  dropdown: 1000,
  sticky: 1020,
  fixed: 1030,
  modal: 1040,
  popover: 1050,
  tooltip: 1060,
  notification: 1070,
} as const
