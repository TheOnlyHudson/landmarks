import { expect, test } from 'bun:test'
import { viewerLink } from '../src/viewer-link'
import { modelName, pairFiles, readModelLink } from '../web/viewer-source'

const PAGE = 'https://landmarks.barrelman.dev/viewer.html'
const RAW = 'https://raw.githubusercontent.com/o/r/abc/models'
const read = (model: string, more = '') => readModelLink(`${PAGE}?model=${encodeURIComponent(model)}${more}`)

test('a link to either LOD finds the other by its name', () => {
  const urls = { low: `${RAW}/arch.glb`, detail: `${RAW}/arch.detail.glb`, bearing: 0, scale: 1 }
  expect(read(urls.low)).toEqual({ ...urls, named: 'low' })
  expect(read(urls.detail)).toEqual({ ...urls, named: 'detail' })
  expect(read(`${urls.low}?v=1`)?.detail).toBe(`${urls.detail}?v=1`)
  expect(readModelLink(PAGE)).toBeUndefined()
})
test('a GitHub file page is read as its raw file, whatever the branch is called', () => {
  for (const kind of ['blob', 'raw'])
    expect(read(`https://github.com/o/r/${kind}/landmarks/arch/models/arch.glb`)?.low)
      .toBe('https://raw.githubusercontent.com/o/r/landmarks/arch/models/arch.glb')
})
test('links are limited to web .glb files and usable placements', () => {
  for (const bad of ['javascript:alert(1)//a.glb', 'data:model/gltf-binary,a.glb', 'http://example.com/a.glb', 'https://example.com/a.gltf', 'https://'])
    expect(() => read(bad)).toThrow()
  for (const bad of ['&bearing=north', '&scale=0', '&scale=-1', '&scale=big']) expect(() => read(`${RAW}/arch.glb`, bad)).toThrow()
  expect(readModelLink('http://127.0.0.1:4174/viewer.html?model=models/arch.glb')?.low).toBe('http://127.0.0.1:4174/models/arch.glb')
})
test('a pull request link opens its model at that commit, as placed', () => {
  expect(readModelLink(viewerLink('models/arch.glb', 'abc', { bearing: -29.5, scale: 1.2 }))).toEqual({
    low: 'https://raw.githubusercontent.com/alexwohlbruck/landmarks/abc/models/arch.glb',
    detail: 'https://raw.githubusercontent.com/alexwohlbruck/landmarks/abc/models/arch.detail.glb',
    named: 'low', bearing: -29.5, scale: 1.2,
  })
  expect(viewerLink('models/arch.glb', 'abc', { bearing: 0, scale: 1 })).not.toMatch(/bearing|scale/)
})
test('dropped files are sorted into the LODs of one model', () => {
  const low = { name: 'arch.glb' }, detail = { name: 'arch.detail.glb' }
  expect(pairFiles([detail, low])).toEqual({ low, detail })
  expect(pairFiles([detail])).toEqual({ low: undefined, detail })
  for (const bad of [[], [{ name: 'arch.png' }], [low, { name: 'tower.glb' }], [low, { name: 'tower.detail.glb' }], [low, low]])
    expect(() => pairFiles(bad)).toThrow()
  expect(modelName('/a/models/arch.detail.glb')).toBe('arch')
})
