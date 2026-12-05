/** What a placement says about where its model goes. Free of Node, as the browser reads placements too. */

export type OsmRef = { type: string; id: number; url: string }

/** "way/123" → Open Landmarks' { type, id, url }. */
export function osmRef(ref: string): OsmRef {
  const [type, id] = ref.split('/')
  return { type, id: Number(id), url: `https://www.openstreetmap.org/${type}/${id}` }
}

const round = (v: number) => Number(v.toFixed(7))

/** West, south, east and north of a model reaching `radius` metres from its anchor. */
export function placementBounds(lng: number, lat: number, radius: number): [number, number, number, number] {
  const dLat = radius / 111_320
  const dLng = radius / (111_320 * Math.cos((lat * Math.PI) / 180))
  return [round(lng - dLng), round(lat - dLat), round(lng + dLng), round(lat + dLat)]
}
