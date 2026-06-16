import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';

export type Mood = 'good' | 'bad';

export interface MoodEntry {
  id: string;
  mood: Mood;
  lat: number;
  lng: number;
  date: string;      // 'YYYY-MM-DD'
  createdAt: string; // ISO timestamp
}

const KEYS = {
  deviceId: 'mood_map:device_id',
  entries: 'mood_map:entries',
};

function todayString(): string {
  return new Date().toISOString().split('T')[0];
}

export async function getDeviceId(): Promise<string> {
  const existing = await AsyncStorage.getItem(KEYS.deviceId);
  if (existing) return existing;
  const id = Crypto.randomUUID();
  await AsyncStorage.setItem(KEYS.deviceId, id);
  return id;
}

export async function getAllEntries(): Promise<MoodEntry[]> {
  const raw = await AsyncStorage.getItem(KEYS.entries);
  if (!raw) return [];
  return JSON.parse(raw) as MoodEntry[];
}

export async function saveMoodEntry(entry: Omit<MoodEntry, 'id' | 'date' | 'createdAt'>): Promise<MoodEntry> {
  const entries = await getAllEntries();
  const newEntry: MoodEntry = {
    ...entry,
    id: Crypto.randomUUID(),
    date: todayString(),
    createdAt: new Date().toISOString(),
  };
  entries.push(newEntry);
  await AsyncStorage.setItem(KEYS.entries, JSON.stringify(entries));
  return newEntry;
}

export async function getTodayEntry(): Promise<MoodEntry | null> {
  const entries = await getAllEntries();
  const today = todayString();
  return entries.find((e) => e.date === today) ?? null;
}

export async function hasSubmittedToday(): Promise<boolean> {
  const entry = await getTodayEntry();
  return entry !== null;
}
