# [p001] Landing Page Principal
## Propósito

Página principal del portfolio de Adolfo Hernandez. Presenta al profesional, sus servicios de IA y convierte visitantes en leads o clientes. Todos los datos son mocked en Fase 1 (vienen de `constants/content.ts` y `mocks/data/`).

## Página / Ruta

`/` — App Router: `app/(landing)/page.tsx`  
Tipo: **Server Component** (SSG, sin interactividad en el nivel de página)

## Secciones y Componentes

| Orden | Sección | Componente | Tipo |
|-------|---------|-----------|------|
| 1 | Navbar | `<Navbar>` | Client (scroll behavior) |
| 2 | Hero | `<HeroSection>` | Server |
| 3 | Stats / Métricas | `<StatsBar>` | Server |
| 4 | Servicios (preview) | `<ServicesSection>` | Server |
| 5 | Cómo funciona | `<HowItWorksSection>` | Server |
| 6 | Proyectos destacados | `<ProjectsSection>` | Server |
| 7 | Precios | `<PricingSection>` | Client (toggle mensual/único) |
| 8 | CTA WhatsApp | `<WhatsAppCTA>` | Client |
| 9 | Footer | `<Footer>` | Server |
| — | Botón flotante WA | `<WhatsAppFloat>` | Client (global en layout) |

## Entrada
- No requiere parámetros
- Datos de contenido: `constants/content.ts`
- Datos de servicios: `mocks/data/services.ts`
- Datos de perfil: `mocks/data/profile.ts`

## Reglas
- La página debe cargar en < 2s (LCP target)
- Todo el texto editable debe vivir en `constants/content.ts`
- Los colores y fuentes se consumen desde `theme/tokens.ts` vía CSS variables
- El componente `<WhatsAppFloat>` se renderiza en el layout, no en la página
- Cada sección es un componente independiente e importable de forma aislada (para reutilización en el template)
- La sección de precios debe tener toggle "Pago único / Mensual" (futuro: planes de suscripción)
- Todos los CTAs de servicios redirigen a `checkout/` o abren WhatsApp según el tipo de servicio
- La landing es 100% responsive: mobile-first, breakpoints sm/md/lg/xl

## Salida (UI)

### HeroSection
- Nombre completo: **Adolfo Hernandez Aponte**
- Tagline: "Senior Software Engineer & AI Consultant"
- Subtítulo con propuesta de valor concisa (< 20 palabras)
- 2 CTAs: "Ver servicios" (scroll interno) + "Contáctame" (WhatsApp)
- Badge: "Disponible para proyectos"

### StatsBar
- 5+ años FE | 2+ años BE | 4+ años Mercado Libre | Stack: MERN + IA

### ServicesSection
- Grid de cards (3 cols desktop, 1 col mobile)
- Cada card: icono Lucide, título, descripción corta, precio desde, CTA

### HowItWorksSection
- 4 pasos: Contacto → Diagnóstico → Propuesta → Ejecución

### ProjectsSection
- 2–3 proyectos: tuentradaya.com (sistema gestión eventos), + próximos
- Cada proyecto: nombre, descripción, tech stack, link

### PricingSection
- Cards de precios para los 5 servicios IA
- Destacar el servicio más popular

### WhatsAppCTA
- Sección prominente: "¿Listo para automatizar con IA?"
- Botón grande verde con icono WhatsApp

### Footer
- Nombre, links LinkedIn/GitHub, email, copyright

## Errores
- Si `mocks/data/services.ts` está vacío: mostrar estado empty con mensaje
- Si el navegador no soporta `IntersectionObserver` (animaciones): renderizar sin animación

## Mock Data Required

```typescript
// mocks/data/profile.ts
export const MOCK_PROFILE = {
  name: 'Adolfo Hernandez Aponte',
  title: 'Senior Software Engineer & AI Consultant',
  bio: '...',
  stats: [...],
  contact: {
    phone: '+573145429669',
    email: 'adolfohernandezaponte@hotmail.com',
    linkedin: 'Adolfo Jose Hernandez Aponte',
    github: 'AJHernandezA',
  },
  projects: [
    { name: 'tuentradaya.com', url: 'https://tuentradaya.com', description: 'Sistema de gestión de eventos', tech: [...] }
  ],
}
```
