// Copies dist/index.html to every known route (and to 404.html) after `vite build`,
// so links like /apps/medically/privacy load on any static host without rewrite rules.
// Spanish pages (/es/...) get a copy with lang="es" and a Spanish description, so the
// first paint and link previews are already in Spanish.
// Routes come from public/apps.json; an app added later still works through 404.html.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const index = join(dist, 'index.html')
const catalog = JSON.parse(readFileSync(join(root, 'public', 'apps.json'), 'utf8'))

const routes = ['support', 'privacy']
for (const app of catalog.apps) {
  routes.push(`apps/${app.slug}`, `apps/${app.slug}/privacy`, `apps/${app.slug}/support`)
}

const english = readFileSync(index, 'utf8')
const replacements = [
  ['<html lang="en">', '<html lang="es">'],
  [
    'Privacy policies, support and screenshots for every GenarApps app.',
    'Políticas de privacidad, soporte y capturas de pantalla de todas las apps de GenarApps.',
  ],
  [
    'This site needs JavaScript to show the app catalog. For help, write to',
    'Este sitio necesita JavaScript para mostrar el catálogo de apps. Si necesitas ayuda, escribe a',
  ],
]
let spanish = english
for (const [from, to] of replacements) {
  if (!spanish.includes(from)) throw new Error(`spa-routes: index.html no longer contains "${from}"`)
  spanish = spanish.replaceAll(from, to)
}

for (const route of routes) {
  const target = join(dist, route, 'index.html')
  mkdirSync(dirname(target), { recursive: true })
  copyFileSync(index, target)
}
for (const route of ['es', ...routes.map((route) => `es/${route}`)]) {
  const target = join(dist, route, 'index.html')
  mkdirSync(dirname(target), { recursive: true })
  writeFileSync(target, spanish)
}
copyFileSync(index, join(dist, '404.html'))

console.log(`spa-routes: wrote ${routes.length} English and ${routes.length + 1} Spanish route pages, and 404.html`)
