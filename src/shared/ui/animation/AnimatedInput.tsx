import { COLORS } from '@shared/config/theme';
import React, { forwardRef, useCallback, useRef } from 'react';
import {
  Text,
  TextInput,
  TextInputProps,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

const BORDER_WIDTH = 2;

interface InputProps extends TextInputProps {
  containerStyle?: ViewStyle;
  error?: boolean;
  errorText?: string;
  label?: string;
  labelStyle?: TextStyle;
  errorTextStyle?: TextStyle;
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export const AnimatedInput = forwardRef<TextInput, InputProps>(
  (
    {
      containerStyle,
      error = false,
      errorText,
      label,
      labelStyle,
      errorTextStyle,
      onFocus,
      onBlur,
      ...rest
    },
    ref,
  ) => {
    const progress = useSharedValue(0);
    const animRef = useRef<number>(-1);

    const animateTo = useCallback(
      (target: 0 | 1) => {
        if (animRef.current !== -1) {
          progress.cancelAnimation(animRef.current);
        }
        progress.value = withTiming(target, { duration: 200 }, () => {
          animRef.current = -1;
        });
      },
      [progress],
    );

    const handleFocus = useCallback(
      (e: Parameters<NonNullable<TextInputProps['onFocus']>>[0]) => {
        animateTo(1);
        onFocus?.(e);
      },
      [animateTo, onFocus],
    );

    const handleBlur = useCallback(
      (e: Parameters<NonNullable<TextInputProps['onBlur']>>[0]) => {
        animateTo(0);
        onBlur?.(e);
      },
      [animateTo, onBlur],
    );

    React.useEffect(() => {
      animateTo(error ? 1 : 0);
    }, [animateTo, error]);

    const borderStyle = useAnimatedStyle(() => {
      const borderColor = interpolateColor(
        progress.value,
        [0, 1],
        [COLORS.border, error ? COLORS.red : COLORS.navy],
      );

      return {
        backgroundColor: borderColor,
      };
    });

    return (
      <View style={containerStyle}>
        {label ? <Text style={[styles.label, labelStyle]}>{label}</Text> : null}
        <Animated.View style={[styles.borderWrapper, borderStyle]}>
          <AnimatedTextInput
            ref={ref}
            style={styles.input}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholderTextColor={COLORS.muted}
            {...rest}
          />
        </Animated.View>
        {errorText ? (
          <Text style={[styles.errorText, errorTextStyle]}>
            {errorText}
          </Text>
        ) : null}
      </View>
    );
  },
);

AnimatedInput.displayName = 'AnimatedInput';

interface AnimatedButtonProps extends TouchableOpacityProps {
  children: React.ReactNode;
  buttonStyle?: ViewStyle;
  disabled?: boolean;
}

export const AnimatedButton = forwardRef<TouchableOpacity, AnimatedButtonProps>(
  ({ children, buttonStyle, disabled = false, onPress, ...rest }, ref) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handlePressIn = useCallback(() => {
      if (!disabled) {
        scale.value = withTiming(0.96, { duration: 100 });
      }
    }, [scale, disabled]);

    const handlePressOut = useCallback(() => {
      scale.value = withTiming(1, { duration: 150 });
    }, [scale]);

    return (
      <TouchableOpacity
        ref={ref}
        style={buttonStyle}
        disabled={disabled}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        activeOpacity={1}
        {...rest}
      >
        <Animated.View style={animatedStyle}>{children}</Animated.View>
      </TouchableOpacity>
    );
  },
);

AnimatedButton.displayName = 'AnimatedButton';

const styles: Record<string, ViewStyle | TextStyle> = {
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: 6,
  },
  borderWrapper: {
    borderRadius: 8,
    padding: BORDER_WIDTH,
  },
  input: {
    backgroundColor: COLORS.surface,
    borderRadius: 8 - BORDER_WIDTH,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 15,
    color: COLORS.text,
  },
  errorText: {
    color: COLORS.red,
    fontSize: 12,
    marginTop: 4,
  },
};
