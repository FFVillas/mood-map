import React from 'react';
import { GeoJSONSource, Layer } from '@maplibre/maplibre-react-native';

// Color stops: score 0.0 = all bad (red) → 0.5 = equal (orange) → 1.0 = all good (green)
const COLOR_BAD    = '#FF1744';
const COLOR_MIXED  = '#FFAB00';
const COLOR_GOOD   = '#00E676';

// Stroke is slightly darker — we draw a slightly larger circle underneath
const STROKE_BAD   = '#C4002A';
const STROKE_MIXED = '#CC8800';
const STROKE_GOOD  = '#00A854';

interface MoodLayerProps {
  data: GeoJSON.FeatureCollection;
}

export function HeatmapLayer({ data }: MoodLayerProps) {
  // Data-driven color based on score (0 = bad, 0.5 = mixed, 1 = good)
  const colorExpr = [
    'interpolate', ['linear'], ['get', 'score'],
    0.0,  COLOR_BAD,
    0.35, COLOR_BAD,    // clearly bad (< 35% good)
    0.5,  COLOR_MIXED,  // roughly equal
    0.65, COLOR_GOOD,   // clearly good (> 65% good)
    1.0,  COLOR_GOOD,
  ];

  const strokeColorExpr = [
    'interpolate', ['linear'], ['get', 'score'],
    0.0,  STROKE_BAD,
    0.35, STROKE_BAD,
    0.5,  STROKE_MIXED,
    0.65, STROKE_GOOD,
    1.0,  STROKE_GOOD,
  ];

  // Radius scales with weight (entry count)
  const radiusExpr = [
    'interpolate', ['linear'], ['get', 'weight'],
    1, 16,
    5, 28,
    10, 42,
  ];

  const paint = {
    'circle-radius': radiusExpr,
    'circle-color': colorExpr,
    'circle-opacity': 0.82,
    'circle-stroke-color': strokeColorExpr,
    'circle-stroke-width': 2.5,
    'circle-stroke-opacity': 1,
    'circle-blur': 0,
  };

  return (
    <GeoJSONSource id="mood-source" data={data}>
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      <Layer id="mood-layer" type="circle" paint={paint as any} />
    </GeoJSONSource>
  );
}
