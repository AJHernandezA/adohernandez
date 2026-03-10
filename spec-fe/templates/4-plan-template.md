# Plan de Implementación - [CÓDIGO-FUNCIONALIDAD]

## Objetivo
[Breve descripción del objetivo principal de la funcionalidad a implementar]

## Requisitos Principales

### Funcionalidad
- **Página / Ruta**: [RUTA_APP_ROUTER]
- **Autenticación**: [Requerida/No requerida] [roles si aplica]
- **Feature Flag**: [Flag en config/featureFlags.ts si aplica]
- **Responsividad**: [Móvil/Desktop/Ambos]

### Reglas de Negocio
1. **[Regla 1]**: [descripción]
2. **[Regla 2]**: [descripción]
3. **[Regla 3]**: [descripción]

## Arquitectura y Componentes

## Árbol de Archivos

### Archivos a Crear
```
src/
├── app/
│   └── [ruta]/
│       └── page.tsx                   # Página principal
├── components/
│   └── [dominio]/
│       ├── [ComponentePrincipal].tsx   # Componente principal
│       └── [ComponenteSecundario].tsx  # Componente secundario
├── hooks/
│   └── [useNombreHook].ts             # Custom hook
├── services/
│   ├── [NombreService].ts             # Servicio de API
│   └── schemas/
│       └── [nombre].ts                # Esquema Zod
├── types/
│   └── [nombre].ts                    # Tipos TypeScript
└── constants/
    └── [nombre].ts                    # Constantes (si aplica)
```

### Archivos a Modificar
```
src/
├── config/
│   ├── featureFlags.ts                # Agregar feature flag
│   └── backofficeNav.ts               # Agregar entrada de navegación
├── middleware.ts                       # Agregar regla de acceso si aplica
└── services/
    └── [ServicioExistente].ts          # Agregar métodos si aplica
```

### Archivos de Prueba
```
src/
├── hooks/
│   └── __tests__/
│       └── [useNombreHook].test.ts    # Test del hook
├── services/
│   └── __tests__/
│       └── [NombreService].test.ts    # Test del servicio
├── utils/
│   └── __tests__/
│       └── [nombre].test.ts           # Test de utils (si aplica)
└── mocks/
    ├── data/
    │   └── [nombre].ts                # Datos mock
    └── templates/
        └── [nombre].ts                # Templates mock
```

## Arquitectura y Componentes

### 1. Presentation Layer
#### Página
- `[NombrePage]` (nueva/existente)
  - Ruta: `app/[ruta]/page.tsx`
  - Tipo: Server Component / Client Component
  - Compone: [lista de componentes]

#### Componentes
- `[ComponentePrincipal]` (nuevo)
  - Props: [campos principales]
  - Responsabilidades: [descripción]
- `[ComponenteSecundario]` (nuevo/existente)
  - Props: [campos principales]
  - Responsabilidades: [descripción]

### 2. UI Logic Layer
#### Hooks
- `[useNombreHook]` (nuevo)
  - Estado: [estados que maneja]
  - Acciones: [funciones que expone]
  - Servicios que consume: [lista de servicios]

### 3. Service Layer
#### Servicios
- `[NombreService]` (nuevo/existente)
  - Métodos: [lista de métodos con endpoints]
  - Schemas: [esquemas Zod asociados]

### 4. Domain Layer
#### Tipos
- `[NombreType]` (interface/type)
  - Campos: [lista de campos principales]

## Paso a Paso - Tareas de Ejecución

### Fase 1: Domain & Types (Fundamento)

#### 1.1 Definir Tipos
- [ ] Crear/extender interfaces en `types/[nombre].ts`
  - Definir campos principales
  - Asegurar tipado estricto sin `any`
- [ ] Crear constantes en `constants/[nombre].ts` (si aplica)
  - Valores de negocio necesarios

#### 1.2 Crear Esquemas de Validación
- [ ] Crear esquema Zod en `services/schemas/[nombre].ts`
  - Validación de formulario
  - Validación de respuesta API (si aplica)

### Fase 2: Service Layer (Comunicación API)

#### 2.1 Implementar Servicio
- [ ] Crear/extender `services/[NombreService].ts`
  - Usar HTTP client de `lib/http.ts`
  - Implementar métodos para cada endpoint
  - Tipar request y response correctamente
- [ ] Crear datos mock en `mocks/data/[nombre].ts`
  - Mock de respuestas del backend para desarrollo

### Fase 3: UI Logic (Hooks)

#### 3.1 Implementar Custom Hook
- [ ] Crear `hooks/[useNombreHook].ts`
  - Gestionar estado con useState/useReducer
  - Consumir servicios necesarios
  - Exponer estado y acciones al componente
  - Manejar loading, error y success states
- [ ] Integrar con React Hook Form (si hay formulario)
  - Conectar esquema Zod como resolver

### Fase 4: Presentation (Componentes y Páginas)

#### 4.1 Crear Componentes
- [ ] Crear `components/[dominio]/[ComponentePrincipal].tsx`
  - Definir Props interface
  - Implementar UI con MUI
  - Consumir hook para estado y acciones
  - Implementar estados de loading/error/empty
- [ ] Crear `components/[dominio]/[ComponenteSecundario].tsx` (si aplica)
  - Componente presentacional puro

#### 4.2 Crear Página
- [ ] Crear `app/[ruta]/page.tsx`
  - Componer componentes
  - Server Component si no necesita interactividad
  - Metadata para SEO si es página pública

### Fase 5: Configuración e Integración

#### 5.1 Feature Flags y Navegación
- [ ] Agregar feature flag en `config/featureFlags.ts`
- [ ] Agregar entrada en `config/backofficeNav.ts` (si es admin)
- [ ] Actualizar `middleware.ts` si requiere protección de ruta

#### 5.2 Permisos
- [ ] Configurar permisos en `lib/permissions.ts` (si aplica)
- [ ] Validar acceso por rol en el hook o middleware

### Fase 6: Testing

#### 6.1 Tests Unitarios
- [ ] Crear `services/__tests__/[NombreService].test.ts`
  - Mockear HTTP client
  - Testear cada método del servicio
  - Testear manejo de errores
- [ ] Crear `hooks/__tests__/[useNombreHook].test.ts`
  - Mockear servicios
  - Testear estados y transiciones
  - Testear acciones del hook
- [ ] Crear tests de utils si aplica

#### 6.2 Validación Manual
- [ ] Probar con usuario autenticado (rol correcto)
- [ ] Probar con usuario sin permisos
- [ ] Probar estados de loading y error
- [ ] Probar responsive (móvil + desktop)
- [ ] Probar con feature flag activado/desactivado

## Casos de Uso a Manejar

### Happy Paths
1. ✅ [Descripción de caso exitoso 1]
2. ✅ [Descripción de caso exitoso 2]
3. ✅ [Descripción de caso exitoso 3]

### Error Cases
1. ❌ [Descripción de caso de error 1] (UI feedback)
2. ❌ [Descripción de caso de error 2] (UI feedback)
3. ❌ [Descripción de caso de error 3] (UI feedback)

## Consideraciones Técnicas

### Seguridad
- [Consideración de seguridad 1]
- [Consideración de seguridad 2]

### Performance
- [Consideración de performance 1]
- [Consideración de performance 2]

### Accesibilidad
- [Consideración de a11y 1]
- [Consideración de a11y 2]

### Validaciones
- [campo]: [descripción de validación Zod]
- [campo]: [descripción de validación Zod]

## Notas de Implementación
- [Nota importante 1]
- [Nota importante 2]
- [Nota importante 3]

## Bloques de Código Esenciales

### Custom Hook Principal
```typescript
export function [useNombreHook]() {
  const [data, setData] = useState<[TIPO] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async ([PARAMS]) => {
    setLoading(true);
    setError(null);
    try {
      const result = await [NombreService].[método]([PARAMS]);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, fetchData };
}
```

### Servicio
```typescript
export async function [método]([PARAMS]): Promise<[TIPO_RETORNO]> {
  const response = await http.[METHOD]<[TIPO_RETORNO]>('[ENDPOINT]', [BODY]);
  return response;
}
```

### Componente Principal
```typescript
interface [Componente]Props {
  [PROP_1]: [TIPO_1];
  [PROP_2]: [TIPO_2];
}

export function [Componente]({ [PROP_1], [PROP_2] }: [Componente]Props) {
  const { data, loading, error, fetchData } = [useNombreHook]();

  useEffect(() => {
    fetchData([PARAMS]);
  }, [[DEPS]]);

  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      {/* UI Implementation */}
    </Box>
  );
}
```

## Lista Detallada de Tareas

### Fase 1: Domain & Types
1. [ ] Crear/extender tipos TypeScript en `types/`
2. [ ] Definir constantes de negocio en `constants/` (si aplica)
3. [ ] Crear esquemas Zod en `services/schemas/`

### Fase 2: Service Layer
4. [ ] Crear/extender servicio en `services/`
5. [ ] Implementar métodos HTTP (GET, POST, PUT, DELETE)
6. [ ] Crear datos mock en `mocks/`

### Fase 3: UI Logic
7. [ ] Crear custom hook en `hooks/`
8. [ ] Implementar gestión de estado (loading, error, data)
9. [ ] Integrar React Hook Form + Zod (si aplica)

### Fase 4: Presentation
10. [ ] Crear componentes en `components/[dominio]/`
11. [ ] Implementar UI con MUI
12. [ ] Crear página en `app/[ruta]/page.tsx`
13. [ ] Implementar estados de loading, error, empty

### Fase 5: Configuration
14. [ ] Configurar feature flag
15. [ ] Agregar navegación backoffice (si aplica)
16. [ ] Configurar middleware y permisos

### Fase 6: Testing
17. [ ] Tests unitarios de servicios
18. [ ] Tests unitarios de hooks
19. [ ] Tests unitarios de utils (si aplica)
20. [ ] Validación manual completa

### Fase 7: Documentation & Cleanup
21. [ ] Revisar code style y convenciones
22. [ ] Eliminar código no usado
23. [ ] Verificar que no haya `any` o warnings
24. [ ] Ejecutar todos los tests existentes
25. [ ] Probar flujo completo end-to-end
