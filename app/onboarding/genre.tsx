import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Genre } from '../../src/types';
import SelectableGrid from '../../src/components/ui/SelectableGrid';
import Button from '../../src/components/ui/Button';
import { Colors, Typography, Spacing } from '../../src/constants/theme';

const ALL_GENRES: Genre[] = [
  '팝', '록', '인디', '재즈', '알앤비', '소울',
  '클래식', '케이팝', '제이팝', '영화음악', '포크',
  '일렉트로닉', '힙합', '시티팝', '월드뮤직',
];

export default function OnboardingGenreScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState<Genre[]>([]);

  const toggle = (genre: Genre) => {
    setSelected((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre],
    );
  };

  const handleNext = () => {
    router.push({ pathname: '/onboarding/mood', params: { genres: selected.join(',') } });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.progress}>
          <View style={[styles.progressDot, styles.progressDotActive]} />
          <View style={styles.progressDot} />
          <View style={styles.progressDot} />
          <View style={styles.progressDot} />
        </View>

        <Text style={styles.stepLabel}>1 / 4</Text>
        <Text style={styles.title}>좋아하는 장르를{'\n'}선택해주세요</Text>
        <Text style={styles.subtitle}>여러 개 선택할 수 있어요</Text>

        <View style={styles.gridWrapper}>
          <SelectableGrid
            items={ALL_GENRES}
            selected={selected}
            onToggle={toggle}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        {selected.length > 0 && (
          <Text style={styles.selectionCount}>
            {selected.length}개 선택됨
          </Text>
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
          onPress={() => router.push('/onboarding/mood')}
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
  safe: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.xxl,
  },
  progress: {
    flexDirection: 'row',
    gap: Spacing.xs,
    marginBottom: Spacing.xl,
  },
  progressDot: {
    width: 24,
    height: 4,
    borderRadius: 2,
    backgroundColor: Colors.borderLight,
  },
  progressDotActive: {
    backgroundColor: Colors.primary,
    width: 40,
  },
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
  gridWrapper: {
    marginTop: Spacing.sm,
  },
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
  skipBtn: {
    marginTop: Spacing.xs,
  },
});
