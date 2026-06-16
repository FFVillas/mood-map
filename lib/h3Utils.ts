import type { MoodEntry } from './storage';

// Zoom level → grid cell size in degrees
// Larger cell = more aggregation (zoomed out), smaller = more detail (zoomed in)
const ZOOM_TO_CELL_DEG: [number, number][] = [
  [0,  10],
  [4,  5],
  [6,  2],
  [8,  1],
  [10, 0.5],
  [12, 0.2],
  [14, 0.1],
  [16, 0.05],
];

export function zoomToCellDeg(zoom: number): number {
  let cellDeg = 10;
  for (const [minZoom, deg] of ZOOM_TO_CELL_DEG) {
    if (zoom >= minZoom) cellDeg = deg;
  }
  return cellDeg;
}

export interface ClusteredMood {
  lat: number;
  lng: number;
  goodCount: number;
  badCount: number;
  total: number;
}

/**
 * Groups mood entries into lat/lng grid cells.
 * Uses the average coordinate of all entries in the cell so the
 * cluster position stays stable as zoom changes (no teleporting).
 */
export function clusterEntries(entries: MoodEntry[], cellDeg: number): ClusteredMood[] {
  const cells = new Map<string, {
    good: number; bad: number;
    latSum: number; lngSum: number; count: number;
  }>();

  for (const entry of entries) {
    const cellLat = Math.floor(entry.lat / cellDeg);
    const cellLng = Math.floor(entry.lng / cellDeg);
    const key = `${cellLat}_${cellLng}`;

    const existing = cells.get(key) ?? { good: 0, bad: 0, latSum: 0, lngSum: 0, count: 0 };
    existing.latSum += entry.lat;
    existing.lngSum += entry.lng;
    existing.count += 1;
    if (entry.mood === 'good') existing.good += 1;
    else existing.bad += 1;
    cells.set(key, existing);
  }

  return Array.from(cells.values()).map((c) => ({
    lat: c.latSum / c.count,   // average position — stable across zoom levels
    lng: c.lngSum / c.count,
    goodCount: c.good,
    badCount: c.bad,
    total: c.good + c.bad,
  }));
}

/**
 * Converts clustered mood data into two GeoJSON FeatureCollections
 * (one for good, one for bad) for use with separate heatmap layers.
 */
/**
 * Returns a single GeoJSON with all clusters.
 * Each feature has:
 *   - weight: total count (drives circle size)
 *   - score: 0.0 (all bad) → 1.0 (all good), drives color interpolation
 */
export function clustersToGeoJSON(
  clusters: ClusteredMood[],
): GeoJSON.FeatureCollection {
  return {
    type: 'FeatureCollection',
    features: clusters.map((c) => ({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [c.lng, c.lat] },
      properties: {
        weight: c.total,
        score: c.total > 0 ? c.goodCount / c.total : 0.5,
      },
    })),
  };
}
