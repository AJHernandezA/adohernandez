# p006 — Conexión Frontend ↔ Backend

## Propósito

Migrar el frontend de datos mockeados (`mocks/data/`) a la API REST real del backend (`portfolio-be`). Define la capa de servicios HTTP, manejo de errores, variables de entorno y estrategia de transición sin romper nada.

---

## Estado actual (Fase 1 — mocks)

```
FE (Next.js)
  └── ServicesSection.tsx
        └── MOCK_SERVICES (hardcoded array)
  └── useCheckout.ts
        └── ServicesService.getBySlug() → MOCK_SERVICES
  └── ContactService.submit() → setTimeout (fake)
  └── checkout/page.tsx → useCheckout hook → mock
```

## Estado objetivo (Fase 2 — API real)

```
FE (Next.js)
  └── ServicesSection.tsx
        └── ApiClient.getServices() → GET /api/v1/services
  └── useCheckout.ts
        └── ApiClient.getServiceBySlug() → GET /api/v1/services/{slug}
        └── ApiClient.createPaymentIntent() → POST /api/v1/payment/intent
  └── ContactService.submit() → POST /api/v1/contact
```

---

## Archivos a crear / modificar

| Archivo | Acción | Descripción |
|---------|--------|-------------|
| `src/lib/apiClient.ts` | **Crear** | Cliente HTTP centralizado (fetch wrapper) |
| `src/services/ServicesService.ts` | **Modificar** | Añadir método `getAll()` y `getBySlug()` con API |
| `src/services/ContactService.ts` | **Modificar** | Reemplazar mock por `apiClient.post()` |
| `src/features/checkout/useCheckout.ts` | **Modificar** | Usar `ApiClient.createPaymentIntent()` |
| `.env.local` | **Crear** | Variable `NEXT_PUBLIC_API_URL` |
| `src/types/api.ts` | **Crear** | Tipos de respuesta de la API |

---

## Variables de entorno

```bash
# .env.local (FE)
NEXT_PUBLIC_API_URL=http://localhost:8080

# .env.production
NEXT_PUBLIC_API_URL=https://api.adohernandez.dev
```

---

## Implementación paso a paso

### 1. `src/lib/apiClient.ts` — cliente HTTP base

```ts
const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: res.statusText }))
    throw new ApiError(res.status, error.message ?? 'Unknown error')
  }
  return res.json() as Promise<T>
}

export const apiClient = {
  get:  <T>(path: string)                  => request<T>(path),
  post: <T>(path: string, body: unknown)   => request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
}

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
    this.name = 'ApiError'
  }
}
```

### 2. `src/types/api.ts` — tipos de respuesta

```ts
// Mirrors backend DTOs
export interface ServiceSummaryDTO {
  id: string; slug: string; title: string
  shortDescription: string; icon: string
  price: number; currency: string; duration: string
  ctaType: 'checkout' | 'whatsapp'
  isPopular: boolean; category: string
}

export interface ServiceDetailDTO extends ServiceSummaryDTO {
  longDescription: string
  features: string[]
  relatedSlugs: string[]
}

export interface CreateContactPayload {
  name: string; email: string; phone?: string
  subject: string; message: string; serviceSlug?: string
}

export interface CreatePaymentIntentPayload {
  serviceSlug: string; customerName: string
  customerEmail: string; customerPhone?: string
}

export interface PaymentIntentDTO {
  id: string; total: number; currency: string
  status: string; redirectUrl: string
}
```

### 3. Migrar `ServicesService.ts`

```ts
// src/services/ServicesService.ts
import { apiClient } from '@/lib/apiClient'
import type { ServiceSummaryDTO, ServiceDetailDTO } from '@/types/api'
import { MOCK_SERVICES } from '@/mocks/data/services'   // fallback dev

const USE_API = process.env.NEXT_PUBLIC_API_URL !== undefined

export const ServicesService = {
  async getAll(category?: string): Promise<ServiceSummaryDTO[]> {
    if (!USE_API) return MOCK_SERVICES as ServiceSummaryDTO[]
    const qs = category ? `?category=${category}` : ''
    return apiClient.get<ServiceSummaryDTO[]>(`/api/v1/services${qs}`)
  },

  async getBySlug(slug: string): Promise<ServiceDetailDTO | null> {
    if (!USE_API) return MOCK_SERVICES.find(s => s.slug === slug) as ServiceDetailDTO ?? null
    try {
      return await apiClient.get<ServiceDetailDTO>(`/api/v1/services/${slug}`)
    } catch {
      return null
    }
  },

  // Mantener método síncrono para generateStaticParams (SSG)
  getBySlugSync(slug: string) {
    return MOCK_SERVICES.find(s => s.slug === slug) ?? null
  },
  getRelated(slugs: string[]) {
    return MOCK_SERVICES.filter(s => slugs.includes(s.slug))
  },
}
```

### 4. Migrar `ContactService.ts`

```ts
// src/services/ContactService.ts
import { apiClient } from '@/lib/apiClient'
import type { CreateContactPayload } from '@/types/api'

const USE_API = process.env.NEXT_PUBLIC_API_URL !== undefined

export const ContactService = {
  async submit(data: CreateContactPayload): Promise<{ success: true }> {
    if (!USE_API) {
      await new Promise(r => setTimeout(r, 800))
      return { success: true }
    }
    await apiClient.post('/api/v1/contact', data)
    return { success: true }
  },
}
```

### 5. Migrar `useCheckout.ts`

```ts
// En useCheckout.ts, reemplazar createOrder() mock por:
const intent = await apiClient.post<PaymentIntentDTO>('/api/v1/payment/intent', {
  serviceSlug: service.slug,
  customerName: form.name,
  customerEmail: form.email,
  customerPhone: form.phone,
})
// Redirigir a intent.redirectUrl (Wompi checkout)
router.push(intent.redirectUrl)
```

---

## Manejo de errores en componentes

```ts
// Patrón uniforme en hooks/páginas
try {
  const data = await ServicesService.getAll()
  setServices(data)
} catch (e) {
  if (e instanceof ApiError) {
    if (e.status === 429) setError('Demasiadas solicitudes. Intenta en un momento.')
    else setError('Error al cargar servicios.')
  } else {
    setError('Error de conexión.')
  }
}
```

---

## CORS — configuración requerida en el backend

El `AppModule.java` ya tiene CORS configurado:
```java
cors.addRule(it -> {
  it.allowHost("http://localhost:3000", "https://adohernandez.dev")
})
```
Para producción, agregar la URL definitiva del frontend.

---

## Estrategia de transición (sin downtime)

1. **Fase 1 (actual):** todo en mocks — FE funciona sin BE
2. **Fase 2 (dev):** levantar BE local → `NEXT_PUBLIC_API_URL=http://localhost:8080` → verificar endpoints uno a uno
3. **Fase 3 (staging):** BE deploy en AWS/Railway → variable apunta a URL de staging → smoke test completo
4. **Fase 4 (prod):** swap variable a URL de producción → mocks como fallback solo en caso de error

---

## Reglas

- `apiClient` es la **única** capa que hace `fetch` — prohibido hacer `fetch` directo en componentes
- Los mocks **no se eliminan** hasta que la API esté verificada en staging
- Todos los errores de API se tipan con `ApiError` — nunca capturar `any` sin re-tipar
- Los Server Components usan `fetch` directo con `cache: 'no-store'` o `revalidate` — no `apiClient`
