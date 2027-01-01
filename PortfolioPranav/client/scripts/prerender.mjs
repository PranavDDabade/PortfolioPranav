/**
 * Runs after `vite build`. Writes one complete HTML file per page, with its own title,
 * description and share tags, so the content is there before any JavaScript runs.
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const temp = path.join(root, 'node_modules', '.prerender')

await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/prerender.tsx', outDir: temp, emptyOutDir: true, copyPublicDir: false },
})

const { render } = await import(pathToFileURL(path.join(temp, 'prerender.js')).href)
const template = await fs.readFile(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--head-->') || !template.includes('<!--app-->')) {
  throw new Error('index.html must contain <!--head--> and <!--app-->')
}

const { files, sitemap } = render()
for (const { file, head, body } of files) {
  const target = path.join(dist, file)
  await fs.mkdir(path.dirname(target), { recursive: true })
  await fs.writeFile(target, template.replace('<!--head-->', () => head).replace('<!--app-->', () => body))
}
await fs.writeFile(path.join(dist, 'sitemap.xml'), sitemap)
await fs.rm(temp, { recursive: true, force: true })
console.log(`[prerender] Wrote ${files.length} pages and sitemap.xml`)
