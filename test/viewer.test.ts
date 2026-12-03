import { expect, test } from 'bun:test'
import { placementBounds } from '../src/placement'
import { viewerLink } from '../src/viewer-link'
import { modelName, pairFiles, readModelLink, readPlacement } from '../web/viewer-source'

const PAGE = 'https://landmarks.barrelman.dev/viewer.html'
const RAW = 'https://raw.githubusercontent.com/o/r/abc/models'
const read = (model: string, more = '') => readModelLink(`${PAGE}?model=${encodeURIComponent(model)}${more}`)

test('a link to either LOD finds the other, and the placement of its commit', () => {
  const urls = {
    low: `${RAW}/arch.glb`, detail: `${RAW}/arch.detail.glb`,
    placement: { url: 'https://raw.githubusercontent.com/o/r/abc/catalog/landmarks/arch.json', footprints: 'https://raw.githubusercontent.com/o/r/abc/web/replacement-footprints.json', required: false },
  }
  expect(read(urls.low)).toEqual({ ...urls, named: 'low' })
  expect(read(urls.detail)).toEqual({ ...urls, named: 'detail' })
  expect(read(`${urls.low}?v=1`)?.detail).toBe(`${urls.detail}?v=1`)
  expect(read('https://example.com/arch.glb')?.placement).toBeUndefined()
  expect(readModelLink(PAGE)).toBeUndefined()
})
test('a GitHub file page is read as its raw file, whatever the branch is called', () => {
  for (const kind of ['blob', 'raw'])
    expect(read(`https://github.com/o/r/${kind}/landmarks/arch/models/arch.glb`)?.low)
      .toBe('https://raw.githubusercontent.com/o/r/landmarks/arch/models/arch.glb')
})
test('links are limited to web .glb files and catalog ids', () => {
  for (const bad of ['javascript:alert(1)//a.glb', 'data:model/gltf-binary,a.glb', 'http://example.com/a.glb', 'https://example.com/a.gltf', 'https://'])
    expect(() => read(bad)).toThrow()
  for (const bad of ['../../x', 'Arch', '']) expect(() => read(`${RAW}/arch.glb`, `&landmark=${encodeURIComponent(bad)}`)).toThrow()
  expect(() => read('https://example.com/arch.glb', '&landmark=arch')).toThrow()
  expect(readModelLink('http://127.0.0.1:4174/viewer.html?model=models/arch.glb')?.low).toBe('http://127.0.0.1:4174/models/arch.glb')
})
test('a pull request link opens its model at that commit, as its landmark places it', () => {
  const root = 'https://raw.githubusercontent.com/alexwohlbruck/landmarks/abc'
  expect(readModelLink(viewerLink('models/arch.glb', 'abc', 'arch-east'))).toEqual({
    low: `${root}/models/arch.glb`, detail: `${root}/models/arch.detail.glb`, named: 'low',
    placement: { url: `${root}/catalog/landmarks/arch-east.json`, footprints: `${root}/web/replacement-footprints.json`, required: true },
  })
})
test('a placement must be whole, and for the model it places', () => {
  const entry = { id: 'arch-east', name: 'Arch', model: 'arch', lng: 9.9, lat: 53.5, bearing: -29.5, elevation: -15, replaces: ['way/1'] }
  expect(readPlacement(entry, 'arch')).toEqual(entry)
  expect(() => readPlacement(entry, 'tower')).toThrow('for the model "arch"')
  for (const bad of [null, [], { ...entry, lng: '9.9' }, { ...entry, lat: 91 }, { ...entry, elevation: '1' }, { ...entry, scale: 0 }, { ...entry, replaces: ['x'] }])
    expect(() => readPlacement(bad, 'arch')).toThrow()
})
test('a placement covers its model\'s reach, wider in degrees of longitude', () => {
  const [w, s, e, n] = placementBounds(10, 60, 111.32)
  expect([n - 60, 60 - s]).toEqual([expect.closeTo(0.001, 6), expect.closeTo(0.001, 6)])
  expect([e - 10, 10 - w]).toEqual([expect.closeTo(0.002, 6), expect.closeTo(0.002, 6)])
})
test('dropped files are sorted into the LODs of one model', () => {
  const low = { name: 'arch.glb' }, detail = { name: 'arch.detail.glb' }, placement = { name: 'arch-east.json' }
  expect(pairFiles([placement, detail, low])).toEqual({ low, detail, placement })
  expect(pairFiles([detail])).toEqual({ low: undefined, detail })
  for (const bad of [[], [placement], [low, placement, placement], [{ name: 'arch.png' }], [low, { name: 'tower.glb' }], [low, { name: 'tower.detail.glb' }], [low, low]])
    expect(() => pairFiles(bad)).toThrow()
  expect(modelName('/a/models/arch.detail.glb')).toBe('arch')
})
