import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TouchableOpacity, Linking, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../src/store/appStore';
import { buildPlatformUrl, PLATFORMS, PLATFORM_INFO } from '../../src/utils/platformLinks';
import { MusicPlatform, ReceivedRecord, SentRecord } from '../../src/types';
import Card from '../../src/components/ui/Card';
import { Colors, Typography, Spacing, Radius } from '../../src/constants/theme';

type Tab = 'received' | 'sent';

function formatDate(iso: string): string {
  const d = new Date(iso);
  const month = d.getMonth() + 1;
  const day = d.getDate();
  return `${month}월 ${day}일`;
}

function ReceivedItem({ record, onDetail }: { record: ReceivedRecord; onDetail: () => void }) {
  const [expanded, setExpanded] = useState(false);

  const openPlatform = async (platform: MusicPlatform) => {
    const url = buildPlatformUrl(platform, record.song.title, record.song.artist);
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('오류', '링크를 열 수 없어요.');
    }
  };

  return (
    <Card style={styles.historyCard} padding="md">
      <TouchableOpacity onPress={() => setExpanded((p) => !p)} activeOpacity={0.85}>
        <View style={styles.historyHeader}>
          <View style={styles.historyIcon}>
            <Ionicons name="musical-note" size={18} color={Colors.primary} />
          </View>
          <View style={styles.historyText}>
            <Text style={styles.historySongTitle} numberOfLines={1}>
              {record.song.title}
            </Text>
            <Text style={styles.historyArtist} numberOfLines={1}>
              {record.song.artist}
            </Text>
            {record.song.memo ? (
              <Text style={styles.historyMemo} numberOfLines={1}>
                "{record.song.memo}"
              </Text>
            ) : null}
          </View>
          <View style={styles.historyMeta}>
            <Text style={styles.historyDate}>{formatDate(record.receivedAt)}</Text>
            <Ionicons
              name={expanded ? 'chevron-up' : 'chevron-down'}
              size={16}
              color={Colors.textTertiary}
            />
          </View>
        </View>
      </TouchableOpacity>

      {expanded && (
        <View style={styles.platformRow}>
          {PLATFORMS.map((p) => {
            const info = PLATFORM_INFO[p];
            return (
              <TouchableOpacity
                key={p}
                style={[styles.miniPlatformBtn, { borderColor: info.color }]}
                onPress={() => openPlatform(p)}
                activeOpacity={0.8}
              >
                <Ionicons name={info.icon as any} size={14} color={info.color} />
                <Text style={[styles.miniPlatformLabel, { color: info.color }]}>
                  {info.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </Card>
  );
}

function SentItem({ record }: { record: SentRecord }) {
  return (
    <Card style={styles.historyCard} padding="md">
      <View style={styles.historyHeader}>
        <View style={[styles.historyIcon, styles.sentIcon]}>
          <Ionicons name="paper-plane" size={18} color="#F97316" />
        </View>
        <View style={styles.historyText}>
          <Text style={styles.historySongTitle} numberOfLines={1}>
            {record.song.title}
          </Text>
          <Text style={styles.historyArtist} numberOfLines={1}>
            {record.song.artist}
          </Text>
          {record.song.memo ? (
            <Text style={styles.historyMemo} numberOfLines={1}>
              "{record.song.memo}"
            </Text>
          ) : null}
        </View>
        <View style={styles.historyMeta}>
          <Text style={styles.historyDate}>{formatDate(record.sentAt)}</Text>
          {record.isRandom ? (
            <View style={styles.randomBadge}>
              <Text style={styles.randomBadgeText}>랜덤</Text>
            </View>
          ) : null}
        </View>
      </View>
    </Card>
  );
}

export default function LibraryScreen() {
  const { state } = useApp();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('received');

  const isEmpty =
    activeTab === 'received'
      ? state.receivedHistory.length === 0
      : state.sentHistory.length === 0;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.headerSection}>
        <Text style={styles.pageTitle}>보관함</Text>
        <Text style={styles.pageSubtitle}>주고받은 곡 기록</Text>
      </View>

      {/* Tab switcher */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'received' && styles.tabActive]}
          onPress={() => setActiveTab('received')}
        >
          <Text style={[styles.tabLabel, activeTab === 'received' && styles.tabLabelActive]}>
            받은 곡
          </Text>
          {state.receivedHistory.length > 0 && (
            <View style={[styles.tabCount, activeTab === 'received' && styles.tabCountActive]}>
              <Text style={[styles.tabCountText, activeTab === 'received' && styles.tabCountTextActive]}>
                {state.receivedHistory.length}
              </Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tab, activeTab === 'sent' && styles.tabActive]}
          onPress={() => setActiveTab('sent')}
        >
          <Text style={[styles.tabLabel, activeTab === 'sent' && styles.tabLabelActive]}>
            보낸 곡
          </Text>
          {state.sentHistory.length > 0 && (
            <View style={[styles.tabCount, activeTab === 'sent' && styles.tabCountActive]}>
              <Text style={[styles.tabCountText, activeTab === 'sent' && styles.tabCountTextActive]}>
                {state.sentHistory.length}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {isEmpty ? (
          <View style={styles.emptyState}>
            <Ionicons
              name={activeTab === 'received' ? 'download-outline' : 'paper-plane-outline'}
              size={48}
              color={Colors.border}
            />
            <Text style={styles.emptyTitle}>
              {activeTab === 'received' ? '아직 받은 곡이 없어요' : '아직 보낸 곡이 없어요'}
            </Text>
            <Text style={styles.emptySubtitle}>
              {activeTab === 'received'
                ? '홈에서 오늘의 한 곡을 받아보세요'
                : '홈에서 누군가에게 곡을 보내보세요'}
            </Text>
          </View>
        ) : activeTab === 'received' ? (
          state.receivedHistory.map((record) => (
            <ReceivedItem
              key={record.id}
              record={record}
              onDetail={() =>
                router.push({ pathname: '/received-detail', params: { recordId: record.id } })
              }
            />
          ))
        ) : (
          state.sentHistory.map((record) => (
            <SentItem key={record.id} record={record} />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  headerSection: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.sm,
  },
  pageTitle: {
    fontSize: Typography.xxl,
    fontWeight: Typography.extrabold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  pageSubtitle: {
    fontSize: Typography.sm,
    color: Colors.textTertiary,
    marginTop: 2,
  },

  tabBar: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.lg,
    backgroundColor: Colors.surface,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  tabActive: {
    backgroundColor: Colors.primaryLight,
    borderColor: Colors.primary,
  },
  tabLabel: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.textSecondary,
  },
  tabLabelActive: { color: Colors.primary },
  tabCount: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  tabCountActive: { backgroundColor: Colors.primary },
  tabCountText: { fontSize: Typography.xs, color: Colors.textSecondary, fontWeight: Typography.bold },
  tabCountTextActive: { color: Colors.textInverse },

  scroll: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.sm,
    paddingTop: Spacing.xs,
  },

  historyCard: {},
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  historyIcon: {
    width: 40,
    height: 40,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  sentIcon: { backgroundColor: '#FFF7ED' },
  historyText: { flex: 1, overflow: 'hidden' },
  historySongTitle: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
  },
  historyArtist: { fontSize: Typography.sm, color: Colors.textSecondary, marginTop: 1 },
  historyMemo: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
    fontStyle: 'italic',
    marginTop: 2,
  },
  historyMeta: {
    alignItems: 'flex-end',
    gap: 4,
    flexShrink: 0,
  },
  historyDate: { fontSize: Typography.xs, color: Colors.textTertiary },
  randomBadge: {
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: Radius.full,
    backgroundColor: Colors.surfaceAlt,
  },
  randomBadgeText: { fontSize: 10, color: Colors.textTertiary, fontWeight: Typography.medium },

  platformRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  miniPlatformBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 6,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.full,
    borderWidth: 1,
    backgroundColor: Colors.background,
  },
  miniPlatformLabel: { fontSize: Typography.xs, fontWeight: Typography.semibold },

  emptyState: {
    paddingVertical: Spacing.xxxl,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  emptyTitle: {
    fontSize: Typography.md,
    fontWeight: Typography.semibold,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: Typography.sm,
    color: Colors.textTertiary,
    textAlign: 'center',
  },
});
