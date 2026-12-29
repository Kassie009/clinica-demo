# Opciones de arquitectura modular — discusión con el equipo

> Documento para acordar con el compañero de backend y Fernando. **No se implementa nada hasta que haya acuerdo.**
> Regla del documento de la propuesta: los tres giros comparten núcleo (esquema, roles, tablero, mensajes de WhatsApp) y todo cambio al motor se propone a los otros equipos antes de hacerlo.

## El problema a resolver

1. Las 3 versiones (Básico / Avanzado / Premier) son **el mismo núcleo con módulos activados**, no sistemas distintos.
2. Cada giro (clínicas, salones, restaurantes) reutiliza motor de citas/tablero/WhatsApp y cambia solo diseño, lenguaje y catálogo.
3. Al adaptar por cliente se activan/configuran módulos: "subir de versión = activar módulos, no reconstruir".

## Opción A — Feature flags por versión + módulos por carpeta (recomendada)

Un archivo central declara qué módulos están activos según la versión contratada. Cada módulo vive en su propia carpeta y sus rutas/componentes solo se cargan si su flag está en `true`.

```
src/
  config/version.js        ← flags: basic / avanzado / premier (por despliegue)
  features/
    citas-publico/         (Básico+)
    flujo-5-pasos/         (Avanzado+)
    agenda-semana-resumen/ (Avanzado+)
    multi-doctor/          (Premier)
    recordatorios-auto/    (Premier)
    reportes-export/       (Premier)
  core/                    ← motor de citas, agenda, WhatsApp, tablero base
```

```js
// config/version.js — un solo lugar para activar/desactivar
export const VERSION = import.meta.env.VITE_VERSION ?? 'avanzado'
export const features = {
  sitioBilingue:  VERSION !== 'basico',
  flujoCincoPasos: VERSION !== 'basico',
  multiDoctor:    VERSION === 'premier',
  recordatoriosAuto: VERSION === 'premier',
  reportes:       VERSION === 'premier',
}
```

- **Pros:** rápido de adoptar sobre el código actual (semanas); "la versión es el precio" se vuelve literal; cada giro es otro archivo de flags + tema; lazy loading de Premier mantiene el bundle liviano.
- **Contras:** no impone estructura de carpetas tan estricta; requiere disciplina para no mezclar lógica de un módulo en otro.
- **Esfuerzo:** bajo-medio. Ideal antes de las demos de enero.

## Opción B — Feature-Sliced Design (FSD) completo

Estándar comunitario en React para escalar por módulos: capas `app / pages / features / entities / shared`, con reglas de importación en una sola dirección (lo bajo no importa a lo alto).

- **Pros:** arquitectura documentada y probada; escalable a los tres giros y a desarrollos a medida; facilita onboarding.
- **Contras:** reorganiza todo el `src/` actual (el repo entero se toca); curva de aprendizaje; más overhead del necesario para una demo de un giro.
- **Esfuerzo:** medio-alto. Vale más después de las demos, si el equipo lo adopta como estándar de Onvexa para los tres giros.

## Opción C — Next.js App Router (lo que pide la propuesta original)

La propuesta original del documento dice "Stack: Next.js + Supabase". Next da App Router, Server Components, SSG/SSR por ruta y layouts anidados; los módulos serían segmentos de ruta + feature flags en `middleware`/config.

- **Pros:** alinea el stack con el documento; SEO y rendimiento de servidor de serie; la sección SSG que ya hicimos sería nativa.
- **Contras:** reescritura de routing y estructura (lo ya construido se migra, no se conserva tal cual); de nuevo toca el núcleo común de los tres giros.
- **Esfuerzo:** alto. Solo si la junta lo decide para todos los giros a la vez.

## Comparativa

| Criterio | A: Flags+módulos | B: FSD | C: Next.js |
|---|---|---|---|
| Se adopta sin romper lo actual | ✅ | ⚠️ reorganiza todo | ❌ migración |
| Velocidad para demos/enero | ✅ | ⚠️ | ❌ |
| Escala a 3 giros | ✅ | ✅✅ | ✅ |
| Premier on/off por cliente | ✅ literal | ✅ | ✅ |
| SEO | ✅ (SSG ya implementado) | ✅ | ✅✅ nativo |
| Curva para el equipo | baja | media | alta |
| Riesgo de divergencia entre giros | bajo | bajo | depende de migrar los 3 |

## Recomendación

**Ahora: Opción A** (flags + módulos por carpeta + lazy loading de Premier). **Después de las demos:** evaluar pasar a FSD (Opción B) como estándar de Onvexa, y **Opción C solo si** Fernando decide migrar el núcleo común a Next.js para los tres giros en bloque.

## Preguntas para el acuerdo con el compañero

1. ¿Los flags de versión los resuelve el **frontend** (bundle por cliente, `VITE_VERSION`) o el **backend** (Supabase devuelve módulos activos de la tabla `clinica`)? → propuesta: ambos, con el backend como fuente de verdad y el flag de build como optimización.
2. ¿Compartimos carpeta `core/` con salones/restaurantes como **paquete** (monorepo, p. ej. pnpm workspaces) o copiamos la plantilla por giro? → el documento sugiere "el mismo núcleo", el monorepo evita la divergencia.
3. ¿Nombramos los módulos igual que los RF del documento (RF-CL-xx) para que el SRS, el alcance vendido y el código usen el mismo vocabulario?
4. ¿Cuál es el corte exacto Básico/Avanzado/Premier que acordamos en flags? (tabla de la sección 2 de la propuesta como base).

> Nota: cualquier decisión de estas toca el núcleo común → según la regla de la propuesta, se propone a los tres equipos antes de implementar.
