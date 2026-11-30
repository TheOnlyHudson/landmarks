/** The standalone viewer: one model, from dropped files or `?model=<url>`, alone or on the website's map. */
import * as maplibregl from 'maplibre-gl'
import '@google/model-viewer'
import type { ModelViewerElement } from '@google/model-viewer'
import type { CatalogLandmark } from '../src/catalog'
import { bakePlacement, glbBounds } from '../src/glb'
import { inspectGlb } from '../src/model-info'
import { osmRef, placementBounds } from '../src/placement'
import type { Asset } from '../src/release'
import { hydrateIcons } from './icons'
import { addLandmarkLayers, MAP_OPTIONS, setMapNight, setMapWorker, watchMap } from './landmark-map'
import { lightPreview, nightGlb } from './night-model'
import { modelName, pairFiles, readModelLink, readPlacement } from './viewer-source'

type Lod = 'low' | 'detail'
type Level = { bytes: Uint8Array; radius: number; stats: string; base?: string }
type Levels = Partial<Record<Lod, Level>>
/** A landmark, and where its commit keeps the outlines of the buildings it replaces. */
type Placed = { landmark: CatalogLandmark; footprints?: string }
type MapView = { map: maplibregl.Map; layers?: ReturnType<typeof addLandmarkLayers>; asset: Asset; urls: Partial<Record<Lod, string>> }

hydrateIcons()
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const viewer = $<ModelViewerElement>('viewer')
const fileInput = $<HTMLInputElement>('file')
const lodButtons = [...document.querySelectorAll<HTMLButtonElement>('#lod-control button')]
const viewButtons = [...document.querySelectorAll<HTMLButtonElement>('#view-control button')]
const START_ORBIT = viewer.cameraOrbit

let dark = document.documentElement.dataset.theme === 'dark'
let levels: Levels = {}
let placed: Placed | undefined
let view: 'model' | 'map' = 'model'
let mapView: MapView | undefined
// The model view's camera is set when a model is first drawn there, then left alone.
let framed = false
// What went wrong with the files, and with drawing them. Each is cleared on its own, so neither hides the other.
const notices = { files: '', drawing: '' }
let lod: Lod = 'detail'
let objectUrl: string | undefined
// Only the newest file or link may draw; a slower, older one is dropped.
let request = 0
setMapWorker(path => new URL(path, document.baseURI).href)

/** Read a model, turned and scaled as its placement is on the map, where its light comes from. */
function readLevel(file: Uint8Array, landmark?: CatalogLandmark, base?: string): Level {
  const bytes = bakePlacement(file, { bearing: landmark?.bearing, scale: landmark?.scale })
  const { triangles } = inspectGlb(bytes)
  const bounds = glbBounds(bytes)
  const height = bounds.height.toLocaleString(undefined, { maximumFractionDigits: 1 })
  // The file's own size, as the budget and the contact sheets count it.
  return { bytes, radius: bounds.radius, base, stats: `${triangles.toLocaleString()} triangles · ${Math.round(file.length / 1024).toLocaleString()} KB · ${height} m` }
}

function notify(kind: keyof typeof notices, text: string) {
  notices[kind] = text
  $('notice').textContent = Object.values(notices).filter(Boolean).join(' ')
}
const message = (err: unknown) => err instanceof Error ? err.message : String(err)

function fail(err: unknown) {
  $('model-status').textContent = ''
  notify('files', message(err))
  $('start').hidden = !!(levels.low ?? levels.detail)
}

/** Draw the chosen view, LOD and light. Each view's camera stays put. */
function draw() {
  const level = levels[lod]
  if (!level) return
  lodButtons.forEach(b => b.setAttribute('aria-checked', String(b.dataset.lod === lod)))
  viewButtons.forEach(b => b.setAttribute('aria-checked', String(b.dataset.view === view)))
  $('stats').textContent = level.stats
  viewer.hidden = view === 'map'
  $('map').hidden = view === 'model'
  $('hint').hidden = view === 'map'
  $('floor').hidden = true
  if (view === 'map') void drawMap()
  else drawModel(level)
}

function drawModel(level: Level) {
  let bytes = level.bytes
  let night = dark
  if (dark) {
    try {
      bytes = nightGlb(bytes, level.base)
    } catch (err) {
      night = false
      notify('drawing', `Night lighting could not be drawn: ${message(err)}`)
    }
  }
  if (!framed) {
    framed = true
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

/** The landmark as the map's code takes one, with the LOD it should draw as its only one. */
function mapAsset({ landmark: l }: Placed, replacementFootprint?: Asset['replacementFootprint']): Asset {
  const [osm = null, ...additionalOsm] = (l.replaces ?? []).map(osmRef)
  const radius = Math.max(levels.low?.radius ?? 0, levels.detail?.radius ?? 0)
  // Only what the map reads: the rest of a published asset describes its release.
  return {
    id: l.id, name: l.name, anchor: [l.lng, l.lat], elevation: l.elevation, minZoom: 0, osm, additionalOsm,
    bounds: placementBounds(l.lng, l.lat, radius), replacementFootprint,
  } as Asset
}

/** The outlines of the buildings the landmark replaces, at its commit. Without them the map uses the website's, if it has them. */
async function readFootprint({ landmark, footprints }: Placed): Promise<Asset['replacementFootprint']> {
  if (!footprints || !landmark.replaces?.length) return undefined
  const response = await fetch(footprints)
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const coordinates = (await response.json()).assets?.[landmark.id]
  return coordinates && { type: 'MultiPolygon', coordinates }
}

function closeMap() {
  if (!mapView) return
  const { map, layers, urls } = mapView
  mapView = undefined
  // The layers hold their own listeners, buildings and GPU memory.
  if (layers) for (const layer of [layers.models, layers.decks]) map.removeLayer(layer.id)
  map.remove()
  for (const url of Object.values(urls)) URL.revokeObjectURL(url)
}

/** Give the map the chosen LOD. The website picks it by zoom; here it can be checked at any zoom. */
function updateMap(current: MapView) {
  const level = levels[lod]
  if (!current.layers || !level) return
  const url = current.urls[lod] ??= URL.createObjectURL(new Blob([level.bytes as BlobPart], { type: 'model/gltf-binary' }))
  const asset = { ...current.asset, lods: { low: { url } } } as Asset
  current.layers.models.setAssets([asset], asset.id)
  setMapNight(current.map, current.layers, dark)
}

async function drawMap() {
  if (!placed) return
  if (mapView) {
    mapView.map.resize()
    updateMap(mapView)
    // Nothing may have changed, and then the map has no reason to draw and come to rest.
    mapView.map.triggerRepaint()
    return
  }
  $('model-status').textContent = 'Loading map…'
  let footprintMessage = ''
  const mapNotice = (text: string) => { if (mapView === current) notify('drawing', text || footprintMessage) }
  let current: MapView
  try {
    const map = new maplibregl.Map({ ...MAP_OPTIONS, container: 'map', center: [placed.landmark.lng, placed.landmark.lat] })
    current = mapView = { map, asset: mapAsset(placed), urls: {} }
  } catch {
    $('model-status').textContent = 'The map needs WebGL support.'
    return
  }
  const { map } = current
  map.addControl(new maplibregl.AttributionControl({ compact: true }))
  map.addControl(new maplibregl.NavigationControl({ showCompass: true, visualizePitch: true }), 'top-right')
  const footprint = readFootprint(placed).catch(err => {
    footprintMessage = `The outlines of the replaced buildings could not load, so some may show through the model: ${message(err)}`
    return undefined
  })
  const watch = watchMap(map, text => mapNotice(text))
  map.on('load', async () => {
    const replacementFootprint = await footprint
    if (mapView !== current) return
    mapNotice(watch.status())
    current.asset = mapAsset(placed!, replacementFootprint)
    current.layers = addLandmarkLayers(map, { assetUrl: url => url, onError: mapNotice, onDecks: watch.onDecks })
    if (view === 'map') $('model-status').textContent = ''
    updateMap(current)
    current.layers.models.focus(current.asset)
  })
  map.on('idle', () => {
    const floor = watch.terrainFailed() ? undefined : current.layers?.models.floor(current.asset.id)
    $('floor').hidden = view !== 'map' || floor === undefined
    if (floor === undefined) return
    const metres = (v: number) => `${v.toLocaleString(undefined, { maximumFractionDigits: 1 })} m`
    const elevation = current.asset.elevation ?? 0
    $('floor').textContent = `Floor (y = 0) at ${metres(floor)}: ${metres(floor - elevation)} from the terrain, ${metres(elevation)} elevation`
  })
}

function show(name: string, next: Levels, placement?: Placed, problems: string[] = []) {
  notify('files', problems.join(' '))
  notify('drawing', '')
  closeMap()
  levels = next
  placed = placement
  if (!placed) view = 'model'
  framed = false
  lod = next.detail ? 'detail' : 'low'
  $('name').textContent = placed?.landmark.name ?? name
  document.title = `${placed?.landmark.name ?? name} — Landmarks model viewer`
  $('lod-control').hidden = !(next.low && next.detail)
  $('view-control').hidden = false
  const mapButton = viewButtons.find(b => b.dataset.view === 'map')!
  mapButton.disabled = !placed
  mapButton.title = placed ? '' : 'The map needs the model\'s placement, catalog/landmarks/<id>.json'
  $('start').hidden = true
  draw()
}

async function openFiles(files: File[]) {
  const current = ++request
  notify('files', '')
  try {
    const { low, detail, placement } = pairFiles(files)
    const name = modelName((low ?? detail)!.name)
    const landmark = placement && readPlacement(JSON.parse(await placement.text()), name)
    const read = async (file?: File) => {
      if (!file) return undefined
      try {
        return readLevel(new Uint8Array(await file.arrayBuffer()), landmark)
      } catch (err) {
        throw new Error(`${file.name} could not be read: ${message(err)}`)
      }
    }
    const next = { low: await read(low), detail: await read(detail) }
    if (current !== request) return
    // The address no longer says what is shown, so don't let it be shared.
    history.replaceState(null, '', location.pathname)
    show(name, next, landmark && { landmark })
  } catch (err) {
    if (current === request) fail(err)
  }
}

async function openLink() {
  const current = ++request
  notify('files', '')
  try {
    const link = readModelLink(location.href)
    if (!link) return
    $('start').hidden = true
    $('model-status').textContent = 'Loading 3D model…'
    const get = async (url: string) => {
      const response = await fetch(url)
      if (response.status === 404) return undefined
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      return new Uint8Array(await response.arrayBuffer())
    }
    const name = modelName(new URL(link[link.named]).pathname)
    const getPlacement = async (): Promise<Placed | undefined> => {
      if (!link.placement) return undefined
      const { url, footprints, required } = link.placement
      const bytes = await get(url)
      if (!bytes && required) throw new Error('there is no such landmark beside the model.')
      return bytes && { landmark: readPlacement(JSON.parse(new TextDecoder().decode(bytes)), name), footprints }
    }
    const guessed = link.named === 'low' ? 'detail' : 'low'
    const [named, other, placement] = await Promise.allSettled([get(link[link.named]), get(link[guessed]), getPlacement()])
    if (current !== request) return
    if (named.status === 'rejected') throw new Error(`The model could not load: ${message(named.reason)}`)
    if (!named.value) throw new Error('The model could not load: there is no file at that link.')
    const placedAt = placement.status === 'fulfilled' ? placement.value : undefined
    const next: Levels = { [link.named]: readLevel(named.value, placedAt?.landmark, link[link.named]) }
    const problems: string[] = []
    if (placement.status === 'rejected') problems.push(`The placement could not load, so the model is drawn as authored: ${message(placement.reason)}`)
    // Most models have one LOD, so a missing file is normal; a failed one isn't.
    try {
      if (other.status === 'rejected') throw other.reason
      if (other.value) next[guessed] = readLevel(other.value, placedAt?.landmark, link[guessed])
    } catch (err) {
      problems.push(`The ${guessed === 'low' ? 'Low' : 'High'} LOD could not load: ${message(err)}`)
    }
    show(name, next, placedAt, problems)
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
  notify('drawing', '')
  draw()
})
lodButtons.forEach(button => button.addEventListener('click', () => { lod = button.dataset.lod as Lod; draw() }))
viewButtons.forEach(button => button.addEventListener('click', () => {
  view = button.dataset.view as typeof view
  $('model-status').textContent = ''
  draw()
}))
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
