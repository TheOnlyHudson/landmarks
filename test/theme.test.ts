import { expect, test } from 'bun:test'
import type { Map as LibreMap } from 'maplibre-gl'
import { HILLSHADE_LAYER, themeTerrain } from '../web/terrain-style'
import { applyMapTheme } from '../web/theme'

/** Records paint changes in order, over a ground, a road and the hillshade. */
function fakeMap() {
  const calls: [layer: string, key: string, value: unknown][] = []
  const layers = [
    { id: 'background', type: 'background', paint: { 'background-color': 'rgb(242,243,240)' } },
    { id: 'road', type: 'line', paint: { 'line-color': '#ffffff', 'line-width': 2 } },
    { id: HILLSHADE_LAYER, type: 'hillshade', paint: { 'hillshade-shadow-color': '#000000' } },
  ]
  const map = {
    getStyle: () => ({ layers }),
    getLayer: (id: string) => layers.find(layer => layer.id === id),
    setPaintProperty: (layer: string, key: string, value: unknown) => { calls.push([layer, key, value]) },
    setSky: () => {},
  } as unknown as LibreMap
  return { map, calls }
}

test('theme colours switch without a fade, which would leave the old colours on the terrain', () => {
  const { map, calls } = fakeMap()
  for (const dark of [true, false]) {
    calls.length = 0
    applyMapTheme(map, dark)
    themeTerrain(map, dark)
    const colors = calls.filter(([, key]) => key.endsWith('-color'))
    expect(new Set(colors.map(([layer]) => layer))).toEqual(new Set(['background', 'road', HILLSHADE_LAYER]))
    // MapLibre reads the fade when the colour changes, so it must be off by then.
    for (const color of colors) expect(calls[calls.indexOf(color) - 1]).toEqual([color[0], `${color[1]}-transition`, { duration: 0, delay: 0 }])
  }
  expect(calls).toContainEqual(['background', 'background-color', 'rgb(242,243,240)'])
})
