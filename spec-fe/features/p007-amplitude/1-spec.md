# p007 — Integración Amplitude Analytics

## Propósito

Instrumentar el portfolio con Amplitude para medir el comportamiento real de visitantes: qué servicios ven, qué CTAs convierten, de dónde vienen y en qué punto abandonan el funnel de contacto/pago.

---

## Stack de analytics

| Herramienta | Rol | Plan gratuito |
|-------------|-----|---------------|
| **Amplitude** | Eventos de producto (clicks, conversiones, funnels) | 10M eventos/mes |
| **Vercel Analytics** | Web Vitals + page views básicos | Incluido en Vercel |
| **Google Search Console** | SEO, impresiones, posicionamiento | Gratis |

> Amplitude es el principal. Vercel Analytics se activa con `@vercel/analytics` sin config extra.

---

## Archivos a crear / modificar

| Archivo | Acción |
|---------|--------|
| `src/lib/analytics.ts` | **Crear** — wrapper de Amplitude con tipado estricto |
| `src/app/layout.tsx` | **Modificar** — inicializar Amplitude + Vercel Analytics |
| `src/components/landing/ServicesSection.tsx` | **Modificar** — track `service_viewed`, `service_cta_clicked` |
| `src/components/landing/HeroSection.tsx` | **Modificar** — track `hero_cta_clicked` |
| `src/app/contact/page.tsx` | **Modificar** — track `contact_form_started`, `contact_form_submitted` |
| `src/app/checkout/page.tsx` | **Modificar** — track `checkout_started`, `checkout_completed` |
| `src/app/services/[slug]/page.tsx` | **Modificar** — track `service_detail_viewed` |

---

## Variables de entorno

```bash
# .env.local
NEXT_PUBLIC_AMPLITUDE_API_KEY=your_amplitude_api_key_here

# .env.production
NEXT_PUBLIC_AMPLITUDE_API_KEY=prod_amplitude_api_key
```

---

## Instalación

```bash
npm install @amplitude/analytics-browser
# Opcional para Vercel:
npm install @vercel/analytics
```

---

## Implementación

### 1. `src/lib/analytics.ts` — wrapper con tipado

```ts
import * as amplitude from '@amplitude/analytics-browser'

let initialized = false

export function initAnalytics() {
  const apiKey = process.env.NEXT_PUBLIC_AMPLITUDE_API_KEY
  if (!apiKey || initialized || typeof window === 'undefined') return
  amplitude.init(apiKey, {
    defaultTracking: { sessions: true, pageViews: true, formInteractions: false },
    autocapture: false,
  })
  initialized = true
}

// ── Tipos de eventos ──────────────────────────────────────────────────────────

type ServiceProps  = { service_slug: string; service_title: string; service_category: string; service_price: number }
type CtaProps      = { cta_location: 'hero' | 'navbar' | 'service_card' | 'service_detail' | 'whatsapp_float'; cta_type: 'whatsapp' | 'checkout' | 'contact' }
type ContactProps  = { subject?: string; service_slug?: string }
type CheckoutProps = { service_slug: string; service_title: string; amount: number }
type FilterProps   = { category: string; result_count: number }

// ── Eventos ────────────────────────────────────────────────────────────────────

export const track = {
  serviceViewed:        (p: ServiceProps)  => amplitude.track('service_viewed', p),
  serviceCTAClicked:    (p: ServiceProps & CtaProps) => amplitude.track('service_cta_clicked', p),
  serviceDetailViewed:  (p: ServiceProps)  => amplitude.track('service_detail_viewed', p),
  serviceFilterChanged: (p: FilterProps)   => amplitude.track('service_filter_changed', p),

  heroCTAClicked:       (p: CtaProps)      => amplitude.track('hero_cta_clicked', p),
  whatsappOpened:       (p: CtaProps & { message_context?: string }) => amplitude.track('whatsapp_opened', p),

  contactFormStarted:   ()                 => amplitude.track('contact_form_started'),
  contactFormSubmitted: (p: ContactProps)  => amplitude.track('contact_form_submitted', p),
  contactFormError:     (p: { error: string }) => amplitude.track('contact_form_error', p),

  checkoutStarted:      (p: CheckoutProps) => amplitude.track('checkout_started', p),
  checkoutCompleted:    (p: CheckoutProps) => amplitude.track('checkout_completed', p),
  checkoutAbandoned:    (p: CheckoutProps & { step: string }) => amplitude.track('checkout_abandoned', p),
}

export function setUserProps(props: Record<string, string | number | boolean>) {
  const identify = new amplitude.Identify()
  Object.entries(props).forEach(([k, v]) => identify.set(k, v))
  amplitude.identify(identify)
}
```

### 2. `src/app/layout.tsx` — inicializar en cliente

```tsx
// Añadir al layout raíz:
import { Analytics } from '@vercel/analytics/react'
// + componente inicializador del lado cliente:

'use client'
import { useEffect } from 'react'
import { initAnalytics } from '@/lib/analytics'

export function AnalyticsInit() {
  useEffect(() => { initAnalytics() }, [])
  return null
}

// En el layout:
export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AnalyticsInit />
        {children}
        <Analytics />   {/* Vercel Analytics */}
      </body>
    </html>
  )
}
```

### 3. `ServicesSection.tsx` — service viewed + CTA click

```tsx
import { track } from '@/lib/analytics'

// Al montar una ServiceCard (useEffect con Intersection Observer o simplemente al click):
// Track CTA click:
onClick={() => {
  track.serviceCTAClicked({
    service_slug: service.slug,
    service_title: service.title,
    service_category: service.category,
    service_price: service.price,
    cta_location: 'service_card',
    cta_type: service.ctaType === 'whatsapp' ? 'whatsapp' : 'checkout',
  })
  openWhatsApp('service', service.title)
}}

// Al cambiar filtro de categoría:
const handleFilterChange = (category: FilterId) => {
  setActive(category)
  track.serviceFilterChanged({
    category,
    result_count: category === 'all' ? MOCK_SERVICES.length : MOCK_SERVICES.filter(s => s.category === category).length,
  })
}
```

### 4. `services/[slug]/page.tsx` — service detail viewed

```tsx
// Server Component → usar un Client wrapper para el track:
'use client'
import { useEffect } from 'react'
import { track } from '@/lib/analytics'

export function ServiceDetailTracker({ service }) {
  useEffect(() => {
    track.serviceDetailViewed({
      service_slug: service.slug,
      service_title: service.title,
      service_category: service.category,
      service_price: service.price,
    })
  }, [service.slug])
  return null
}
// Montar <ServiceDetailTracker service={service} /> dentro del componente
```

### 5. `contact/page.tsx` — form funnel

```tsx
// Al enfocar el primer campo:
onFocus={() => track.contactFormStarted()}   // solo primera vez

// Al submit exitoso:
track.contactFormSubmitted({ subject: data.get('subject'), serviceSlug: data.get('serviceSlug') })

// En catch:
track.contactFormError({ error: 'submit_failed' })
```

### 6. `checkout/page.tsx` — checkout funnel

```tsx
useEffect(() => {
  if (service) track.checkoutStarted({
    service_slug: service.slug,
    service_title: service.title,
    amount: service.price,
  })
}, [service?.slug])

// En success:
track.checkoutCompleted({ service_slug, service_title, amount })
```

---

## Funnels a configurar en Amplitude

### Funnel 1 — Conversión de servicio
```
service_viewed → service_detail_viewed → service_cta_clicked → [checkout_started | whatsapp_opened]
```

### Funnel 2 — Contacto
```
hero_cta_clicked (contact) → contact_form_started → contact_form_submitted
```

### Funnel 3 — Checkout completo
```
checkout_started → checkout_completed
Abandono: checkout_started sin checkout_completed en 30 min
```

---

## Dashboards recomendados en Amplitude

| Dashboard | Métricas |
|-----------|---------|
| **Adquisición** | Sessions por día, fuente de tráfico (UTM), países |
| **Engagement** | Servicios más vistos, filtros más usados, scroll depth |
| **Conversión** | Tasa hero → contacto, tasa card → detalle, tasa detalle → CTA |
| **Ingresos** | checkout_completed por servicio, revenue por mes |

---

## UTM tracking (tráfico orgánico / redes)

Amplitude captura automáticamente los parámetros UTM de la URL cuando `defaultTracking.attribution` está activo. Para campañas de WhatsApp o LinkedIn, usar URLs como:

```
https://adohernandez.dev/?utm_source=linkedin&utm_medium=post&utm_campaign=mvp-startup
https://adohernandez.dev/?utm_source=whatsapp&utm_medium=referral&utm_campaign=networking
```

---

## Reglas

- `track.*` **solo en Client Components** — nunca en Server Components ni en `generateStaticParams`
- El wrapper `initAnalytics()` verifica `typeof window === 'undefined'` para evitar errores en SSR
- **No trackear PII** directamente: sin emails, nombres, teléfonos en eventos — solo slugs, categorías, montos
- `NEXT_PUBLIC_AMPLITUDE_API_KEY` sin esta variable, `initAnalytics()` es no-op (no rompe en local sin config)
- Todos los eventos usan **snake_case** para consistencia con Amplitude convenciones
