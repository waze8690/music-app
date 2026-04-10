import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Spacing, Radius, Shadows } from '../../constants/theme';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: keyof typeof Spacing | number;
  elevated?: boolean;
}

export default function Card({ children, style, padding = 'lg', elevated = false }: CardProps) {
  const paddingValue = typeof padding === 'number' ? padding : Spacing[padding];
  return (
    <View
      style={[
        styles.card,
        elevated ? Shadows.md : Shadows.sm,
        { padding: paddingValue },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.background,
    borderRadius: Radius.xl,
    borderWidth: 1,
    borderColor: Colors.borderLight,
  },
});
