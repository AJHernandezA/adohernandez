# Backlog de Funcionalidades — adohernandez.dev

---

## Fase 1 — MVP Landing (Sprint 1-2)

### [p001] Landing Page Principal

- **Descripción**: Hero, Stats, Servicios, Precios, CTA WhatsApp, Footer. Datos 100% mocked desde `constants/content.ts`
- **Prioridad**: Alta
- **Estado**: Pendiente
- **Spec**: `features/p001-landing-page/1-spec.md`

### [p005] Design System + Theme Tokens

- **Descripción**: `theme/tokens.ts`, presets (light/dark/warm), CSS variables, configuración shadcn/ui y Tailwind
- **Prioridad**: Alta
- **Estado**: Pendiente
- **Spec**: `features/p005-design-system/1-spec.md`
- **Notas**: Debe implementarse ANTES que cualquier componente UI

### [p004] Integración WhatsApp Business

- **Descripción**: `<WhatsAppFloat>` (botón flotante global) + `<WhatsAppCTA>` (sección landing) + `useWhatsApp` hook + `config/whatsapp.ts`
- **Prioridad**: Alta
- **Estado**: Pendiente
- **Spec**: `features/p004-whatsapp-integration/1-spec.md`

---

## Fase 2 — Servicios + Contenido (Sprint 3)

### [p002] Catálogo de Servicios de IA

- **Descripción**: Sección servicios en landing + página de detalle `/services/[slug]`. Catálogo mocked con 5 servicios de IA
- **Prioridad**: Alta
- **Estado**: Pendiente
- **Spec**: `features/p002-services-catalog/1-spec.md`

### [p006] Sección About + Proyectos

- **Descripción**: Sección bio personal (datos de `adolfo.md`), experiencia en Mercado Libre, proyectos destacados (tuentradaya.com)
- **Prioridad**: Media
- **Estado**: Pendiente

### [p007] Sección How It Works + Tech Stack

- **Descripción**: Cómo funciona el proceso de contratación, stack tecnológico con iconos
- **Prioridad**: Media
- **Estado**: Pendiente

---

## Fase 3 — Checkout + Pagos (Sprint 4-5)

### [p003] Pasarela de Pagos Reutilizable

- **Descripción**: Flujo completo: selección servicio → checkout → pago Wompi → confirmación. Abstracción `PaymentGateway` interface
- **Prioridad**: Alta
- **Estado**: Pendiente
- **Spec**: `features/p003-payment-gateway/1-spec.md`

### [p008] Página de Contacto

- **Descripción**: Formulario con React Hook Form + Zod. Envío mocked (Fase 1) → `POST /api/v1/contact` (Fase 2)
- **Prioridad**: Media
- **Estado**: Pendiente

---

## Fase 4 — SEO + Optimización (Sprint 5-6)

### [p009] SEO + Metadata + OG Images

- **Descripción**: Metadata dinámica por página, JSON-LD (Person schema), robots.ts, sitemap.ts, OG images
- **Prioridad**: Media
- **Estado**: Pendiente

### [p010] Performance + Core Web Vitals

- **Descripción**: Image optimization, lazy loading, font optimization, bundle analysis
- **Prioridad**: Media
- **Estado**: Pendiente

---

## Fase 5 — Integración BE (Sprint 6+)

### [p011] Conectar Endpoints Reales

- **Descripción**: Reemplazar mocks por llamadas reales según `spec-be/features/`
- **Prioridad**: Alta
- **Estado**: Bloqueado (requiere BE implementado)

---

## Cómo agregar nuevas funcionalidades

1. Asignar código `p[NNN]` siguiendo la secuencia
2. Crear carpeta `features/p[NNN]-[nombre]/` con `1-spec.md`
3. Seguir el template `templates/1-spec-template.md`
4. Actualizar este backlog con estado y prioridad

---

_Última actualización: 2026-03-08_
