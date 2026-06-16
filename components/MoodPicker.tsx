import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Colors, Spacing, BorderRadius } from '@/constants/theme';
import type { Mood } from '@/lib/storage';

interface MoodCardProps {
  mood: Mood;
  label: string;
  emoji: string;
  color: string;
  onPress: () => void;
  disabled: boolean;
}

function MoodCard({ mood, label, emoji, color, onPress, disabled }: MoodCardProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.card,
        { borderColor: color },
        pressed && !disabled && styles.cardPressed,
        disabled && styles.cardDisabled,
      ]}
    >
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={[styles.label, { color }]}>{label}</Text>
    </Pressable>
  );
}

interface MoodPickerProps {
  onSelect: (mood: Mood) => void;
  isSubmitting: boolean;
  disabled: boolean;
}

export function MoodPicker({ onSelect, isSubmitting, disabled }: MoodPickerProps) {
  return (
    <View style={styles.container}>
      {isSubmitting ? (
        <ActivityIndicator size="large" color={Colors.textSecondary} />
      ) : (
        <View style={styles.cardsRow}>
          <MoodCard
            mood="good"
            label="Good"
            emoji="🌊"
            color={Colors.good}
            onPress={() => onSelect('good')}
            disabled={disabled}
          />
          <MoodCard
            mood="bad"
            label="Bad"
            emoji="🌋"
            color={Colors.bad}
            onPress={() => onSelect('bad')}
            disabled={disabled}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardsRow: {
    flexDirection: 'row',
    gap: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  card: {
    flex: 1,
    aspectRatio: 0.75,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    backgroundColor: Colors.surfaceRaised,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  cardPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.97 }],
  },
  cardDisabled: {
    opacity: 0.3,
  },
  emoji: {
    fontSize: 56,
  },
  label: {
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
});
