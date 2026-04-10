import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Typography, Spacing, Radius } from '../../constants/theme';

interface BadgeProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
  small?: boolean;
}

export default function Badge({ label, selected = false, onPress, style, small = false }: BadgeProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.7}
      style={[
        styles.badge,
        selected ? styles.selected : styles.unselected,
        small && styles.small,
        style,
      ]}
    >
      <Text
        style={[
          styles.label,
          selected ? styles.labelSelected : styles.labelUnselected,
          small && styles.labelSmall,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    margin: Spacing.xxs,
  },
  selected: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  unselected: {
    backgroundColor: Colors.surface,
    borderColor: Colors.border,
  },
  small: {
    paddingVertical: Spacing.xxs + 1,
    paddingHorizontal: Spacing.xs,
  },
  label: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
  },
  labelSelected: { color: Colors.primary },
  labelUnselected: { color: Colors.textSecondary },
  labelSmall: { fontSize: Typography.xs },
});
