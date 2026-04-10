import React, { useState, useMemo } from 'react';
import {
  View, Text, ScrollView, StyleSheet, SafeAreaView,
  TextInput, TouchableOpacity,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Genre } from '../../src/types';
import { getArtistsForGenres } from '../../src/data/mockData';
import Button from '../../src/components/ui/Button';
import Badge from '../../src/components/ui/Badge';
import { Colors, Typography, Spacing, Radius } from '../../src/constants/theme';

const MIN_SELECT = 5;
const MAX_SELECT = 20;

export default function OnboardingArtistsScreen() {
  const router = useRouter();
  const { genres, moods } = useLocalSearchParams<{ genres?: string; moods?: string }>();
  const [selected, setSelected] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const parsedGenres: Genre[] = useMemo(
    () => (genres ? (genres.split(',').filter(Boolean) as Genre[]) : []),
    [genres],
  );

  const artistPool = useMemo(() => getArtistsForGenres(parsedGenres), [parsedGenres]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return artistPool;
    return artistPool.filter((a) => a.name.toLowerCase().includes(q));
  }, [artistPool, searchQuery]);

  const toggle = (name: string) => {
    setSelected((prev) => {
      if (prev.includes(name)) return prev.filter((n) => n !== name);
      if (prev.length >= MAX_SELECT) return prev;
      return [...prev, name];
    });
  };

  const handleNext = () => {
    router.push({
      pathname: '/onboarding/time',
      params: { genres, moods, artists: selected.join(',') },
    });
  };

  const canProceed = selected.length >= MIN_SELECT;

  return (
    <SafeAreaView style={styles.safe}>
      {/* Fixed header section */}
      <View style={styles.header}>
        <View style={styles.progress}>
          <View style={[styles.progressDot, styles.progressDotDone]} />
          <View style={[styles.progressDot, styles.progressDotDone]} />
          <View style={[styles.progressDot, styles.progressDotActive]} />
          <View style={styles.progressDot} />
        </View>

        <Text style={styles.stepLabel}>3 / 4</Text>
        <Text style={styles.title}>좋아하는 아티스트를{'\n'}선택해주세요</Text>

        <View style={styles.countRow}>
          <Text style={styles.countText}>
            <Text style={[styles.countNum, canProceed && styles.countNumOk]}>
              {selected.length}
            </Text>
            <Text style={styles.countSep}> / {MAX_SELECT}</Text>
          </Text>
          <Text style={styles.hintText}>최소 {MIN_SELECT}명 선택 필수</Text>
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={Colors.textTertiary} />
          <TextInput
            style={styles.searchInput}
            placeholder="아티스트 검색"
            placeholderTextColor={Colors.textTertiary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={18} color={Colors.textTertiary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Selected chips */}
      {selected.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.selectedStrip}
          contentContainerStyle={styles.selectedStripContent}
        >
          {selected.map((name) => (
            <TouchableOpacity
              key={name}
              onPress={() => toggle(name)}
              style={styles.selectedChip}
            >
              <Text style={styles.selectedChipText}>{name}</Text>
              <Ionicons name="close" size={12} color={Colors.primary} />
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Artist grid */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>'{searchQuery}'에 대한 결과가 없어요</Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {filtered.map((artist) => (
              <Badge
                key={artist.id}
                label={artist.name}
                selected={selected.includes(artist.name)}
                onPress={() => toggle(artist.name)}
              />
            ))}
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label={canProceed ? '다음' : `${MIN_SELECT - selected.length}명 더 선택하세요`}
          onPress={handleNext}
          disabled={!canProceed}
          fullWidth
          size="lg"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  header: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxl,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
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
    fontSize: Typography.xl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    lineHeight: Typography.xl * 1.3,
    marginBottom: Spacing.md,
  },
  countRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  countText: { fontSize: Typography.sm },
  countNum: { fontSize: Typography.md, fontWeight: Typography.bold, color: Colors.textSecondary },
  countNumOk: { color: Colors.primary },
  countSep: { color: Colors.textTertiary },
  hintText: { fontSize: Typography.xs, color: Colors.textTertiary },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  searchInput: {
    flex: 1,
    fontSize: Typography.base,
    color: Colors.textPrimary,
    padding: 0,
  },
  selectedStrip: {
    maxHeight: 48,
    borderBottomWidth: 1,
    borderBottomColor: Colors.borderLight,
  },
  selectedStripContent: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
    gap: Spacing.xs,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.full,
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  selectedChipText: {
    fontSize: Typography.xs,
    color: Colors.primary,
    fontWeight: Typography.medium,
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  empty: {
    paddingVertical: Spacing.xxxl,
    alignItems: 'center',
  },
  emptyText: { fontSize: Typography.base, color: Colors.textTertiary },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    backgroundColor: Colors.background,
  },
});
