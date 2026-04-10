import React, { useMemo } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TouchableOpacity, Linking, Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../src/store/appStore';
import { PLATFORMS, PLATFORM_INFO, buildPlatformUrl } from '../src/utils/platformLinks';
import { MusicPlatform, ReceivedRecord } from '../src/types';
import Card from '../src/components/ui/Card';
import Header from '../src/components/ui/Header';
import { Colors, Typography, Spacing, Radius, Shadows } from '../src/constants/theme';

function formatDate(iso: string): string {
  const d = new Date(iso);
  const month = d.getMonth() + 1;
  const day = d.getDate();
  const hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const period = hours < 12 ? '오전' : '오후';
  const displayHour = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
  return `${month}월 ${day}일 ${period} ${displayHour}:${minutes}`;
}

export default function ReceivedDetailScreen() {
  const { recordId } = useLocalSearchParams<{ recordId: string }>();
  const { state } = useApp();
  const router = useRouter();

  const record: ReceivedRecord | undefined = useMemo(() => {
    // Check today's received record first
    if (state.daily.receivedRecord?.id === recordId) {
      return state.daily.receivedRecord;
    }
    return state.receivedHistory.find((r) => r.id === recordId);
  }, [recordId, state.daily.receivedRecord, state.receivedHistory]);

  if (!record) {
    return (
      <SafeAreaView style={styles.safe}>
        <Header title="받은 곡" showBack />
        <View style={styles.empty}>
          <Text style={styles.emptyText}>곡 정보를 찾을 수 없어요</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleOpenPlatform = async (platform: MusicPlatform) => {
    const url = buildPlatformUrl(platform, record.song.title, record.song.artist);
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        await Linking.openURL(url);
      }
    } catch {
      Alert.alert('오류', '링크를 열 수 없어요.');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="받은 곡" showBack />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Song hero card */}
        <Card style={styles.heroCard} elevated padding={Spacing.xxl as any}>
          <View style={styles.albumArt}>
            <Ionicons name="musical-notes" size={48} color={Colors.primary} />
          </View>
          <Text style={styles.receivedAt}>{formatDate(record.receivedAt)}</Text>
          <Text style={styles.songTitle}>{record.song.title}</Text>
          <Text style={styles.songArtist}>{record.song.artist}</Text>
          {record.song.memo ? (
            <View style={styles.memoBubble}>
              <Text style={styles.memoText}>"{record.song.memo}"</Text>
            </View>
          ) : null}
        </Card>

        {/* Tags */}
        {(record.fromGenres.length > 0 || record.fromMoods.length > 0) && (
          <View style={styles.tagRow}>
            {[...record.fromGenres, ...record.fromMoods].map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Platform section */}
        <Text style={styles.platformSectionLabel}>어디서 들을까요?</Text>

        <View style={styles.platformGrid}>
          {PLATFORMS.map((platform) => {
            const info = PLATFORM_INFO[platform];
            return (
              <TouchableOpacity
                key={platform}
                style={[styles.platformBtn, { backgroundColor: info.bgColor, borderColor: info.color }]}
                onPress={() => handleOpenPlatform(platform)}
                activeOpacity={0.8}
              >
                <Ionicons name={info.icon as any} size={24} color={info.color} />
                <Text style={[styles.platformLabel, { color: info.color }]}>{info.label}</Text>
                <Ionicons name="open-outline" size={14} color={info.color} style={styles.externalIcon} />
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.platformHint}>
          <Ionicons name="information-circle-outline" size={14} color={Colors.textTertiary} />
          <Text style={styles.platformHintText}>
            곡명과 아티스트로 검색 페이지로 이동해요
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.lg,
  },

  heroCard: {
    alignItems: 'center',
    borderColor: Colors.primaryLight,
    borderWidth: 1.5,
  },
  albumArt: {
    width: 100,
    height: 100,
    borderRadius: Radius.xxl,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  receivedAt: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
    marginBottom: Spacing.xs,
  },
  songTitle: {
    fontSize: Typography.xxl,
    fontWeight: Typography.extrabold,
    color: Colors.textPrimary,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  songArtist: {
    fontSize: Typography.md,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  memoBubble: {
    marginTop: Spacing.lg,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    backgroundColor: Colors.primaryLight,
    borderRadius: Radius.lg,
  },
  memoText: {
    fontSize: Typography.base,
    color: Colors.primary,
    fontStyle: 'italic',
    fontWeight: Typography.medium,
    textAlign: 'center',
  },

  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    justifyContent: 'center',
  },
  tag: {
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tagText: {
    fontSize: Typography.xs,
    color: Colors.textSecondary,
    fontWeight: Typography.medium,
  },

  platformSectionLabel: {
    fontSize: Typography.lg,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
  },

  platformGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  platformBtn: {
    flex: 1,
    minWidth: '45%',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.xl,
    borderWidth: 1.5,
    gap: Spacing.xs,
    ...Shadows.sm,
    position: 'relative',
  },
  platformLabel: {
    fontSize: Typography.sm,
    fontWeight: Typography.bold,
  },
  externalIcon: {
    position: 'absolute',
    top: Spacing.xs,
    right: Spacing.xs,
  },

  platformHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xxs,
    justifyContent: 'center',
    marginTop: -Spacing.xs,
  },
  platformHintText: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
  },

  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
  },
});
