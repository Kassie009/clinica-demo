// Genera HTML estático (SSG) de las páginas públicas dentro de dist/:
//   dist/index.html, dist/agendar/index.html, dist/aviso-privacidad/index.html
// El cliente luego re-renderiza encima al cargar el JS; así el HTML llega
// completo (SEO y carga inicial). Uso: npm run build
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const { render } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-ssg.js')).href)

const template = readFileSync(resolve(root, 'dist/index.html'), 'utf8')

const routes = [
  { path: '/', file: 'index.html', title: null },
  {
    path: '/agendar',
    file: 'agendar/index.html',
    title: 'Agendar cita — Clínica Dental Demo',
    description: 'Agenda tu cita dental en línea en San Luis Río Colorado, Sonora. Elección de servicio, horarios reales y confirmación por WhatsApp.',
  },
  {
    path: '/aviso-privacidad',
    file: 'aviso-privacidad/index.html',
    title: 'Aviso de privacidad — Clínica Dental Demo',
    description: 'Aviso de privacidad de Clínica Dental Demo (sitio demostrativo de Onvexa).',
  },
]

for (const route of routes) {
  let html = template.replace('<div id="root"></div>', `<div id="root">${render(route.path)}</div>`)
  if (route.title) {
    html = html.replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`)
    html = html.replace(
      /(<meta name="description" content=").*?(")/,
      `$1${route.description}$2`,
    )
  }
  const out = resolve(root, 'dist', route.file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
  console.log(`SSG ✓ ${route.path} -> dist/${route.file}`)
}
