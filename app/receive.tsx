import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, SafeAreaView, Switch, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { v4 as uuidv4 } from 'uuid';
import { Genre, Mood, ReceivedRecord } from '../src/types';
import { useApp } from '../src/store/appStore';
import { matchSong } from '../src/data/mockData';
import SelectableGrid from '../src/components/ui/SelectableGrid';
import Button from '../src/components/ui/Button';
import Card from '../src/components/ui/Card';
import Header from '../src/components/ui/Header';
import TimePickerModal from '../src/components/ui/TimePickerModal';
import { Colors, Typography, Spacing } from '../src/constants/theme';

const ALL_GENRES: Genre[] = [
  '팝', '록', '인디', '재즈', '알앤비', '소울',
  '클래식', '케이팝', '제이팝', '영화음악', '포크',
  '일렉트로닉', '힙합', '시티팝', '월드뮤직',
];

const ALL_MOODS: Mood[] = [
  '새벽', '비 오는 날', '산책', '드라이브', '벅찬',
  '쓸쓸한', '몽환적인', '따뜻한', '차분한', '도시적인',
  '사랑', '이별', '여름밤', '겨울감성', '혼자 있고 싶은 날',
];

function formatTime(t: string): string {
  if (!t) return '';
  const [h, m] = t.split(':').map(Number);
  const period = h < 12 ? '오전' : '오후';
  const hour = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${period} ${hour}:${String(m).padStart(2, '0')}`;
}

export default function ReceiveScreen() {
  const router = useRouter();
  const { state, actions } = useApp();

  const [genres, setGenres] = useState<Genre[]>(state.profile?.preferredGenres ?? []);
  const [moods, setMoods] = useState<Mood[]>(state.profile?.preferredMoods ?? []);
  const [isRandom, setIsRandom] = useState(false);
  const [receiveTime, setReceiveTime] = useState(state.profile?.receiveTime ?? '20:00');
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [loading, setLoading] = useState(false);

  // Already received today — show the received song
  if (state.daily.hasReceivedToday && state.daily.receivedRecord) {
    return (
      <SafeAreaView style={styles.safe}>
        <Header title="받기" showBack />
        <View style={styles.doneContainer}>
          <View style={styles.doneIcon}>
            <Ionicons name="checkmark-circle" size={64} color={Colors.success} />
          </View>
          <Text style={styles.doneTitle}>오늘의 한 곡을{'\n'}이미 받았어요</Text>
          <Text style={styles.doneSub}>내일 다시 받을 수 있어요</Text>
          <Button
            label="받은 곡 보기"
            onPress={() => {
              router.back();
              router.push({
                pathname: '/received-detail',
                params: { recordId: state.daily.receivedRecord!.id },
              });
            }}
            fullWidth
            style={styles.viewBtn}
          />
          <Button
            label="홈으로"
            onPress={() => router.back()}
            variant="secondary"
            fullWidth
          />
        </View>
      </SafeAreaView>
    );
  }

  const handleReceiveNow = async () => {
    setLoading(true);
    try {
      const song = matchSong(
        isRandom ? [] : genres,
        isRandom ? [] : moods,
        isRandom,
      );

      const record: ReceivedRecord = {
        id: uuidv4(),
        song: { ...song, memo: song.memo },
        receivedAt: new Date().toISOString(),
        fromGenres: song.genres ?? [],
        fromMoods: song.moods ?? [],
      };

      await actions.recordReceived(record);
      router.replace({
        pathname: '/received-detail',
        params: { recordId: record.id },
      });
    } catch {
      Alert.alert('오류', '곡을 받아오는 데 실패했어요. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="받기" showBack />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Receive time */}
        <Text style={styles.sectionLabel}>수신 시간</Text>
        <Card padding="lg">
          <Button
            label={`${formatTime(receiveTime)}에 받기`}
            onPress={() => setShowTimePicker(true)}
            variant="secondary"
            fullWidth
            labelStyle={styles.timeButtonLabel}
          />
          <Text style={styles.timeHint}>
            설정한 시간에 알림이 오면 앱을 열어서 곡을 확인하세요
          </Text>
        </Card>

        {/* Random toggle */}
        <Text style={styles.sectionLabel}>수신 설정</Text>
        <Card padding="lg">
          <View style={styles.randomRow}>
            <View>
              <Text style={styles.randomLabel}>아무거나 받기</Text>
              <Text style={styles.randomSub}>취향과 무관하게 완전 랜덤으로 받아요</Text>
            </View>
            <Switch
              value={isRandom}
              onValueChange={setIsRandom}
              trackColor={{ false: Colors.border, true: Colors.primary }}
              thumbColor={Colors.background}
            />
          </View>
        </Card>

        {!isRandom && (
          <>
            <Card padding="lg">
              <Text style={styles.preferenceTitle}>선호 장르</Text>
              <Text style={styles.preferenceSub}>이 장르의 곡을 받고 싶어요</Text>
              <SelectableGrid
                items={ALL_GENRES}
                selected={genres}
                onToggle={(g) =>
                  setGenres((prev) =>
                    prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g],
                  )
                }
              />
            </Card>

            <Card padding="lg">
              <Text style={styles.preferenceTitle}>선호 분위기</Text>
              <Text style={styles.preferenceSub}>이런 분위기의 곡을 받고 싶어요</Text>
              <SelectableGrid
                items={ALL_MOODS}
                selected={moods}
                onToggle={(m) =>
                  setMoods((prev) =>
                    prev.includes(m) ? prev.filter((x) => x !== m) : [...prev, m],
                  )
                }
              />
            </Card>
          </>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="지금 바로 받기"
          onPress={handleReceiveNow}
          loading={loading}
          fullWidth
          size="lg"
        />
      </View>

      <TimePickerModal
        visible={showTimePicker}
        value={receiveTime}
        onConfirm={(t) => {
          setReceiveTime(t);
          actions.updateProfile({ receiveTime: t });
          setShowTimePicker(false);
        }}
        onClose={() => setShowTimePicker(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.xxl,
    gap: Spacing.md,
  },
  sectionLabel: {
    fontSize: Typography.sm,
    fontWeight: Typography.semibold,
    color: Colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: Spacing.xs,
    marginBottom: -Spacing.xxs,
  },
  timeButtonLabel: {
    fontSize: Typography.md,
    fontWeight: Typography.bold,
    color: Colors.primary,
  },
  timeHint: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
    textAlign: 'center',
    marginTop: Spacing.sm,
    lineHeight: 16,
  },
  randomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  randomLabel: {
    fontSize: Typography.base,
    fontWeight: Typography.medium,
    color: Colors.textPrimary,
  },
  randomSub: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
    marginTop: 2,
  },
  preferenceTitle: {
    fontSize: Typography.base,
    fontWeight: Typography.semibold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  preferenceSub: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
    marginBottom: Spacing.sm,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxl,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
    backgroundColor: Colors.background,
  },

  // Done state
  doneContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xxl,
    gap: Spacing.md,
  },
  doneIcon: { marginBottom: Spacing.sm },
  doneTitle: {
    fontSize: Typography.xxl,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    textAlign: 'center',
    lineHeight: Typography.xxl * 1.3,
  },
  doneSub: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  viewBtn: {},
});
