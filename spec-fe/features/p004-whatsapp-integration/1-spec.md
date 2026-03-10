# [p004] Integración WhatsApp Business
## Propósito

Integrar WhatsApp Business como canal principal de ventas y soporte. En MVP (Fase 1) usa links `wa.me` con mensajes pre-llenados. En Fase 2 evoluciona a WhatsApp Business API para automatización completa de leads.

## Componentes / Hooks

- `components/whatsapp/WhatsAppFloat.tsx` — Botón flotante global (en layout)
- `components/whatsapp/WhatsAppCTA.tsx` — Sección CTA prominente en la landing
- `hooks/useWhatsApp.ts` — Construcción de links wa.me con templates
- `config/whatsapp.ts` — Número y templates de mensajes

## Entrada

### WhatsAppFloat
- Sin props requeridas (lee config de `config/whatsapp.ts`)
- Opcionalmente: `context?: 'general' | 'service' | 'checkout'`

### WhatsAppCTA
- `title?: string` — Título de la sección (default desde `constants/content.ts`)
- `subtitle?: string`
- `buttonText?: string`

### useWhatsApp
- `template: keyof typeof WHATSAPP_TEMPLATES`
- `variables?: Record<string, string>` — Variables para interpolar en el template

## Configuración (`config/whatsapp.ts`)

```typescript
export const WHATSAPP_CONFIG = {
  phone: '573145429669',
  templates: {
    general:
      'Hola Adolfo, me interesa conocer más sobre tus servicios de IA. ¿Podemos hablar?',
    service: (serviceName: string) =>
      `Hola! Vi tu portafolio y me interesa el servicio: *${serviceName}*. ¿Podemos coordinar?`,
    checkout: (serviceName: string) =>
      `Hola Adolfo, quiero contratar el servicio *${serviceName}*. ¿Cuáles son los próximos pasos?`,
    quote: 'Hola, me gustaría una cotización personalizada para mi proyecto de IA.',
  },
}
```

## Reglas

- El número de teléfono SIEMPRE viene de `config/whatsapp.ts`; nunca hardcodeado en componentes
- Los templates de mensajes viven en `config/whatsapp.ts`
- El `useWhatsApp` hook construye el URL `https://wa.me/{phone}?text={encodedMessage}`
- `<WhatsAppFloat>` se renderiza en `app/(landing)/layout.tsx`, no en `page.tsx`
- El botón flotante debe estar siempre visible pero no invasivo (bottom-right, z-50)
- `<WhatsAppFloat>` usa `window.open(url, '_blank')` para no navegar fuera del sitio
- El botón flotante puede ocultarse en `/checkout` (no interrumpir el flujo de pago)
- Todos los links de WhatsApp abren en nueva pestaña
- El botón flotante tiene un "badge" pulsante para llamar atención

## Salida (UI)

### WhatsAppFloat
```
Posición: fixed bottom-6 right-6 z-50

[Sin badge pulsante]  [Con badge]
      ┌───────────┐       ┌──●────────┐
      │  🟢 [WA]  │       │  🟢 [WA]  │
      └───────────┘       └───────────┘

Al hover: expandir con texto "Chatea conmigo"
Ícono: Lucide MessageCircle (verde #25D366)
Tamaño: 56x56px círculo, sombra prominente
```

### WhatsAppCTA (sección landing)
```
┌──────────────────────────────────────────────────────────┐
│                                                          │
│   ¿Listo para llevar tu empresa al siguiente nivel      │
│   con Inteligencia Artificial?                          │
│                                                          │
│   Cuéntame tu proyecto. Primera consulta sin costo.     │
│                                                          │
│          [ 💬 Hablar con Adolfo por WhatsApp ]          │
│                                                          │
│   Respondo en menos de 24 horas                         │
│                                                          │
└──────────────────────────────────────────────────────────┘
```
- Fondo de acento suave (`accentMuted` del token de tema)
- Botón grande, color verde WhatsApp `#25D366`

## useWhatsApp Hook

```typescript
// hooks/useWhatsApp.ts
export function useWhatsApp() {
  const openWhatsApp = (
    template: keyof typeof WHATSAPP_CONFIG.templates,
    variables?: Record<string, string>
  ) => {
    const message = buildMessage(template, variables)
    const url = `https://wa.me/${WHATSAPP_CONFIG.phone}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return { openWhatsApp }
}
```

## Errores
- Si `config/whatsapp.ts` tiene número vacío: mostrar console.warn en desarrollo, silenciar en producción
- Si el usuario bloquea popups: el link debe funcionar como `<a href>` fallback

## Evolución Fase 2 — WhatsApp Business API

Cuando se active la API real:
- `POST /api/v1/whatsapp/lead` capturará el número y contexto antes de abrir WA
- Implementar con Twilio o Meta Cloud API
- Automatización de respuestas con n8n/Make
- Base de datos de leads capturados

## BE Spec Asociado

`spec-be/features/p004-whatsapp-lead-api/1-spec.md` (Fase 2)
