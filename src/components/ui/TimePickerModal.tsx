import React, { useState } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Colors, Typography, Spacing, Radius, Shadows } from '../../constants/theme';
import Button from './Button';

interface TimePickerModalProps {
  visible: boolean;
  value: string; // "HH:MM"
  onConfirm: (time: string) => void;
  onClose: () => void;
}

const HOURS = Array.from({ length: 24 }, (_, i) => i);
const MINUTES = [0, 15, 30, 45];

export default function TimePickerModal({ visible, value, onConfirm, onClose }: TimePickerModalProps) {
  const [hour, setHour] = useState(parseInt(value.split(':')[0], 10));
  const [minute, setMinute] = useState(parseInt(value.split(':')[1], 10));

  const formatHour = (h: number) => {
    const period = h < 12 ? '오전' : '오후';
    const display = h === 0 ? 12 : h > 12 ? h - 12 : h;
    return `${period} ${display}시`;
  };

  const handleConfirm = () => {
    const hh = String(hour).padStart(2, '0');
    const mm = String(minute).padStart(2, '0');
    onConfirm(`${hh}:${mm}`);
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <TouchableOpacity style={styles.backdrop} onPress={onClose} activeOpacity={1}>
        <TouchableOpacity activeOpacity={1} style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.title}>받을 시간 선택</Text>

          <View style={styles.pickerRow}>
            {/* Hour scroll */}
            <View style={styles.column}>
              <Text style={styles.columnLabel}>시간</Text>
              <ScrollView
                style={styles.scroll}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
              >
                {HOURS.map((h) => (
                  <TouchableOpacity
                    key={h}
                    onPress={() => setHour(h)}
                    style={[styles.item, h === hour && styles.itemSelected]}
                  >
                    <Text style={[styles.itemText, h === hour && styles.itemTextSelected]}>
                      {formatHour(h)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Minute scroll */}
            <View style={styles.column}>
              <Text style={styles.columnLabel}>분</Text>
              <ScrollView
                style={styles.scroll}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
              >
                {MINUTES.map((m) => (
                  <TouchableOpacity
                    key={m}
                    onPress={() => setMinute(m)}
                    style={[styles.item, m === minute && styles.itemSelected]}
                  >
                    <Text style={[styles.itemText, m === minute && styles.itemTextSelected]}>
                      {String(m).padStart(2, '0')}분
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>

          <Button
            label="확인"
            onPress={handleConfirm}
            fullWidth
            style={styles.confirmBtn}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: Colors.overlay,
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    padding: Spacing.xl,
    paddingBottom: Spacing.xxxl,
    ...Shadows.lg,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.border,
    alignSelf: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: Typography.lg,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  pickerRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  column: {
    flex: 1,
  },
  columnLabel: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xs,
  },
  scroll: {
    height: 180,
  },
  scrollContent: {
    paddingVertical: Spacing.xs,
  },
  item: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    marginVertical: 2,
  },
  itemSelected: {
    backgroundColor: Colors.primaryLight,
  },
  itemText: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    textAlign: 'center',
    fontWeight: Typography.regular,
  },
  itemTextSelected: {
    color: Colors.primary,
    fontWeight: Typography.semibold,
  },
  confirmBtn: {
    marginTop: Spacing.sm,
  },
});
