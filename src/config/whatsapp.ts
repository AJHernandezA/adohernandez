export const WHATSAPP_CONFIG = {
  phone: '573145429669',
  templates: {
    general:  'Hola Adolfo! Vi tu portafolio y me interesa conocer más sobre tus servicios de IA. ¿Podemos hablar?',
    service:  (name: string) => `Hola Adolfo! Vi tu portafolio y me interesa el servicio: *${name}*. ¿Podemos coordinar?`,
    checkout: (name: string) => `Hola Adolfo, quiero contratar el servicio *${name}*. ¿Cuáles son los próximos pasos?`,
    quote:    'Hola Adolfo, me gustaría una cotización personalizada para mi proyecto de IA.',
  },
} as const

export type WhatsAppTemplate = keyof typeof WHATSAPP_CONFIG.templates
