import React from 'react';
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../src/store/appStore';
import Card from '../../src/components/ui/Card';
import { Colors, Typography, Spacing, Radius, Shadows } from '../../src/constants/theme';

function formatReceiveTime(t: string): string {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const period = h < 12 ? '오전' : '오후';
  const hour = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${period} ${hour}:${String(m).padStart(2, '0')}`;
}

export default function HomeScreen() {
  const { state } = useApp();
  const router = useRouter();
  const { profile, daily } = state;

  const receiveTime = profile?.receiveTime
    ? formatReceiveTime(profile.receiveTime)
    : '설정 안 됨';

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── App name ── */}
        <View style={styles.appBar}>
          <Text style={styles.appName}>DailyTune</Text>
          <Text style={styles.appTagline}>하루 한 곡</Text>
        </View>

        {/* ── Today's status card ── */}
        <Card style={styles.statusCard} padding="lg">
          <Text style={styles.statusTitle}>오늘의 상태</Text>

          <View style={styles.statusRow}>
            <View style={styles.statusItem}>
              <View style={[styles.statusDot, daily.hasReceivedToday
                ? styles.dotGreen : styles.dotGray]} />
              <View>
                <Text style={styles.statusLabel}>받기</Text>
                <Text style={[styles.statusValue,
                  daily.hasReceivedToday ? styles.statusDone : styles.statusPending]}>
                  {daily.hasReceivedToday
                    ? '받음'
                    : `${receiveTime} 예정`}
                </Text>
              </View>
            </View>

            <View style={styles.statusDivider} />

            <View style={styles.statusItem}>
              <View style={[styles.statusDot, daily.hasSentToday
                ? styles.dotGreen : styles.dotGray]} />
              <View>
                <Text style={styles.statusLabel}>보내기</Text>
                <Text style={[styles.statusValue,
                  daily.hasSentToday ? styles.statusDone : styles.statusPending]}>
                  {daily.hasSentToday ? '보냄' : '아직 안 보냄'}
                </Text>
              </View>
            </View>
          </View>
        </Card>

        {/* ── Received song preview ── */}
        {daily.hasReceivedToday && daily.receivedRecord && (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => router.push({
              pathname: '/received-detail',
              params: { recordId: daily.receivedRecord!.id },
            })}
          >
            <Card style={styles.receivedCard} elevated padding="lg">
              <View style={styles.receivedHeader}>
                <View style={styles.newBadge}>
                  <Text style={styles.newBadgeText}>오늘의 곡</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color={Colors.textTertiary} />
              </View>
              <View style={styles.songInfo}>
                <View style={styles.songIcon}>
                  <Ionicons name="musical-note" size={24} color={Colors.primary} />
                </View>
                <View style={styles.songText}>
                  <Text style={styles.songTitle} numberOfLines={1}>
                    {daily.receivedRecord.song.title}
                  </Text>
                  <Text style={styles.songArtist} numberOfLines={1}>
                    {daily.receivedRecord.song.artist}
                  </Text>
                  {daily.receivedRecord.song.memo ? (
                    <Text style={styles.songMemo} numberOfLines={1}>
                      "{daily.receivedRecord.song.memo}"
                    </Text>
                  ) : null}
                </View>
              </View>
              <Text style={styles.receivedHint}>탭해서 플랫폼 선택 →</Text>
            </Card>
          </TouchableOpacity>
        )}

        {/* ── Main action buttons ── */}
        <View style={styles.actionsGrid}>
          {/* Receive button */}
          <TouchableOpacity
            style={[
              styles.actionCard,
              styles.actionReceive,
              daily.hasReceivedToday && styles.actionDone,
            ]}
            onPress={() => router.push('/receive')}
            activeOpacity={0.8}
          >
            <View style={styles.actionIconWrap}>
              <Ionicons
                name={daily.hasReceivedToday ? 'checkmark-circle' : 'download-outline'}
                size={36}
                color={daily.hasReceivedToday ? Colors.success : Colors.primary}
              />
            </View>
            <Text style={styles.actionLabel}>받기</Text>
            <Text style={styles.actionSub}>
              {daily.hasReceivedToday ? '오늘 받은 곡 보기' : '오늘의 한 곡 받기'}
            </Text>
          </TouchableOpacity>

          {/* Send button */}
          <TouchableOpacity
            style={[
              styles.actionCard,
              styles.actionSend,
              daily.hasSentToday && styles.actionDone,
            ]}
            onPress={() => router.push('/send')}
            activeOpacity={0.8}
          >
            <View style={styles.actionIconWrap}>
              <Ionicons
                name={daily.hasSentToday ? 'checkmark-circle' : 'paper-plane-outline'}
                size={36}
                color={daily.hasSentToday ? Colors.success : '#F97316'}
              />
            </View>
            <Text style={styles.actionLabel}>보내기</Text>
            <Text style={styles.actionSub}>
              {daily.hasSentToday ? '오늘 보낸 곡 확인' : '누군가에게 곡 보내기'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* ── Bottom hint ── */}
        <View style={styles.hint}>
          <Ionicons name="information-circle-outline" size={14} color={Colors.textTertiary} />
          <Text style={styles.hintText}>하루에 한 번만 보내고 받을 수 있어요</Text>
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

  appBar: {
    paddingVertical: Spacing.xs,
  },
  appName: {
    fontSize: Typography.xxl,
    fontWeight: Typography.extrabold,
    color: Colors.primary,
    letterSpacing: -0.5,
  },
  appTagline: {
    fontSize: Typography.sm,
    color: Colors.textTertiary,
    marginTop: 2,
  },

  statusCard: {},
  statusTitle: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.md,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusItem: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  dotGreen: { backgroundColor: Colors.success },
  dotGray: { backgroundColor: Colors.border },
  statusDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.borderLight,
    marginHorizontal: Spacing.md,
  },
  statusLabel: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
    fontWeight: Typography.medium,
  },
  statusValue: { fontSize: Typography.sm, fontWeight: Typography.semibold },
  statusDone: { color: Colors.success },
  statusPending: { color: Colors.textPrimary },

  receivedCard: {
    borderColor: Colors.primaryLight,
    borderWidth: 1.5,
  },
  receivedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  newBadge: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  newBadgeText: {
    fontSize: Typography.xs,
    color: Colors.textInverse,
    fontWeight: Typography.semibold,
  },
  songInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginBottom: Spacing.sm,
  },
  songIcon: {
    width: 52,
    height: 52,
    borderRadius: Radius.lg,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  songText: { flex: 1 },
  songTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  songArtist: { fontSize: Typography.sm, color: Colors.textSecondary, marginTop: 2 },
  songMemo: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
    marginTop: 4,
    fontStyle: 'italic',
  },
  receivedHint: {
    fontSize: Typography.xs,
    color: Colors.primary,
    textAlign: 'right',
    fontWeight: Typography.medium,
  },

  actionsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionCard: {
    flex: 1,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    alignItems: 'center',
    gap: Spacing.xs,
    minHeight: 160,
    justifyContent: 'center',
    ...Shadows.md,
    borderWidth: 1.5,
  },
  actionReceive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  actionSend: {
    backgroundColor: '#FFF7ED',
    borderColor: '#F97316',
  },
  actionDone: {
    opacity: 0.7,
  },
  actionIconWrap: {
    marginBottom: Spacing.xs,
  },
  actionLabel: {
    fontSize: Typography.lg,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  actionSub: {
    fontSize: Typography.xs,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 16,
  },

  hint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xxs,
    justifyContent: 'center',
  },
  hintText: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
  },
});
