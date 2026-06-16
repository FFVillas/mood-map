import React, { useRef, useEffect } from 'react';
import { Animated, Pressable, Text, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, Spacing, BorderRadius } from '@/constants/theme';
import type { MoodEntry } from '@/lib/storage';

interface MoodBadgeProps {
  entry: MoodEntry;
  visible: boolean;
  onDismiss: () => void;
}

export function MoodBadge({ entry, visible, onDismiss }: MoodBadgeProps) {
  const insets = useSafeAreaInsets();
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.spring(opacity, { toValue: 1, useNativeDriver: true, tension: 80, friction: 10 }),
        Animated.spring(translateY, { toValue: 0, useNativeDriver: true, tension: 80, friction: 10 }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
        Animated.timing(translateY, { toValue: 20, duration: 200, useNativeDriver: true }),
      ]).start();
    }
  }, [visible]);

  const isGood = entry.mood === 'good';
  const color = isGood ? Colors.good : Colors.bad;

  return (
    <Animated.View
      style={[
        styles.container,
        { bottom: insets.bottom + Spacing.lg },
        { opacity, transform: [{ translateY }] },
      ]}
      pointerEvents={visible ? 'box-none' : 'none'}
    >
      <View style={[styles.badge, { borderColor: color }]}>
        <Text style={styles.emoji}>{isGood ? '🌊' : '🌋'}</Text>
        <Text style={[styles.label, { color }]}>
          {isGood ? 'Good' : 'Bad'} today
        </Text>
        <Pressable onPress={onDismiss} style={styles.closeBtn} hitSlop={12}>
          <Text style={styles.closeIcon}>✕</Text>
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderWidth: 1.5,
    borderRadius: BorderRadius.full,
    paddingVertical: Spacing.sm,
    paddingLeft: Spacing.md,
    paddingRight: Spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  emoji: {
    fontSize: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  closeBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Spacing.xs,
  },
  closeIcon: {
    fontSize: 11,
    color: '#888',
    fontWeight: '600',
  },
});
