import React, { useEffect, useRef } from 'react';
import {
  Animated,
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, BorderRadius } from '@/constants/theme';
import type { Mood } from '@/lib/storage';

const SHEET_HEIGHT = 300;

interface MoodSheetProps {
  visible: boolean;
  isSubmitting: boolean;
  error: string | null;
  onSelect: (mood: Mood) => void;
}

export function MoodSheet({ visible, isSubmitting, error, onSelect }: MoodSheetProps) {
  const insets = useSafeAreaInsets();
  const translateY = useRef(new Animated.Value(SHEET_HEIGHT + insets.bottom)).current;

  useEffect(() => {
    Animated.spring(translateY, {
      toValue: visible ? 0 : SHEET_HEIGHT + insets.bottom + 40,
      useNativeDriver: true,
      tension: 65,
      friction: 11,
    }).start();
  }, [visible, insets.bottom]);

  return (
    <Animated.View
      style={[
        styles.sheet,
        { paddingBottom: insets.bottom + Spacing.md },
        { transform: [{ translateY }] },
      ]}
    >
      <View style={styles.handle} />
      {isSubmitting ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={Colors.textSecondary} />
          <Text style={styles.loadingText}>finding your location…</Text>
        </View>
      ) : (
        <PickerState onSelect={onSelect} error={error} />
      )}
    </Animated.View>
  );
}

function PickerState({ onSelect, error }: { onSelect: (m: Mood) => void; error: string | null }) {
  return (
    <View style={styles.content}>
      <Text style={styles.title}>how are you feeling today?</Text>
      <View style={styles.cardsRow}>
        <MoodCard mood="good" emoji="🌊" label="Good" color={Colors.good} onPress={() => onSelect('good')} />
        <MoodCard mood="bad" emoji="🌋" label="Bad" color={Colors.bad} onPress={() => onSelect('bad')} />
      </View>
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

interface MoodCardProps {
  mood: Mood;
  emoji: string;
  label: string;
  color: string;
  onPress: () => void;
}

function MoodCard({ emoji, label, color, onPress }: MoodCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { borderColor: color },
        pressed && styles.cardPressed,
      ]}
    >
      <Text style={styles.cardEmoji}>{emoji}</Text>
      <Text style={[styles.cardLabel, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: SHEET_HEIGHT,
    backgroundColor: 'rgba(255,255,255,0.94)',
    borderTopLeftRadius: BorderRadius.lg,
    borderTopRightRadius: BorderRadius.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(0,0,0,0.1)',
    paddingTop: Spacing.sm,
    paddingHorizontal: Spacing.lg,
  },
  handle: {
    width: 36,
    height: 4,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(0,0,0,0.15)',
    alignSelf: 'center',
    marginBottom: Spacing.lg,
  },
  content: {
    flex: 1,
    gap: Spacing.lg,
  },
  title: {
    color: '#1a1a1a',
    fontSize: 17,
    fontWeight: '600',
    textAlign: 'center',
  },
  cardsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    flex: 1,
  },
  card: {
    flex: 1,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    backgroundColor: 'rgba(255,255,255,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  cardPressed: {
    opacity: 0.65,
    transform: [{ scale: 0.97 }],
  },
  cardEmoji: {
    fontSize: 44,
  },
  cardLabel: {
    fontSize: 17,
    fontWeight: '600',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  loadingText: {
    color: '#888',
    fontSize: 14,
    marginTop: Spacing.sm,
  },
  error: {
    color: Colors.bad,
    fontSize: 13,
    textAlign: 'center',
  },
});
