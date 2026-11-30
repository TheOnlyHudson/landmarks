import type { Placement } from './glb'

const VIEWER = 'https://landmarks.barrelman.dev/viewer.html'
// A fork's commits are served under this repository too once it has a pull request.
const RAW = 'https://raw.githubusercontent.com/alexwohlbruck/landmarks'

/** The website viewer's address for a model file at a commit, placed as given. */
export function viewerLink(file: string, commit: string, { bearing, scale }: Placement = {}): string {
  const query = new URLSearchParams({ model: `${RAW}/${commit}/${file}` })
  if (bearing) query.set('bearing', String(bearing))
  if (scale !== undefined && scale !== 1) query.set('scale', String(scale))
  return `${VIEWER}?${query}`
}
