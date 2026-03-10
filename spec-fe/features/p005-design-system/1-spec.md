# [p005] Design System + Theme Tokens
## Propósito

Establecer el sistema de diseño del proyecto: tokens de diseño, presets de tema, configuración de shadcn/ui y Tailwind. **Debe implementarse ANTES que cualquier componente UI.** Permite cambiar completamente el look del sitio (para un cliente nuevo) modificando un único archivo.

## Archivos a Crear

```
src/
├── theme/
│   ├── tokens.ts              # Design tokens (fuente de verdad)
│   └── presets/
│       ├── light.ts           # Preset claro por defecto
│       ├── dark.ts            # Preset oscuro
│       └── warm.ts            # Preset cálido (para restaurantes / food)
├── app/
│   └── globals.css            # CSS variables inyectadas desde el preset activo
├── hooks/
│   └── useThemePreset.ts      # Hook para cambio de tema en runtime
tailwind.config.ts              # Referencia las CSS variables del tema
components.json                 # Configuración shadcn/ui
```

## Tokens (`theme/tokens.ts`)

```typescript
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
    heading: 'Inter',
    body:    'Inter',
    mono:    'JetBrains Mono',
  },
  radius: {
    sm:   '6px',
    md:   '12px',
    lg:   '20px',
    full: '9999px',
  },
  spacing: {
    section: '96px',   // espacio entre secciones (desktop)
    sectionMobile: '64px',
  },
}

export type Tokens = typeof tokens
```

## Presets

### `theme/presets/light.ts` (defecto)
```typescript
export const lightPreset = {
  '--color-primary':       '#0A0A0A',
  '--color-background':    '#FFFFFF',
  '--color-surface':       '#F9FAFB',
  '--color-accent':        '#6366F1',
  '--color-accent-muted':  '#EEF2FF',
  '--color-text-primary':  '#0A0A0A',
  '--color-text-secondary':'#4B5563',
  '--color-text-muted':    '#9CA3AF',
  '--color-border':        '#E5E7EB',
  '--color-success':       '#10B981',
  '--color-error':         '#EF4444',
  '--font-heading':        'Inter, sans-serif',
  '--font-body':           'Inter, sans-serif',
  '--font-mono':           'JetBrains Mono, monospace',
}
```

### `theme/presets/dark.ts`
```typescript
export const darkPreset = {
  '--color-primary':       '#F9FAFB',
  '--color-background':    '#0A0A0A',
  '--color-surface':       '#111827',
  '--color-accent':        '#818CF8',
  '--color-accent-muted':  '#1E1B4B',
  '--color-text-primary':  '#F9FAFB',
  '--color-text-secondary':'#9CA3AF',
  '--color-text-muted':    '#6B7280',
  '--color-border':        '#1F2937',
  // ... success, error, fonts igual
}
```

### `theme/presets/warm.ts` (para restaurantes y food clients)
```typescript
export const warmPreset = {
  '--color-primary':       '#1C1309',
  '--color-background':    '#FFFBF5',
  '--color-surface':       '#FEF9EE',
  '--color-accent':        '#D97706',   // amber
  '--color-accent-muted':  '#FEF3C7',
  '--color-text-primary':  '#1C1309',
  '--color-text-secondary':'#78350F',
  '--color-text-muted':    '#92400E',
  '--color-border':        '#FDE68A',
  // ...
}
```

## Tailwind Config

```typescript
// tailwind.config.ts
export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary:    'var(--color-primary)',
        background: 'var(--color-background)',
        surface:    'var(--color-surface)',
        accent:     'var(--color-accent)',
        'accent-muted': 'var(--color-accent-muted)',
        'text-primary':   'var(--color-text-primary)',
        'text-secondary': 'var(--color-text-secondary)',
        'text-muted':     'var(--color-text-muted)',
        border:     'var(--color-border)',
        success:    'var(--color-success)',
        error:      'var(--color-error)',
        whatsapp:   '#25D366',
      },
      fontFamily: {
        heading: 'var(--font-heading)',
        body:    'var(--font-body)',
        mono:    'var(--font-mono)',
      },
      maxWidth: {
        container: '1280px',
      },
      spacing: {
        section: '96px',
        'section-sm': '64px',
      },
    },
  },
  plugins: [],
}
```

## Inyección de CSS Variables (`app/globals.css`)

```css
:root {
  /* Preset activo: light por defecto */
  --color-primary:        #0A0A0A;
  --color-background:     #FFFFFF;
  --color-surface:        #F9FAFB;
  --color-accent:         #6366F1;
  --color-accent-muted:   #EEF2FF;
  --color-text-primary:   #0A0A0A;
  --color-text-secondary: #4B5563;
  --color-text-muted:     #9CA3AF;
  --color-border:         #E5E7EB;
  --color-success:        #10B981;
  --color-error:          #EF4444;
  --font-heading:         'Inter', sans-serif;
  --font-body:            'Inter', sans-serif;
  --font-mono:            'JetBrains Mono', monospace;
}

[data-theme="dark"] {
  --color-primary:        #F9FAFB;
  --color-background:     #0A0A0A;
  /* ... resto del preset dark */
}

[data-theme="warm"] {
  --color-primary:        #1C1309;
  --color-background:     #FFFBF5;
  /* ... resto del preset warm */
}
```

## shadcn/ui Config (`components.json`)

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": true,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/app/globals.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/utils",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  }
}
```

## Componentes Base a Instalar desde shadcn/ui

```bash
npx shadcn@latest add button card badge input label textarea
npx shadcn@latest add dialog sheet toast separator
npx shadcn@latest add form  # React Hook Form integration
```

## Componentes Comunes Custom (`components/common/`)

| Componente | Props clave | Descripción |
|-----------|------------|-------------|
| `<Section>` | `id, className, children` | Wrapper de sección con padding estándar |
| `<SectionTitle>` | `title, subtitle, centered?` | Título + subtítulo de sección |
| `<Container>` | `className, children` | max-w-container + padding horizontal |
| `<GradientText>` | `children` | Texto con gradiente accent |
| `<Tag>` | `label, variant` | Badge de categoría |

## Reglas

- Nunca usar colores hex directamente en componentes; siempre `text-primary`, `bg-accent`, etc.
- Cambiar el tema de un cliente = cambiar el preset activo + `data-theme` en `<html>`
- El hook `useThemePreset` permite cambiar tema en runtime (preview de cliente)
- Los presets son la base para el **template system** de Fase 6

## Errores
- Sin errores de usuario; es infraestructura pura de frontend
