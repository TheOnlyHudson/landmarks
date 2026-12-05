/** The website's map, as both the collection page and the standalone viewer draw it. */
import * as maplibregl from 'maplibre-gl'
import type { Asset } from '../src/release'
import { BridgeDecks } from './bridge-decks'
import { LandmarkModels, replacementIds } from './map-models'
import { addTerrain, isTerrainSource, themeTerrain } from './terrain-style'
import { applyMapTheme } from './theme'

/** OpenFreeMap's Positron, and the camera the site opens with. Add a container and a center. */
export const MAP_OPTIONS = {
  style: 'https://tiles.openfreemap.org/styles/positron',
  zoom: 16.5, pitch: 60, bearing: -25, maxZoom: 20,
  // Tilting past 70° brings the horizon, and the sky, into view (Parchment allows 85°).
  maxPitch: 80, canvasContextAttributes: { antialias: true }, attributionControl: false, renderWorldCopies: false,
} satisfies Partial<maplibregl.MapOptions>

/** Point MapLibre at its worker, published beside the page. */
export function setMapWorker(assetUrl: (path: string) => string) {
  maplibregl.setWorkerUrl(assetUrl(`maplibre-gl-worker.mjs?v=${maplibregl.getVersion()}`))
}

/** Report what the map could not load, until it has. */
export function watchMap(map: maplibregl.Map, show: (text: string, error?: { message: string }) => void) {
  // A failed terrain tile counts as loaded, so its message would clear at the next idle: it stays until terrain arrives again.
  let terrainFailed = false
  // Set while some bridges couldn't be raised; kept over the idle that clears tile messages.
  let deckMessage = ''
  const terrainMessage = 'Terrain tiles could not load, so the map is drawn flat here. Refresh to retry.'
  // Some ad blockers block everything under tiles.openfreemap.org/planet,
  // which leaves a blank map with no streets, water or labels.
  let basemapFailed = false
  const basemapMessage = 'Streets and labels could not load. If you use an ad blocker, allow tiles.openfreemap.org (this site has no ads) and refresh.'
  const status = () => basemapFailed ? basemapMessage : terrainFailed ? terrainMessage : ''
  map.on('error', event => {
    console.error(event.error)
    const sourceId = (event as { sourceId?: string }).sourceId
    terrainFailed ||= isTerrainSource(sourceId)
    basemapFailed ||= sourceId === 'openmaptiles' || /tiles\.openfreemap\.org\/planet/.test((event.error as { url?: string }).url ?? '')
    show(status() || 'Some map tiles could not load. You can still browse the collection and preview models.', event.error)
  })
  map.on('data', event => { if (terrainFailed && event.dataType === 'source' && 'tile' in event && isTerrainSource((event as { sourceId?: string }).sourceId)) terrainFailed = false })
  map.on('idle', () => { if (map.areTilesLoaded()) show(status() || deckMessage) })
  return {
    status,
    terrainFailed: () => terrainFailed,
    onDecks: (message: string) => { deckMessage = message; if (message) show(message) },
  }
}

/** Add the terrain, bridge decks, buildings and landmark models to a loaded map. */
export function addLandmarkLayers(map: maplibregl.Map, options: {
  assetUrl: (path: string) => string
  onSelect?: (asset: Asset) => void
  onError: (message: string) => void
  onDecks: (message: string) => void
  onVisible?: (assets: Asset[]) => void
}): { models: LandmarkModels; decks: BridgeDecks } {
  addTerrain(map)
  // Bridge decks from OpenFreeMap's bridge ways and the terrain; a shown landmark's own deck stands in for the ways it replaces.
  const decks = new BridgeDecks(options.onDecks)
  // Under the labels, so road names stay readable over the decks.
  map.addLayer(decks, map.getStyle().layers.find(layer => layer.type === 'symbol')?.id)
  const models: LandmarkModels = new LandmarkModels(options.assetUrl, options.onSelect ?? (() => {}), options.onError, visible => {
    options.onVisible?.(visible)
    decks.setReplaced(visible.flatMap(replacementIds), models.plans())
  })
  map.addLayer(models)
  return { models, decks }
}

/** Draw a map and its landmark layers for Day or Night. */
export function setMapNight(map: maplibregl.Map, { models, decks }: { models: LandmarkModels; decks: BridgeDecks }, dark: boolean) {
  applyMapTheme(map, dark)
  themeTerrain(map, dark)
  models.setNight(dark)
  decks.setNight(dark)
}
