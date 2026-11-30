/** Where the standalone viewer's model comes from: a link, or dropped files. */

export type ModelLink = {
  /** The low LOD's URL, then the high one's. */
  low: string
  detail: string
  /** Which of the two the link named. The other is a guess from its name and may not exist. */
  named: 'low' | 'detail'
  bearing: number
  scale: number
}

const DETAIL = /\.detail\.glb$/i
const GLB = /\.glb$/i
const isLocal = (url: URL) => url.hostname === 'localhost' || url.hostname === '127.0.0.1'

/** A GitHub file page (`/blob/` or `/raw/`) as its raw file, which other sites may read. */
function rawUrl(url: URL): URL {
  const file = url.hostname === 'github.com' && /^\/([^/]+\/[^/]+)\/(?:blob|raw)\/(.+)$/.exec(url.pathname)
  return file ? new URL(`https://raw.githubusercontent.com/${file[1]}/${file[2]}`) : url
}

/** The model's name, without its folder, its extension or its LOD. */
export const modelName = (path: string) => path.split('/').pop()!.replace(DETAIL, '').replace(GLB, '')

/**
 * Read `?model=<url>&bearing=<deg>&scale=<n>`; undefined when no model is
 * given. `page` is the viewer's own URL, so a relative model works too.
 */
export function readModelLink(page: string): ModelLink | undefined {
  const params = new URL(page).searchParams
  const model = params.get('model')?.trim()
  if (!model) return undefined
  if (!URL.canParse(model, page)) throw new Error('That model link is not a valid URL.')
  const url = rawUrl(new URL(model, page))
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && (isLocal(url) || url.origin === new URL(page).origin)))
    throw new Error('A model link must start with https://.')
  if (!GLB.test(url.pathname)) throw new Error('A model link must lead to a .glb file.')
  const bearing = Number(params.get('bearing') ?? 0)
  const scale = Number(params.get('scale') ?? 1)
  if (!Number.isFinite(bearing)) throw new Error('The bearing must be a number of degrees.')
  if (!Number.isFinite(scale) || scale <= 0) throw new Error('The scale must be a number above 0.')
  const named = DETAIL.test(url.pathname) ? 'detail' : 'low'
  const other = new URL(url)
  other.pathname = named === 'detail' ? url.pathname.replace(DETAIL, '.glb') : url.pathname.replace(GLB, '.detail.glb')
  const [low, detail] = named === 'low' ? [url, other] : [other, url]
  return { low: low.href, detail: detail.href, named, bearing, scale }
}

/** Sort dropped files into one model's LODs. */
export function pairFiles<T extends { name: string }>(files: T[]): { low?: T; detail?: T } {
  if (!files.length || files.some(f => !GLB.test(f.name))) throw new Error('Choose .glb files.')
  const details = files.filter(f => DETAIL.test(f.name))
  const lows = files.filter(f => !DETAIL.test(f.name))
  if (details.length > 1 || lows.length > 1 || new Set(files.map(f => modelName(f.name))).size > 1)
    throw new Error('Choose one model at a time: <id>.glb, <id>.detail.glb, or both.')
  return { low: lows[0], detail: details[0] }
}
