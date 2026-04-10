import React from 'react';
import { View, StyleSheet } from 'react-native';
import Badge from './Badge';
import { Spacing } from '../../constants/theme';

interface SelectableGridProps<T extends string> {
  items: T[];
  selected: T[];
  onToggle: (item: T) => void;
  maxSelect?: number;
}

export default function SelectableGrid<T extends string>({
  items,
  selected,
  onToggle,
  maxSelect,
}: SelectableGridProps<T>) {
  const handleToggle = (item: T) => {
    const isSelected = selected.includes(item);
    if (!isSelected && maxSelect && selected.length >= maxSelect) return;
    onToggle(item);
  };

  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <Badge
          key={item}
          label={item}
          selected={selected.includes(item)}
          onPress={() => handleToggle(item)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xxs,
  },
});
