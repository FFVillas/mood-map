const MIN_KM = 1.5;
const MAX_KM = 4.0;
const EARTH_RADIUS_KM = 6371;

/**
 * Offsets coordinates by a random distance (1.5–4 km) in a random direction.
 * The user's precise location is never stored — only the fuzzed result.
 */
export function fuzzLocation(lat: number, lng: number): { lat: number; lng: number } {
  const distanceKm = MIN_KM + Math.random() * (MAX_KM - MIN_KM);
  const bearingRad = Math.random() * 2 * Math.PI;

  const latRad = (lat * Math.PI) / 180;
  const lngRad = (lng * Math.PI) / 180;
  const d = distanceKm / EARTH_RADIUS_KM;

  const newLatRad = Math.asin(
    Math.sin(latRad) * Math.cos(d) +
    Math.cos(latRad) * Math.sin(d) * Math.cos(bearingRad)
  );

  const newLngRad =
    lngRad +
    Math.atan2(
      Math.sin(bearingRad) * Math.sin(d) * Math.cos(latRad),
      Math.cos(d) - Math.sin(latRad) * Math.sin(newLatRad)
    );

  return {
    lat: (newLatRad * 180) / Math.PI,
    lng: (newLngRad * 180) / Math.PI,
  };
}
