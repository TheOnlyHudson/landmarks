/** The standalone viewer: one model, from dropped files or `?model=<url>`. */
import '@google/model-viewer'
import type { ModelViewerElement } from '@google/model-viewer'
import { bakePlacement, glbBounds } from '../src/glb'
import { inspectGlb } from '../src/model-info'
import { hydrateIcons } from './icons'
import { lightPreview, nightGlb } from './night-model'
import { modelName, pairFiles, readModelLink } from './viewer-source'

type Lod = 'low' | 'detail'
type Level = { bytes: Uint8Array; stats: string; base?: string }

hydrateIcons()
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const viewer = $<ModelViewerElement>('viewer')
const fileInput = $<HTMLInputElement>('file')
const lodButtons = [...document.querySelectorAll<HTMLButtonElement>('#lod-control button')]
const START_ORBIT = viewer.cameraOrbit

let dark = document.documentElement.dataset.theme === 'dark'
let levels: Partial<Record<Lod, Level>> = {}
let lod: Lod = 'detail'
let objectUrl: string | undefined
// Only the newest file or link may draw; a slower, older one is dropped.
let request = 0

/** Read a model, turned and scaled as its placement is on the map, where its light comes from. */
function readLevel(file: Uint8Array, base?: string, placement = { bearing: 0, scale: 1 }): Level {
  const bytes = bakePlacement(file, placement)
  const { triangles } = inspectGlb(bytes)
  const height = glbBounds(bytes).height.toLocaleString(undefined, { maximumFractionDigits: 1 })
  // The file's own size, as the budget and the contact sheets count it.
  return { bytes, base, stats: `${triangles.toLocaleString()} triangles · ${Math.round(file.length / 1024).toLocaleString()} KB · ${height} m` }
}

const message = (err: unknown) => err instanceof Error ? err.message : String(err)

function fail(err: unknown) {
  $('model-status').textContent = ''
  $('notice').textContent = message(err)
  $('start').hidden = !!(levels.low ?? levels.detail)
}

/** Draw the chosen LOD and light. The camera stays put unless `reset`. */
function draw(reset = false) {
  const level = levels[lod]
  if (!level) return
  lodButtons.forEach(b => b.setAttribute('aria-checked', String(b.dataset.lod === lod)))
  $('stats').textContent = level.stats
  let bytes = level.bytes
  let night = dark
  if (dark) {
    try {
      bytes = nightGlb(bytes, level.base)
    } catch (err) {
      night = false
      $('notice').textContent = `Night lighting could not be drawn: ${message(err)}`
    }
  }
  if (reset) {
    viewer.cameraOrbit = START_ORBIT
    viewer.cameraTarget = 'auto auto auto'
    viewer.fieldOfView = 'auto'
  } else if (viewer.loaded) {
    viewer.cameraOrbit = viewer.getCameraOrbit().toString()
    viewer.cameraTarget = viewer.getCameraTarget().toString()
    viewer.fieldOfView = `${viewer.getFieldOfView()}deg`
  }
  lightPreview(viewer, night)
  $('model-status').textContent = 'Loading 3D model…'
  if (objectUrl) URL.revokeObjectURL(objectUrl)
  objectUrl = URL.createObjectURL(new Blob([bytes as BlobPart], { type: 'model/gltf-binary' }))
  viewer.src = objectUrl
}

function show(name: string, next: typeof levels) {
  levels = next
  lod = next.detail ? 'detail' : 'low'
  $('name').textContent = name
  document.title = `${name} — Landmarks model viewer`
  $('lod-control').hidden = !(next.low && next.detail)
  $('start').hidden = true
  $('hint').hidden = false
  draw(true)
}

async function openFiles(files: File[]) {
  const current = ++request
  $('notice').textContent = ''
  try {
    const { low, detail } = pairFiles(files)
    const read = async (file?: File) => {
      if (!file) return undefined
      try {
        return readLevel(new Uint8Array(await file.arrayBuffer()))
      } catch (err) {
        throw new Error(`${file.name} could not be read: ${message(err)}`)
      }
    }
    const next = { low: await read(low), detail: await read(detail) }
    if (current !== request) return
    // The address no longer says what is shown, so don't let it be shared.
    history.replaceState(null, '', location.pathname)
    show(modelName(files[0].name), next)
  } catch (err) {
    if (current === request) fail(err)
  }
}

async function openLink() {
  const current = ++request
  $('notice').textContent = ''
  try {
    const link = readModelLink(location.href)
    if (!link) return
    $('start').hidden = true
    $('model-status').textContent = 'Loading 3D model…'
    const read = async (url: string) => {
      const response = await fetch(url)
      if (response.status === 404) return undefined
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return readLevel(new Uint8Array(await response.arrayBuffer()), url, link)
    }
    const guessed = link.named === 'low' ? 'detail' : 'low'
    const [named, other] = await Promise.allSettled([read(link[link.named]), read(link[guessed])])
    if (current !== request) return
    if (named.status === 'rejected') throw new Error(`The model could not load: ${message(named.reason)}`)
    if (!named.value) throw new Error('The model could not load: there is no file at that link.')
    show(modelName(new URL(link[link.named]).pathname), {
      [link.named]: named.value,
      [guessed]: other.status === 'fulfilled' ? other.value : undefined,
    })
    // Most models have one LOD, so a missing file is normal; a failed one isn't.
    if (other.status === 'rejected') $('notice').textContent = `The ${guessed === 'low' ? 'Low' : 'High'} LOD could not load: ${message(other.reason)}`
  } catch (err) {
    if (current === request) fail(err)
  }
}

function updateAppearance() {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  $('theme-toggle').setAttribute('aria-checked', String(dark))
  $('theme-toggle').title = dark ? 'Night: switch to day mode' : 'Day: switch to night mode'
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#110f0c' : '#f9f8f6')
}
$('theme-toggle').addEventListener('click', () => {
  dark = !dark
  try { localStorage.setItem('landmarks-theme', dark ? 'dark' : 'light') } catch {}
  updateAppearance()
  $('notice').textContent = ''
  draw()
})
lodButtons.forEach(button => button.addEventListener('click', () => { lod = button.dataset.lod as Lod; draw() }))
viewer.addEventListener('load', () => { $('model-status').textContent = '' })
viewer.addEventListener('error', () => { $('model-status').textContent = 'The model could not be drawn.' })

$('open').addEventListener('click', () => fileInput.click())
fileInput.addEventListener('change', () => {
  const files = [...fileInput.files ?? []]
  // Cleared so that choosing the same file again, once it has changed, reopens it.
  fileInput.value = ''
  if (files.length) void openFiles(files)
})
document.addEventListener('dragover', event => { event.preventDefault(); document.body.classList.add('dropping') })
document.addEventListener('dragleave', event => { if (!event.relatedTarget) document.body.classList.remove('dropping') })
document.addEventListener('drop', event => {
  event.preventDefault()
  document.body.classList.remove('dropping')
  const files = [...event.dataTransfer?.files ?? []]
  if (files.length) void openFiles(files)
})
$('start').addEventListener('submit', event => {
  event.preventDefault()
  history.pushState(null, '', `?${new URLSearchParams({ model: $<HTMLInputElement>('url').value })}`)
  void openLink()
})
// Back and forward change the link without loading the page again.
addEventListener('popstate', () => location.reload())

updateAppearance()
void openLink()
