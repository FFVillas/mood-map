import { useState, useEffect, useCallback } from 'react';
import { fuzzLocation } from '@/lib/privacy';
import { saveMoodEntry, getTodayEntry, type Mood, type MoodEntry } from '@/lib/storage';
import { useLocation } from './useLocation';

export type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; entry: MoodEntry }
  | { status: 'error'; message: string };

export function useDailyMood() {
  const [todayEntry, setTodayEntry] = useState<MoodEntry | null>(null);
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [loading, setLoading] = useState(true);
  const { locationState, requestLocation } = useLocation();

  useEffect(() => {
    getTodayEntry().then((entry) => {
      setTodayEntry(entry);
      setLoading(false);
    });
  }, []);

  const submitMood = useCallback(async (mood: Mood) => {
    if (todayEntry) return;
    setSubmitState({ status: 'submitting' });

    const coords = await requestLocation();
    if (!coords) {
      setSubmitState({
        status: 'error',
        message: 'Location permission is required to record your mood on the map.',
      });
      return;
    }

    const fuzzed = fuzzLocation(coords.lat, coords.lng);

    try {
      const entry = await saveMoodEntry({ mood, lat: fuzzed.lat, lng: fuzzed.lng });
      setTodayEntry(entry);
      setSubmitState({ status: 'success', entry });
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Failed to save mood';
      setSubmitState({ status: 'error', message });
    }
  }, [todayEntry, requestLocation]);

  return {
    todayEntry,
    submitMood,
    submitState,
    loading,
    locationState,
  };
}
