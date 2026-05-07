import { COLORS } from '@shared/config/theme';
import React, { ReactNode } from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import Animated, { FadeInUp, FadeOutUp, Layout } from 'react-native-reanimated';

interface Props {
  children: ReactNode;
  index?: number;
  style?: ViewStyle;
}

const BASE_DELAY = 80;
const BASE_DURATION = 400;

export function AnimatedCard({ children, index = 0, style }: Props) {
  return (
    <Animated.View
      entering={FadeInUp
        .delay(index * BASE_DELAY)
        .duration(BASE_DURATION)
        .springify()
        .damping(18)
        .stiffness(120)
      }
      exiting={FadeOutUp.duration(200)}
      layout={Layout.springify().damping(15).stiffness(100)}
      style={[styles.card, style]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.navyDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
});
