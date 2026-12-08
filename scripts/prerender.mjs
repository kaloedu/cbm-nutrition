// Inserta el HTML ya armado de la página dentro de dist/index.html.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, resolve } from 'node:path'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const htmlPath = resolve(root, 'dist/index.html')
const serverEntry = resolve(root, 'dist-server/entry-server.js')

const { render } = await import(pathToFileURL(serverEntry).href)
const appHtml = render()

const template = readFileSync(htmlPath, 'utf8')
if (!template.includes('<div id="root"></div>')) {
  throw new Error('No se encontró <div id="root"></div> en dist/index.html')
}
writeFileSync(htmlPath, template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`))
rmSync(resolve(root, 'dist-server'), { recursive: true, force: true })
console.log(`Prerender listo: ${appHtml.length} caracteres de HTML en dist/index.html`)
