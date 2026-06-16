import React, { useState, useEffect, useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { EmotionMap } from '@/components/EmotionMap';
import { MoodSheet } from '@/components/MoodSheet';
import { MoodBadge } from '@/components/MoodBadge';
import { useDailyMood } from '@/hooks/useDailyMood';
import { useLocation } from '@/hooks/useLocation';
import { getAllEntries } from '@/lib/storage';
import { getMockEntries } from '@/lib/mockData';
import { clusterEntries, clustersToGeoJSON, zoomToCellDeg } from '@/lib/h3Utils';
import { Colors } from '@/constants/theme';
import type { MoodEntry } from '@/lib/storage';

const EMPTY_GEOJSON: GeoJSON.FeatureCollection = { type: 'FeatureCollection', features: [] };

export default function HomeScreen() {
  const { todayEntry, submitMood, submitState, loading } = useDailyMood();
  const { locationState } = useLocation();

  const [zoom, setZoom] = useState(4);
  const [badgeVisible, setBadgeVisible] = useState(false);
  const [userEntries, setUserEntries] = useState<MoodEntry[]>([]);

  // Load stored user entries on mount and whenever todayEntry changes
  useEffect(() => {
    getAllEntries().then(setUserEntries);
  }, [todayEntry]);

  // Show badge when mood is submitted
  useEffect(() => {
    if (todayEntry) setBadgeVisible(true);
  }, [todayEntry]);

  // Combine mock global data with the user's own entries
  const allEntries = useMemo(
    () => [...getMockEntries(), ...userEntries],
    [userEntries],
  );

  const moodData = useMemo(() => {
    const cellDeg = zoomToCellDeg(zoom);
    const clusters = clusterEntries(allEntries, cellDeg);
    return clustersToGeoJSON(clusters);
  }, [allEntries, zoom]);

  const isSubmitting = submitState.status === 'submitting';
  const error = submitState.status === 'error' ? submitState.message : null;

  // Default to Jakarta if location not yet granted
  const initialLat = locationState.status === 'granted' ? locationState.lat : -6.21;
  const initialLng = locationState.status === 'granted' ? locationState.lng : 106.85;

  return (
    <View style={styles.container}>
      <EmotionMap
        initialLat={initialLat}
        initialLng={initialLng}
        onZoomChange={setZoom}
        moodData={moodData}
      />

      <MoodSheet
        visible={!loading && todayEntry === null}
        isSubmitting={isSubmitting}
        error={error}
        onSelect={submitMood}
      />

      {todayEntry && (
        <MoodBadge
          entry={todayEntry}
          visible={badgeVisible}
          onDismiss={() => setBadgeVisible(false)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
});
