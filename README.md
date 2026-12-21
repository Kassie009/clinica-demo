# Clínica Dental Demo — Onvexa

Demo **Avanzado** del giro de clínicas dentales y médicas (San Luis Río Colorado, Sonora).
Frontend construido con **React + Vite + Tailwind CSS**; los datos son ficticios y persisten en `localStorage`.

> ⚠️ Sitio demostrativo de Onvexa — negocio ficticio con datos y precios de ejemplo.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## Qué incluye

**Sitio público (bilingüe ES/EN, interruptor visible)**
- Inicio (hero con foto), servicios con duración y precio desde, profesionales con foto
- Cómo funciona para pacientes de EE. UU., reseñas de ejemplo, seguros y formas de pago
- Contacto con mapa y horarios; aviso de privacidad; botón de WhatsApp en todo el sitio

**Flujo de citas (5 pasos)**
- Servicio → día y hora con huecos reales (según duración y agenda) → nombre y teléfono con aviso de privacidad → confirmación en pantalla → WhatsApp con mensaje ya escrito
- Si un hueco se ocupa durante el proceso, se ofrecen alternativas libres

**Tablero (`/tablero/login`)**
- Cuentas demo: `doctor@demo.mx` / `demo123` (ve ingresos y reportes) y `recepcion@demo.mx` / `demo123` (sin información económica)
- Agenda Día/Semana/Mes con resumen: citas de la semana, ingresos estimados del día y % de confirmadas
- Acciones por cita: confirmar, reprogramar, cancelar, completar y recordatorio por WhatsApp
- Pacientes con historial de visitas (sin notas clínicas), configuración de servicios y horarios
- Reportes marcados como versión Premier

## Stack

- React 19 + Vite 8
- Tailwind CSS 4 (@tailwindcss/vite)
- react-router-dom, lucide-react
- **SSG de páginas públicas**: `npm run build` prerendereiza `/`, `/agendar` y `/aviso-privacidad`
  a HTML estático (`scripts/ssg.mjs`), con título y descripción por ruta para SEO. El tablero
  queda como SPA detrás del login (no se indexa).

## Estado

- Alcance: demo de diciembre (núcleo + Avanzado). Premier (varios doctores, reportes, recordatorios automáticos) se construye después.
- Sin backend: los datos viven en `localStorage`; la integración con Supabase queda para el núcleo común.
