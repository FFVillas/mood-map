import React, { useState, useCallback } from 'react';
import { StyleSheet, View } from 'react-native';
import type { NativeSyntheticEvent } from 'react-native';
import {
  Map,
  Camera,
  type ViewStateChangeEvent,
  type InitialViewState,
} from '@maplibre/maplibre-react-native';
import { HeatmapLayer } from './HeatmapLayer';

const MAP_STYLE = 'https://tiles.openfreemap.org/styles/positron';

interface EmotionMapProps {
  initialLat?: number;
  initialLng?: number;
  onZoomChange?: (zoom: number) => void;
  moodData: GeoJSON.FeatureCollection;
}

export function EmotionMap({
  initialLat = 20,
  initialLng = 0,
  onZoomChange,
  moodData,
}: EmotionMapProps) {
  const [styleLoaded, setStyleLoaded] = useState(false);

  const initialViewState: InitialViewState = {
    center: [initialLng, initialLat],
    zoom: 4,
  };

  const handleRegionChange = (event: NativeSyntheticEvent<ViewStateChangeEvent>) => {
    onZoomChange?.(event.nativeEvent.zoom);
  };

  const handleStyleLoaded = useCallback(() => {
    setStyleLoaded(true);
  }, []);

  return (
    <View style={styles.container}>
      <Map
        style={styles.map}
        mapStyle={MAP_STYLE}
        attribution={false}
        logo={false}
        onRegionDidChange={handleRegionChange}
        onDidFinishLoadingStyle={handleStyleLoaded}
      >
        <Camera initialViewState={initialViewState} />

        {styleLoaded && <HeatmapLayer data={moodData} />}
      </Map>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
});
