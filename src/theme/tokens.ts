export const tokens = {
  colors: {
    primary:      '#0A0A0A',
    background:   '#FFFFFF',
    surface:      '#F9FAFB',
    accent:       '#6366F1',
    accentMuted:  '#EEF2FF',
    text: {
      primary:    '#0A0A0A',
      secondary:  '#4B5563',
      muted:      '#9CA3AF',
    },
    border:       '#E5E7EB',
    success:      '#10B981',
    error:        '#EF4444',
    whatsapp:     '#25D366',
  },
  fonts: {
    heading: "'Syne', sans-serif",
    body:    "'DM Sans', sans-serif",
    mono:    "'JetBrains Mono', monospace",
  },
  radius: {
    sm:   '6px',
    md:   '12px',
    lg:   '20px',
    full: '9999px',
  },
} as const

export type Tokens = typeof tokens
