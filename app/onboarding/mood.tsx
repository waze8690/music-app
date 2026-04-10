import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Mood } from '../../src/types';
import SelectableGrid from '../../src/components/ui/SelectableGrid';
import Button from '../../src/components/ui/Button';
import { Colors, Typography, Spacing } from '../../src/constants/theme';

const ALL_MOODS: Mood[] = [
  '새벽', '비 오는 날', '산책', '드라이브', '벅찬',
  '쓸쓸한', '몽환적인', '따뜻한', '차분한', '도시적인',
  '사랑', '이별', '여름밤', '겨울감성', '혼자 있고 싶은 날',
];

export default function OnboardingMoodScreen() {
  const router = useRouter();
  const { genres } = useLocalSearchParams<{ genres?: string }>();
  const [selected, setSelected] = useState<Mood[]>([]);

  const toggle = (mood: Mood) => {
    setSelected((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood],
    );
  };

  const handleNext = () => {
    router.push({
      pathname: '/onboarding/artists',
      params: { genres, moods: selected.join(',') },
    });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.progress}>
          <View style={[styles.progressDot, styles.progressDotDone]} />
          <View style={[styles.progressDot, styles.progressDotActive]} />
          <View style={styles.progressDot} />
          <View style={styles.progressDot} />
        </View>

        <Text style={styles.stepLabel}>2 / 4</Text>
        <Text style={styles.title}>좋아하는 분위기를{'\n'}골라주세요</Text>
        <Text style={styles.subtitle}>여러 개 선택 가능해요</Text>

        <View style={styles.gridWrapper}>
          <SelectableGrid
            items={ALL_MOODS}
            selected={selected}
            onToggle={toggle}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {selected.length > 0 && (
          <Text style={styles.selectionCount}>{selected.length}개 선택됨</Text>
        )}
        <Button
          label="다음"
          onPress={handleNext}
          disabled={selected.length === 0}
          fullWidth
          size="lg"
        />
        <Button
          label="건너뛰기"
          onPress={() =>
            router.push({ pathname: '/onboarding/artists', params: { genres, moods: '' } })
          }
          variant="ghost"
          fullWidth
          size="md"
          style={styles.skipBtn}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.xxl,
  },
  progress: { flexDirection: 'row', gap: Spacing.xs, marginBottom: Spacing.xl },
  progressDot: { width: 24, height: 4, borderRadius: 2, backgroundColor: Colors.borderLight },
  progressDotDone: { backgroundColor: Colors.primaryLight, width: 24 },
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
    marginBottom: Spacing.xxl,
  },
  gridWrapper: { marginTop: Spacing.sm },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    backgroundColor: Colors.background,
  },
  selectionCount: {
    fontSize: Typography.sm,
    color: Colors.primary,
    fontWeight: Typography.medium,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  skipBtn: { marginTop: Spacing.xs },
});
