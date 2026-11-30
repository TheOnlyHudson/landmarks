/**
 * Look at one model in the website's 3D viewer, without building the site.
 *
 *   bun run viewer [id|model.glb] [--bearing <deg>] [--port <n>] [--no-open]
 *
 * Serves `web/viewer.html` on this computer only and opens it in the
 * browser, with both LODs when the model has them. An id is looked up in the
 * catalog, as a landmark or a model, and drawn turned and scaled as it is
 * placed. An id that isn't in the catalog yet (a file in models/), or a .glb
 * path, is drawn as authored unless --bearing is given. With no model, the
 * page opens empty, to drop files onto.
 *
 * Models are read again on every request: reload the page after running a
 * generator. Restart the command after changing anything in web/.
 *
 * Not `bun tools/view.ts`, which renders a still image to match a photo. The
 * script can't be called `view`: Bun would run `preview` first, as its
 * pre-script.
 */
import { existsSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { readCatalog } from '../src/catalog-files'

const ROOT = join(import.meta.dir, '..')
const args = process.argv.slice(2)
const fail = (text: string): never => {
  console.error(text)
  process.exit(1)
}
const option = (name: string) => {
  const at = args.indexOf(name)
  if (at < 0) return undefined
  const [, value] = args.splice(at, 2)
  const n = Number(value)
  return value && Number.isFinite(n) ? n : fail(`${name} needs a number`)
}
const bearingArg = option('--bearing')
const port = option('--port')
const noOpen = args.includes('--no-open')
const [what, ...extra] = args.filter((a) => a !== '--no-open')
if (extra.length || what?.startsWith('-')) fail('usage: bun run viewer [id|model.glb] [--bearing <deg>] [--port <n>] [--no-open]')

const served = new Map<string, string>()
const query = new URLSearchParams()
if (what) {
  let file = resolve(what)
  let bearing = bearingArg ?? 0
  let scale = 1
  if (!what.endsWith('.glb')) {
    const catalog = readCatalog(ROOT)
    const placed = catalog.landmarks.find((l) => l.id === what) ?? catalog.landmarks.find((l) => l.model === what)
    const model = catalog.models.find((m) => m.id === (placed?.model ?? what))
    file = join(ROOT, model?.file ?? `models/${what}.glb`)
    bearing = bearingArg ?? placed?.bearing ?? 0
    scale = placed?.scale ?? 1
  }
  if (!existsSync(file)) fail(`no model at ${file}`)
  // Both LODs, whichever was named. They are looked for on each request, so one built later shows on reload.
  const low = file.replace(/(\.detail)?\.glb$/, '.glb')
  // Keyed as a request asks for them, with any spaces escaped.
  const address = (path: string) => `models/${encodeURIComponent(basename(path))}`
  for (const path of [low, low.replace(/\.glb$/, '.detail.glb')]) served.set(`/${address(path)}`, path)
  query.set('model', address(file))
  if (bearing) query.set('bearing', String(bearing))
  if (scale !== 1) query.set('scale', String(scale))
}

const bundle = await Bun.build({
  entrypoints: [join(ROOT, 'web/viewer.ts')],
  target: 'browser',
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
})
if (!bundle.success) fail(bundle.logs.join('\n'))
const script = await bundle.outputs[0].text()
for (const file of ['viewer.html', 'style.css', 'favicon.svg']) served.set(`/${file}`, join(ROOT, 'web', file))

async function respond(request: Request): Promise<Response> {
  const { pathname } = new URL(request.url)
  const headers = { 'cache-control': 'no-store' }
  if (pathname === '/') return Response.redirect('/viewer.html')
  if (pathname === '/viewer.js') return new Response(script, { headers: { ...headers, 'content-type': 'text/javascript' } })
  const font = /^\/fonts\/((geist-(?:sans|mono))-latin-\d+-normal\.woff2)$/.exec(pathname)
  const path = font ? join(ROOT, 'node_modules/@fontsource', font[2], 'files', font[1]) : served.get(pathname)
  const file = path && Bun.file(path)
  return file && await file.exists() ? new Response(file, { headers }) : new Response('Not found', { status: 404 })
}
const serve = (port: number) => Bun.serve({ hostname: '127.0.0.1', port, fetch: respond })
const start = () => {
  if (port !== undefined) return serve(port)
  // The same port each time, when it is free, so the browser keeps the Day / Night choice.
  try { return serve(4174) } catch { return serve(0) }
}
const url = `http://127.0.0.1:${start().port}/viewer.html${query.size ? `?${query}` : ''}`
console.log(`${url}\nCtrl+C to stop`)
if (!noOpen) {
  const open = process.platform === 'darwin' ? ['open', url] : process.platform === 'win32' ? ['rundll32', 'url.dll,FileProtocolHandler', url] : ['xdg-open', url]
  // Without a browser to open, the address above is enough.
  try { Bun.spawn(open, { stdout: 'ignore', stderr: 'ignore' }) } catch {}
}
