import React, { useState } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView, ScrollView,
  TouchableOpacity, Switch, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../src/store/appStore';
import { clearAllData } from '../../src/utils/storage';
import { cancelAllNotifications, scheduleReceiveNotification } from '../../src/utils/notifications';
import Card from '../../src/components/ui/Card';
import Badge from '../../src/components/ui/Badge';
import TimePickerModal from '../../src/components/ui/TimePickerModal';
import { Colors, Typography, Spacing, Radius } from '../../src/constants/theme';

function formatTime(t: string): string {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const period = h < 12 ? '오전' : '오후';
  const hour = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${period} ${hour}:${String(m).padStart(2, '0')}`;
}

function SettingRow({
  icon,
  label,
  value,
  onPress,
  rightEl,
}: {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
  rightEl?: React.ReactNode;
}) {
  return (
    <TouchableOpacity
      style={styles.settingRow}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={0.7}
    >
      <View style={styles.settingIcon}>
        <Ionicons name={icon as any} size={18} color={Colors.primary} />
      </View>
      <Text style={styles.settingLabel}>{label}</Text>
      <View style={styles.settingRight}>
        {value && <Text style={styles.settingValue}>{value}</Text>}
        {rightEl}
        {onPress && <Ionicons name="chevron-forward" size={16} color={Colors.textTertiary} />}
      </View>
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const { state, actions } = useApp();
  const router = useRouter();
  const [showTimePicker, setShowTimePicker] = useState(false);

  const profile = state.profile;
  if (!profile) return null;

  const toggleNotifications = async (val: boolean) => {
    if (val) {
      await scheduleReceiveNotification(profile.receiveTime);
    } else {
      await cancelAllNotifications();
    }
    await actions.updateProfile({ notificationsEnabled: val });
  };

  const handleResetOnboarding = () => {
    Alert.alert(
      '취향 다시 설정',
      '온보딩을 처음부터 다시 시작할까요?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '확인',
          onPress: async () => {
            await actions.updateProfile({ onboardingCompleted: false });
            router.replace('/onboarding/genre');
          },
        },
      ],
    );
  };

  const handleResetAll = () => {
    Alert.alert(
      '모든 데이터 초기화',
      '모든 기록과 설정이 삭제돼요. 계속할까요?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '삭제',
          style: 'destructive',
          onPress: async () => {
            await clearAllData();
            router.replace('/');
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.headerSection}>
        <Text style={styles.pageTitle}>설정</Text>
        <Text style={styles.pageSubtitle}>내 취향과 알림을 관리해요</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Receive time */}
        <Text style={styles.sectionLabel}>수신 설정</Text>
        <Card padding="sm">
          <SettingRow
            icon="time-outline"
            label="수신 시간"
            value={formatTime(profile.receiveTime)}
            onPress={() => setShowTimePicker(true)}
          />
        </Card>

        {/* Notifications */}
        <Text style={styles.sectionLabel}>알림</Text>
        <Card padding="sm">
          <SettingRow
            icon="notifications-outline"
            label="알림 받기"
            rightEl={
              <Switch
                value={profile.notificationsEnabled}
                onValueChange={toggleNotifications}
                trackColor={{ false: Colors.border, true: Colors.primary }}
                thumbColor={Colors.background}
              />
            }
          />
        </Card>

        {/* Preferences */}
        <Text style={styles.sectionLabel}>내 취향</Text>
        <Card padding="md">
          <Text style={styles.prefLabel}>선호 장르</Text>
          {profile.preferredGenres.length > 0 ? (
            <View style={styles.tagRow}>
              {profile.preferredGenres.map((g) => (
                <Badge key={g} label={g} selected small />
              ))}
            </View>
          ) : (
            <Text style={styles.emptyPref}>선택된 장르 없음</Text>
          )}

          <View style={styles.prefDivider} />

          <Text style={styles.prefLabel}>선호 분위기</Text>
          {profile.preferredMoods.length > 0 ? (
            <View style={styles.tagRow}>
              {profile.preferredMoods.map((m) => (
                <Badge key={m} label={m} selected small />
              ))}
            </View>
          ) : (
            <Text style={styles.emptyPref}>선택된 분위기 없음</Text>
          )}

          <View style={styles.prefDivider} />

          <Text style={styles.prefLabel}>좋아하는 아티스트</Text>
          {profile.preferredArtists.length > 0 ? (
            <Text style={styles.artistCount}>
              {profile.preferredArtists.length}명 선택됨
            </Text>
          ) : (
            <Text style={styles.emptyPref}>선택된 아티스트 없음</Text>
          )}

          <TouchableOpacity style={styles.editBtn} onPress={handleResetOnboarding}>
            <Ionicons name="pencil-outline" size={14} color={Colors.primary} />
            <Text style={styles.editBtnText}>취향 다시 설정하기</Text>
          </TouchableOpacity>
        </Card>

        {/* App info */}
        <Text style={styles.sectionLabel}>앱 정보</Text>
        <Card padding="sm">
          <SettingRow icon="information-circle-outline" label="버전" value="1.0.0" />
          <View style={styles.rowDivider} />
          <SettingRow
            icon="shield-checkmark-outline"
            label="익명 사용자 ID"
            value={profile.deviceId.slice(0, 8) + '...'}
          />
        </Card>

        {/* Danger zone */}
        <Card padding="sm" style={styles.dangerCard}>
          <TouchableOpacity style={styles.settingRow} onPress={handleResetAll} activeOpacity={0.7}>
            <View style={[styles.settingIcon, styles.dangerIcon]}>
              <Ionicons name="trash-outline" size={18} color={Colors.error} />
            </View>
            <Text style={[styles.settingLabel, styles.dangerLabel]}>모든 데이터 초기화</Text>
            <Ionicons name="chevron-forward" size={16} color={Colors.error} />
          </TouchableOpacity>
        </Card>

        <Text style={styles.footerNote}>
          이 앱은 익명으로 동작해요.{'\n'}개인정보는 수집하지 않아요.
        </Text>
      </ScrollView>

      <TimePickerModal
        visible={showTimePicker}
        value={profile.receiveTime}
        onConfirm={async (t) => {
          await actions.updateProfile({ receiveTime: t });
          if (profile.notificationsEnabled) {
            await scheduleReceiveNotification(t);
          }
          setShowTimePicker(false);
        }}
        onClose={() => setShowTimePicker(false)}
      />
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

  scroll: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxxl,
    gap: Spacing.sm,
  },

  sectionLabel: {
    fontSize: Typography.xs,
    fontWeight: Typography.semibold,
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginTop: Spacing.md,
    marginBottom: -Spacing.xxs,
    marginLeft: Spacing.xs,
  },

  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    gap: Spacing.sm,
    minHeight: 48,
  },
  settingIcon: {
    width: 32,
    height: 32,
    borderRadius: Radius.md,
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingLabel: {
    flex: 1,
    fontSize: Typography.base,
    color: Colors.textPrimary,
    fontWeight: Typography.medium,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  settingValue: {
    fontSize: Typography.sm,
    color: Colors.textSecondary,
  },
  rowDivider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginHorizontal: Spacing.sm,
  },

  prefLabel: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xxs,
  },
  emptyPref: { fontSize: Typography.sm, color: Colors.textTertiary },
  prefDivider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginVertical: Spacing.md,
  },
  artistCount: { fontSize: Typography.base, color: Colors.primary, fontWeight: Typography.medium },
  editBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginTop: Spacing.md,
    alignSelf: 'flex-start',
  },
  editBtnText: {
    fontSize: Typography.sm,
    color: Colors.primary,
    fontWeight: Typography.medium,
  },

  dangerCard: {
    borderColor: Colors.errorLight,
    borderWidth: 1.5,
    marginTop: Spacing.md,
  },
  dangerIcon: { backgroundColor: Colors.errorLight },
  dangerLabel: { color: Colors.error },

  footerNote: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
    textAlign: 'center',
    lineHeight: Typography.xs * 1.8,
    marginTop: Spacing.sm,
  },
});
