# [p002] Catálogo de Servicios de IA
## Propósito

Mostrar el catálogo de servicios de IA disponibles (mocked en Fase 1) tanto en la sección de la landing como en páginas de detalle individuales. Cada servicio tiene su propio slug y página SEO-friendly.

## Páginas / Rutas

- **Sección en landing**: integrada en `app/(landing)/page.tsx` → componente `<ServicesSection>`
- **Detalle de servicio**: `app/services/[slug]/page.tsx` — Server Component (SSG)

## Entrada

### ServicesSection (landing)
- Lista de servicios desde `mocks/data/services.ts` (Fase 1) / `GET /api/v1/services` (Fase 2)

### Página de detalle `/services/[slug]`
- `params.slug`: identificador del servicio
- Datos: `mocks/data/services.ts` buscar por slug (Fase 1) / `GET /api/v1/services/:slug` (Fase 2)

## Catálogo Inicial (Mocked)

| ID | Slug | Título | Precio COP | Duración | Ícono Lucide |
|----|------|--------|-----------|---------|--------------|
| `ai-strategy` | `estrategia-ia` | Estrategia de IA | $500.000 | 2 semanas | `BrainCircuit` |
| `llm-integration` | `integracion-llm` | Integración LLM | $1.200.000 | 3–4 semanas | `Bot` |
| `ai-feature-dev` | `desarrollo-features-ia` | Desarrollo Features IA | $800.000 | 2–3 semanas | `Code2` |
| `automation-rpa` | `automatizacion-rpa` | Automatización RPA + IA | $900.000 | 3 semanas | `Workflow` |
| `tech-mentoring` | `mentoring-tecnico` | Mentoring Técnico | $200.000 | 4 sesiones | `GraduationCap` |

## Reglas

- Los datos del catálogo mocked viven en `mocks/data/services.ts` y `constants/services.ts`
- El tipo `Service` se define en `types/service.ts`; nunca inline en componentes
- Las cards de servicio deben mostrar: icono, título, descripción corta (< 100 chars), precio y CTA
- El CTA de cada card puede ser "Contratar" (→ checkout) o "Consultar" (→ WhatsApp), configurable por servicio
- La página de detalle tiene su propio `generateMetadata` para SEO
- Si un slug no existe: redirigir a `not-found.tsx`
- El componente `<ServiceCard>` es reutilizable desde cualquier contexto (landing, detalle, checkout)
- Precio siempre en COP formateado: `$1.200.000`; no mostrar USD en Fase 1

## Salida (UI)

### ServicesSection (en landing)
- Título de sección + subtítulo
- Grid: 3 columnas desktop, 2 tablet, 1 mobile
- `<ServiceCard>` por cada servicio
- Link "Ver todos los servicios" al final (si hay más de 6)

### ServiceCard
```
┌──────────────────────────────────┐
│  [Icono Lucide]                  │
│  Título del servicio             │
│  Descripción corta del servicio  │
│  Duración estimada               │
│  Desde $XXX.XXX COP              │
│  [Contratar →] o [Consultar →]   │
└──────────────────────────────────┘
```

### Página de Detalle `/services/[slug]`
- Hero con título, descripción larga, badge de categoría
- Lista de features/entregables incluidos
- Precio y duración prominentes
- CTA primario: "Contratar ahora" → `/checkout?service=:slug`
- CTA secundario: "Consultar por WhatsApp" → `wa.me/?text=...`
- Sección de proceso (pasos)
- Servicios relacionados (otros del catálogo)

## Errores

- **Slug no encontrado**: `notFound()` de Next.js → página 404
- **Lista vacía**: estado empty en `<ServicesSection>` con mensaje

## Tipos Requeridos

```typescript
// types/service.ts
export interface Service {
  id: string
  slug: string
  title: string
  shortDescription: string
  longDescription: string
  icon: string            // nombre del icono Lucide
  price: number           // COP
  currency: 'COP'
  duration: string
  features: string[]
  ctaType: 'checkout' | 'whatsapp'
  isPopular?: boolean
  category: ServiceCategory
}

export type ServiceCategory = 'consulting' | 'development' | 'mentoring' | 'automation'
```

## BE Spec Asociado

`spec-be/features/p001-services-api/1-spec.md`
