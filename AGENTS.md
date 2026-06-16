# Mood Map — Project Context

Read the exact versioned Expo docs at https://docs.expo.dev/versions/v54.0.0/ before writing any code.

## What this app is

A React Native Expo app where users log a daily mood (Good or Bad). Those moods are visualized on a world map as fluid, organic heatmap blobs that aggregate by zoom level. Location privacy is preserved by fuzzing coordinates 1.5–4 km before storage.

## Tech Stack

- **Expo SDK 54** + **Expo Router v4** (file-based routing, tabs)
- **React Native 0.81**, React 19, TypeScript strict mode
- **`@maplibre/maplibre-react-native`** — map rendering + heatmap layers (Phase 2+)
- **OpenFreeMap** tiles — free, no API key, monotone/gray style
- **`h3-js`** — hexagonal spatial indexing for zoom-based aggregation (Phase 3+)
- **`expo-location`** — GPS
- **`expo-crypto`** — anonymous device ID + UUID generation
- **`@react-native-async-storage/async-storage`** — local mood entry storage
- **Supabase** — deferred to Phase 6 (not installed yet)

## Folder Structure

```
app/
  _layout.tsx          Root stack layout
  (tabs)/
    _layout.tsx        Tab bar
    index.tsx          Mood picker screen
    map.tsx            Map screen
components/
  MoodPicker.tsx       Good/Bad card UI
  EmotionMap.tsx       MapLibre map (Phase 2+)
  HeatmapLayer.tsx     Heatmap blob layers (Phase 3+)
hooks/
  useLocation.ts       expo-location wrapper
  useDailyMood.ts      Submit mood + enforce daily limit
lib/
  privacy.ts           Fuzzes lat/lng by 1.5–4 km random offset
  storage.ts           AsyncStorage helpers (device ID, entries, daily limit)
  h3Utils.ts           Zoom→H3 resolution map + clustering (Phase 3+)
  mockData.ts          Seeded global mood entries for map testing (Phase 3+)
constants/
  theme.ts             Colors, spacing, border radius
```

## Key Conventions

- Path alias `@/` maps to the project root (e.g. `@/lib/storage`)
- All mood data stored as `MoodEntry` (see `lib/storage.ts`)
- Only fuzzed coordinates are ever stored — raw GPS never persists
- Dark theme throughout (`Colors.background = '#0F0F0F'`)
- Good mood color: `#2DD4BF` (teal), Bad mood color: `#F87171` (coral)

## Build Phases

| Phase | Status | Goal |
|-------|--------|------|
| 1 | ✅ Done | Mood Picker — Good/Bad UI, location fuzzing, AsyncStorage, daily limit |
| 2 | ✅ Done | Map Shell — MapLibre with gray tiles, centered on user, single-screen + bottom sheet |
| 3 | ✅ Done | Blob Visualization — mock data, grid clustering, circle layers with color mixing |
| 4 | Pending | Zoom Aggregation — cell size changes on zoom snap |
| 5 | Pending | Polish — metaball blob merging (SVG overlay), animations, edge cases |
| 6 | Pending | Supabase — real DB, multi-device sync |

## Current Visualization Approach

- Single `GeoJSONSource` (`mood-source`) + single `circle` Layer (`mood-layer`) in MapLibre
- Each cluster feature has: `weight` (total count → circle radius) and `score` (goodCount/total → color)
- Color: score < 0.35 = red `#FF1744`, score ~0.5 = orange `#FFAB00`, score > 0.65 = green `#00E676`
- Grid clustering in `lib/h3Utils.ts` using lat/lng degree cells (no external library)
- Zoom → cell size: zoom 0-3=10°, 4-5=5°, 6-7=2°, 8-9=1°, 10-11=0.5°, 12-13=0.2°, 14-15=0.1°, 16+=0.05°
- Cluster centroid = average position of all entries in cell (stable across zoom changes)
- **Known next bug**: `Exception in onDidFinishLoadingStyle` — likely a source/layer timing issue in MapLibre

## Key Components

- `components/HeatmapLayer.tsx` — actually renders circle layer (badly named, rename in Phase 5)
- `components/EmotionMap.tsx` — MapLibre Map + Camera + HeatmapLayer
- `components/MoodSheet.tsx` — white glass bottom sheet, slides up/down
- `components/MoodBadge.tsx` — small dismissable pill after mood submission
- `lib/h3Utils.ts` — pure JS grid clustering, no external spatial library
- `lib/mockData.ts` — 42 entries, all in Indonesia + SE Asia (Jakarta, Bandung, Surabaya, Bali, Medan, Makassar, Singapore, KL, Bangkok, HCMC, Manila)
- `lib/privacy.ts` — fuzzes location 1.5–4 km random bearing
- `lib/storage.ts` — AsyncStorage: device ID, MoodEntry[], daily limit

## Phase 5 Planned Features (Metaball Blobs)

To achieve smooth blob merging (like reference images), need:
1. Install `react-native-svg` (requires `expo run:android` rebuild)
2. Get screen coordinates via `mapRef.current?.project([lng, lat])`
3. SVG overlay with `feGaussianBlur` + `feColorMatrix threshold` filter = metaball effect
4. Re-project on every map move (`onRegionIsChanging`)
