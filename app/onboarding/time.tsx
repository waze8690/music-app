import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Genre, Mood } from '../../src/types';
import { useApp } from '../../src/store/appStore';
import { scheduleReceiveNotification } from '../../src/utils/notifications';
import TimePickerModal from '../../src/components/ui/TimePickerModal';
import Button from '../../src/components/ui/Button';
import Card from '../../src/components/ui/Card';
import { Colors, Typography, Spacing, Radius } from '../../src/constants/theme';

const PRESET_TIMES = [
  { label: '아침 출근길', time: '08:00', icon: '☀️' },
  { label: '점심시간', time: '12:00', icon: '🍱' },
  { label: '퇴근길', time: '18:30', icon: '🚇' },
  { label: '저녁 여유', time: '20:00', icon: '🌙' },
  { label: '자기 전', time: '23:00', icon: '😴' },
];

function formatTime(t: string): string {
  const [h, m] = t.split(':').map(Number);
  const period = h < 12 ? '오전' : '오후';
  const hour = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${period} ${hour}:${String(m).padStart(2, '0')}`;
}

export default function OnboardingTimeScreen() {
  const router = useRouter();
  const { genres, moods, artists } = useLocalSearchParams<{
    genres?: string; moods?: string; artists?: string;
  }>();
  const { actions } = useApp();
  const [selectedTime, setSelectedTime] = useState('20:00');
  const [showPicker, setShowPicker] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleComplete = async () => {
    setLoading(true);
    try {
      const parsedGenres = (genres?.split(',').filter(Boolean) ?? []) as Genre[];
      const parsedMoods = (moods?.split(',').filter(Boolean) ?? []) as Mood[];
      const parsedArtists = artists?.split(',').filter(Boolean) ?? [];

      await actions.completeOnboarding({
        genres: parsedGenres,
        moods: parsedMoods,
        artists: parsedArtists,
        receiveTime: selectedTime,
      });

      await scheduleReceiveNotification(selectedTime);
      router.replace('/(tabs)/home');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <View style={styles.progress}>
          <View style={[styles.progressDot, styles.progressDotDone]} />
          <View style={[styles.progressDot, styles.progressDotDone]} />
          <View style={[styles.progressDot, styles.progressDotDone]} />
          <View style={[styles.progressDot, styles.progressDotActive]} />
        </View>

        <Text style={styles.stepLabel}>4 / 4</Text>
        <Text style={styles.title}>하루 중 언제{'\n'}음악을 받고 싶으세요?</Text>
        <Text style={styles.subtitle}>설정한 시간에 오늘의 한 곡이 도착해요</Text>

        {/* Preset options */}
        <View style={styles.presets}>
          {PRESET_TIMES.map((preset) => (
            <TouchableOpacity
              key={preset.time}
              style={[
                styles.presetItem,
                selectedTime === preset.time && styles.presetItemActive,
              ]}
              onPress={() => setSelectedTime(preset.time)}
              activeOpacity={0.7}
            >
              <Text style={styles.presetIcon}>{preset.icon}</Text>
              <View style={styles.presetText}>
                <Text style={[
                  styles.presetLabel,
                  selectedTime === preset.time && styles.presetLabelActive,
                ]}>
                  {preset.label}
                </Text>
                <Text style={[
                  styles.presetTime,
                  selectedTime === preset.time && styles.presetTimeActive,
                ]}>
                  {formatTime(preset.time)}
                </Text>
              </View>
              {selectedTime === preset.time && (
                <Ionicons name="checkmark-circle" size={22} color={Colors.primary} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Custom time button */}
        <TouchableOpacity
          style={styles.customTimeBtn}
          onPress={() => setShowPicker(true)}
          activeOpacity={0.7}
        >
          <Ionicons name="time-outline" size={18} color={Colors.primary} />
          <Text style={styles.customTimeBtnText}>직접 시간 설정하기</Text>
          <Text style={styles.customTimeValue}>{formatTime(selectedTime)}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Card style={styles.summaryCard} padding="md">
          <Text style={styles.summaryText}>
            매일 <Text style={styles.summaryHighlight}>{formatTime(selectedTime)}</Text>에{'\n'}오늘의 한 곡이 도착할 거예요 🎵
          </Text>
        </Card>
        <Button
          label="시작하기"
          onPress={handleComplete}
          fullWidth
          size="lg"
          loading={loading}
          style={styles.startBtn}
        />
      </View>

      <TimePickerModal
        visible={showPicker}
        value={selectedTime}
        onConfirm={(t) => { setSelectedTime(t); setShowPicker(false); }}
        onClose={() => setShowPicker(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl,
  },
  progress: { flexDirection: 'row', gap: Spacing.xs, marginBottom: Spacing.xl },
  progressDot: { width: 24, height: 4, borderRadius: 2, backgroundColor: Colors.borderLight },
  progressDotDone: { backgroundColor: Colors.primaryLight },
  progressDotActive: { backgroundColor: Colors.primary, width: 40 },
  stepLabel: {
    fontSize: Typography.sm,
    color: Colors.textTertiary,
    fontWeight: Typography.medium,
    marginBottom: Spacing.xs,
  },
  title: {
    fontSize: Typography.xxl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    lineHeight: Typography.xxl * 1.3,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  presets: {
    gap: Spacing.xs,
    marginBottom: Spacing.md,
  },
  presetItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    gap: Spacing.md,
  },
  presetItemActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primaryLight,
  },
  presetIcon: { fontSize: 20 },
  presetText: { flex: 1 },
  presetLabel: {
    fontSize: Typography.base,
    fontWeight: Typography.medium,
    color: Colors.textSecondary,
  },
  presetLabelActive: { color: Colors.primary },
  presetTime: { fontSize: Typography.sm, color: Colors.textTertiary, marginTop: 2 },
  presetTimeActive: { color: Colors.primaryDark },
  customTimeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.lg,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderStyle: 'dashed',
  },
  customTimeBtnText: {
    flex: 1,
    fontSize: Typography.base,
    color: Colors.primary,
    fontWeight: Typography.medium,
  },
  customTimeValue: {
    fontSize: Typography.sm,
    color: Colors.textTertiary,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
    paddingTop: Spacing.md,
  },
  summaryCard: {
    marginBottom: Spacing.md,
    alignItems: 'center',
  },
  summaryText: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: Typography.base * 1.6,
  },
  summaryHighlight: {
    color: Colors.primary,
    fontWeight: Typography.bold,
  },
  startBtn: {},
});
