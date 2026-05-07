import React from 'react';
import { Text, ViewStyle, TextStyle } from 'react-native';
import Animated, { ZoomIn, ZoomOut } from 'react-native-reanimated';

interface Props {
  label: string;
  color: string;
  textColor?: string;
  delay?: number;
  containerStyle?: ViewStyle;
  textStyle?: TextStyle;
}

export function AnimatedBadge({
  label,
  color,
  textColor = '#fff',
  delay = 0,
  containerStyle,
  textStyle,
}: Props) {
  return (
    <Animated.View
      entering={ZoomIn
        .delay(delay)
        .duration(350)
        .springify()
        .damping(12)
        .stiffness(150)
      }
      exiting={ZoomOut.duration(200)}
      style={[
        styles.badge,
        { backgroundColor: color },
        containerStyle,
      ]}
    >
      <Text style={[styles.text, { color: textColor }, textStyle]}>
        {label}
      </Text>
    </Animated.View>
  );
}

const styles: Record<string, ViewStyle | TextStyle> = {
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
  },
};
