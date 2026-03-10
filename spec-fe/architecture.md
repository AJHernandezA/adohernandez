# Arquitectura del Proyecto

## Visión General

**adohernandez.dev** es una landing personal de servicios y asesorías de IA construida con Next.js 15 (App Router) y React 19. Implementa una arquitectura orientada a capas con separación clara de responsabilidades. El proyecto está diseñado como un **template replicable** para cualquier negocio de servicios digitales, con un sistema de design tokens intercambiables, pasarela de pagos reutilizable e integración con WhatsApp Business.

## Stack Tecnológico

- **Next.js 15** - Framework fullstack con App Router y Turbopack
- **React 19** - Librería de UI con Server Components
- **TypeScript 5.5** - Tipado estático estricto
- **TailwindCSS 3** - Estilos primarios (utility-first, minimalista)
- **shadcn/ui** - Componentes accesibles y altamente customizables
- **Lucide React** - Iconos SVG modernos y tree-shakeable
- **Framer Motion** - Animaciones y micro-interacciones
- **React Hook Form 7 + Zod 4** - Formularios con validación declarativa
- **Vitest 4** - Framework de testing
- **date-fns 4** - Manipulación de fechas
- **Node.js ≥ 20** - Runtime

## Estructura del Proyecto

```
adohernandez-portfolio/
├── src/
│   ├── app/                          # App Router (páginas y layouts)
│   │   ├── (landing)/                # Landing principal (SSG público)
│   │   │   ├── page.tsx              # Home / landing completa
│   │   │   └── layout.tsx            # Layout landing (sin nav admin)
│   │   ├── services/                 # Catálogo y detalle de servicios
│   │   │   └── [slug]/
│   │   │       └── page.tsx          # Detalle de servicio
│   │   ├── checkout/                 # Flujo de pago
│   │   │   ├── page.tsx
│   │   │   └── success/page.tsx      # Confirmación de pago
│   │   ├── contact/                  # Página de contacto
│   │   │   └── page.tsx
│   │   ├── privacy/                  # Política de privacidad
│   │   ├── terms/                    # Términos y condiciones
│   │   ├── layout.tsx                # Root layout
│   │   ├── not-found.tsx             # Página 404
│   │   ├── globals.css               # Estilos globales + CSS variables de tema
│   │   ├── robots.ts                 # SEO robots
│   │   └── sitemap.ts                # SEO sitemap
│   ├── components/                   # Componentes reutilizables
│   │   ├── common/                   # Button, Card, Badge, Section, Divider, Tag
│   │   ├── landing/                  # HeroSection, AboutSection, ServicesSection,
│   │   │                             # StatsBar, HowItWorksSection, PricingSection,
│   │   │                             # ProjectsSection, TechStackSection
│   │   ├── payment/                  # PaymentGateway, PaymentForm, OrderSummary
│   │   ├── whatsapp/                 # WhatsAppFloat, WhatsAppCTA
│   │   ├── layouts/                  # MainLayout, LandingLayout
│   │   ├── navigation/               # Navbar, Footer
│   │   └── seo/                      # MetaTags, JsonLD
│   ├── features/                     # Feature modules (hooks + lógica colocada)
│   │   ├── checkout/                 # useCheckout, flujo de compra
│   │   └── contact/                  # useContact, envío de formulario
│   ├── services/                     # Capa de servicios (API calls)
│   │   ├── ServicesService.ts        # CRUD servicios de IA
│   │   ├── ContactService.ts         # Envío de formulario de contacto
│   │   ├── PaymentService.ts         # Iniciar pago, verificar estado
│   │   ├── schemas/                  # Esquemas Zod de validación
│   │   └── __tests__/               # Tests de servicios
│   ├── hooks/                        # Custom hooks globales
│   │   ├── useWhatsApp.ts            # Construcción de links wa.me
│   │   ├── useThemePreset.ts         # Cambio de preset de tema
│   │   └── __tests__/
│   ├── lib/                          # Utilidades core
│   │   ├── http.ts                   # HTTP client con interceptores
│   │   ├── env.ts                    # Variables de entorno tipadas
│   │   └── logger.ts                 # Logger (no console.log en producción)
│   ├── types/                        # Definiciones de tipos TypeScript
│   │   ├── service.ts                # Service, ServiceCategory, Pricing
│   │   ├── order.ts                  # Order, OrderStatus
│   │   └── payment.ts               # PaymentSession, PaymentStatus, Gateway
│   ├── constants/                    # Constantes de la aplicación
│   │   ├── content.ts                # TODO el texto de la landing (fácil de editar)
│   │   ├── services.ts               # Catálogo mocked de servicios IA
│   │   └── __tests__/
│   ├── config/                       # Configuración
│   │   ├── featureFlags.ts           # Feature flags
│   │   └── whatsapp.ts               # Número y templates de mensajes WA
│   ├── contexts/                     # React Contexts globales
│   ├── mocks/                        # Datos mock para desarrollo
│   │   ├── data/                     # services.ts, profile.ts
│   │   ├── be-responses/             # JSON responses simuladas del backend
│   │   └── templates/               # Templates de objetos mock
│   ├── theme/                        # Sistema de diseño
│   │   ├── tokens.ts                 # Design tokens (colores, fuentes, spacing)
│   │   └── presets/                  # light.ts, dark.ts, warm.ts
│   └── utils/                        # Funciones utilitarias puras
│       └── __tests__/
├── public/                           # Assets estáticos
│   ├── icons/                        # SVG icons adicionales
│   └── og/                           # Open Graph images
├── middleware.ts                      # Middleware de Next.js (feature flags)
├── next.config.ts                     # Configuración de Next.js
├── vitest.config.ts                   # Configuración de Vitest
├── tailwind.config.ts                 # Configuración TailwindCSS + tokens
├── components.json                    # Configuración shadcn/ui
├── .github/workflows/                 # CI/CD con GitHub Actions
├── package.json                       # Dependencias y scripts
├── spec/                              # Especificaciones y arquitectura
└── README.md                          # Documentación del proyecto
```

## Arquitectura por Capas

El proyecto implementa una arquitectura por capas con las siguientes responsabilidades:

### 1. Capa de Presentación (Pages + Components)

- **Propósito**: Renderizar la interfaz de usuario y gestionar la interacción del usuario.
- **Componentes**:
  - `app/`: Páginas y layouts del App Router de Next.js
  - `components/`: Componentes reutilizables de UI organizados por dominio
  - `theme/`: Configuración visual de MUI y estilos globales
  - `contexts/`: React Contexts para estado global de UI

### 2. Capa de Lógica de UI (Hooks)

- **Propósito**: Encapsular lógica de estado y efectos reutilizables, separada de la presentación.
- **Componentes**:
  - `hooks/`: Custom hooks que orquestan servicios, estado y side effects
  - Ejemplos: `useAuth`, `useCheckoutFlow`, `useEventSearch`, `usePermissions`

### 3. Capa de Servicios (Services)

- **Propósito**: Abstraer la comunicación con el backend API. Cada servicio encapsula los endpoints de un dominio.
- **Componentes**:
  - `services/`: Funciones que realizan llamadas HTTP al backend
  - `services/schemas/`: Esquemas Zod para validación de datos de entrada/salida
  - `lib/http.ts`: Cliente HTTP base configurado con interceptores

### 4. Capa de Dominio (Types + Constants + Utils)

- **Propósito**: Definir los modelos de datos, constantes de negocio y lógica pura sin dependencia de framework.
- **Componentes**:
  - `types/`: Interfaces y tipos TypeScript del dominio
  - `constants/`: Constantes de negocio (países, monedas, documentos, etc.)
  - `utils/`: Funciones utilitarias puras (formateo, validación, sanitización)

### 5. Capa de Infraestructura (Config + Lib)

- **Propósito**: Configuración de la aplicación, variables de entorno, permisos y feature flags.
- **Componentes**:
  - `config/`: Feature flags y configuración de navegación
  - `lib/`: Módulos core (env, http client, logger, roles, permissions)
  - `middleware.ts`: Middleware de Next.js para autenticación y control de acceso
  - `mocks/`: Datos mock para desarrollo y testing

## Flujo de Datos

1. **Interacción del usuario** → **Page/Component** → **Custom Hook**
2. **Custom Hook** → **Service** → **HTTP Client (lib/http.ts)** → **Backend API**
3. **Backend API** → **HTTP Client** → **Service** (parseo + validación Zod)
4. **Service** → **Custom Hook** (estado actualizado) → **Component** (re-render)

## Principios de Diseño

- **Separation of Concerns**: Cada capa tiene una responsabilidad única
- **Composición sobre herencia**: Componentes compuestos con hooks y props
- **Tipado estricto**: TypeScript strict mode, sin `any` salvo excepciones justificadas
- **Colocation**: Tests junto al código que prueban (`__tests__/`)
- **Server Components por defecto**: Solo usar `'use client'` cuando se necesita interactividad
- **Single Source of Truth**: Tipos centralizados en `types/`, constantes en `constants/`

## Integraciones Externas

- **Backend API**: REST API Java (Javalin) — ver `spec-be/architecture.md`
- **Vercel**: Hosting y despliegue del frontend (CI/CD automático)
- **Wompi**: Pasarela de pagos principal para Colombia
- **MercadoPago SDK**: Pasarela alternativa para LATAM
- **WhatsApp Business API**: Canal de ventas y soporte (MVP: wa.me links)

## Testing

La estrategia de testing incluye:

- **Unit Tests**: Funciones utilitarias, constantes, hooks y servicios con Vitest
- **Integration Tests**: Flujos de componentes con datos mock
- **Colocación**: Carpetas `__tests__/` junto al código fuente

## Despliegue

La aplicación está diseñada para desplegarse en:

- **Local**: `npm run dev` con Turbopack
- **Vercel**: Deploy automático desde `main` branch (free tier)
- **GitHub Actions**: CI/CD con lint, type-check y tests antes de merge
