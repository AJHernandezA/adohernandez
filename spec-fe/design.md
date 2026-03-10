# Design Document

## Architecture Rules

- Pages (app/) must not contain business logic; they compose components and hooks
- Components must be presentational; logic lives in hooks or services
- Services are the only layer that communicates with the backend API
- Custom hooks orchestrate services and manage state
- Types, constants, and utils have zero framework dependencies
- Middleware handles feature flags and route protection only
- All landing copy lives in `constants/content.ts`; never hardcode text in components
- Design tokens are the single source of truth for colors, fonts, and spacing

## Project Structure

See `spec-fe/architecture.md` for full file tree.

## Technology Stack

- **Next.js 15** - Fullstack framework with App Router & Turbopack
- **React 19** - UI library with Server Components
- **TypeScript 5.5** - Strict static typing
- **TailwindCSS 3** - Primary styling (utility-first, minimalist)
- **shadcn/ui** - Accessible, customizable components
- **Lucide React** - Modern, tree-shakeable SVG icons
- **Framer Motion** - Animations and micro-interactions
- **React Hook Form 7 + Zod 4** - Form handling & validation
- **Vitest 4** - Testing framework
- **date-fns 4** - Date manipulation
- **Node.js ≥ 20** - Runtime

## Layered Architecture

### 1. Presentation Layer (Pages + Components)

- Renders UI and handles user interaction
- **Components**: app/ pages, components/, theme/, contexts/
- **Rule**: No direct API calls; delegate to hooks/services

### 2. UI Logic Layer (Hooks)

- Encapsulates reusable state logic and side effects
- **Components**: hooks/ (useAuth, useCheckoutFlow, useEventSearch, etc.)
- **Rule**: Orchestrates services, returns state + actions to components

### 3. Service Layer (Services)

- Abstracts backend API communication per domain
- **Components**: services/, services/schemas/, lib/http.ts
- **Rule**: Single responsibility per service file, one domain per service

### 4. Domain Layer (Types + Constants + Utils)

- Pure business types, constants, and utility functions
- **Components**: types/, constants/, utils/
- **Rule**: No framework dependencies, no side effects

### 5. Infrastructure Layer (Config + Lib + Middleware)

- Application configuration, environment, permissions, feature flags
- **Components**: config/, lib/, middleware.ts, mocks/
- **Rule**: Platform-specific code isolated here

## Data Flow

1. User Interaction → Page/Component → Custom Hook
2. Custom Hook → Service → HTTP Client (lib/http.ts) → Backend API
3. Backend API → HTTP Client → Service (parse + Zod validation)
4. Service → Custom Hook (updated state) → Component (re-render)

## Design Principles

- **Dependency Inversion**: Components depend on hooks, not services directly
- **Single Responsibility**: Each module/file has one clear purpose
- **Open/Closed**: Components extend via props/composition, not modification
- **Interface Segregation**: Types are granular and domain-specific
- **DRY**: Shared logic in hooks and utils, shared UI in components/common

## Design System

### Tokens (`theme/tokens.ts`)

Single source of truth for all visual decisions:

```typescript
export const tokens = {
  colors: {
    primary: "#0A0A0A", // deep black
    background: "#FFFFFF", // white
    surface: "#F9FAFB", // light gray
    accent: "#6366F1", // indigo — AI/tech
    accentMuted: "#EEF2FF",
    text: {
      primary: "#0A0A0A",
      secondary: "#4B5563",
      muted: "#9CA3AF",
    },
    border: "#E5E7EB",
    success: "#10B981",
    error: "#EF4444",
  },
  fonts: {
    heading: "Inter",
    body: "Inter",
    mono: "JetBrains Mono",
  },
  radius: { sm: "6px", md: "12px", lg: "20px", full: "9999px" },
};
```

### Theme Presets (`theme/presets/`)

- **`light`** — White + black + indigo (default)
- **`dark`** — Deep black + white + light indigo
- **`warm`** — Cream + charcoal + amber (for restaurant/food clients)

Presets inject CSS variables consumed by `tailwind.config.ts`. Changing a client’s theme = changing one file.

### Component Library Rules

- Use **shadcn/ui** as the base; never use MUI for this project
- Use **Lucide React** for all icons; no inline SVG unless absolutely required
- Common components live in `components/common/` with explicit Props interfaces
- Each landing section is an isolated component in `components/landing/`
- Payment components in `components/payment/` are reusable across any service
- WhatsApp components in `components/whatsapp/` are configurable via `config/whatsapp.ts`

### Visual Style

- **Minimalist**: generous whitespace, max 3 colors per page, clean typography
- **Grid**: 12-column, max-width `1280px`, horizontal padding `24px`
- **Typography scale**: `xs` 12px → `9xl` 128px, all using Inter
- **Animations**: subtle fade-in and slide-up on scroll via Framer Motion
- **Shadows**: very light (`shadow-sm`), used sparingly on cards
- **No gradients**: flat or very subtle surface colors

## External Integrations

- **Backend REST API**: Java/Javalin — see `spec-be/architecture.md`
- **Wompi**: Primary payment gateway (Colombia)
- **MercadoPago**: Secondary payment gateway (LATAM)
- **WhatsApp Business API**: Lead capture and sales channel
- **Vercel**: Hosting & deployment

## Testing Strategy

- **Unit Tests**: Utils, constants, hooks, services (Vitest)
- **Integration Tests**: Component flows with mock data
- **Colocated tests**: `__tests__/` folders next to source code

## Deployment Options

- **Local**: `npm run dev` with Turbopack
- **Vercel**: Automated build & deploy from `main`
- **GitHub Actions**: CI/CD with lint, type-check, tests
