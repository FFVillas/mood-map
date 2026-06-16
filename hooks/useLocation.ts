import { useState, useCallback } from 'react';
import * as Location from 'expo-location';

export type LocationState =
  | { status: 'idle' }
  | { status: 'requesting' }
  | { status: 'granted'; lat: number; lng: number }
  | { status: 'denied' }
  | { status: 'error'; message: string };

export function useLocation() {
  const [locationState, setLocationState] = useState<LocationState>({ status: 'idle' });

  const requestLocation = useCallback(async (): Promise<{ lat: number; lng: number } | null> => {
    setLocationState({ status: 'requesting' });

    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setLocationState({ status: 'denied' });
      return null;
    }

    try {
      const position = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const coords = {
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      };
      setLocationState({ status: 'granted', ...coords });
      return coords;
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Unknown error';
      setLocationState({ status: 'error', message });
      return null;
    }
  }, []);

  return { locationState, requestLocation };
}
