import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet, SafeAreaView,
  TextInput, TouchableOpacity, Switch, KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { v4 as uuidv4 } from 'uuid';
import { Genre, Mood, SentRecord } from '../src/types';
import { useApp } from '../src/store/appStore';
import SelectableGrid from '../src/components/ui/SelectableGrid';
import Button from '../src/components/ui/Button';
import Card from '../src/components/ui/Card';
import Header from '../src/components/ui/Header';
import { Colors, Typography, Spacing, Radius } from '../src/constants/theme';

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

const MEMO_MAX = 20;

export default function SendScreen() {
  const router = useRouter();
  const { state, actions } = useApp();

  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [memo, setMemo] = useState('');
  const [genres, setGenres] = useState<Genre[]>([]);
  const [moods, setMoods] = useState<Mood[]>([]);
  const [isRandom, setIsRandom] = useState(false);
  const [loading, setLoading] = useState(false);

  if (state.daily.hasSentToday) {
    return (
      <SafeAreaView style={styles.safe}>
        <Header title="보내기" showBack />
        <View style={styles.doneContainer}>
          <View style={styles.doneIcon}>
            <Ionicons name="checkmark-circle" size={64} color={Colors.success} />
          </View>
          <Text style={styles.doneTitle}>오늘의 한 곡은{'\n'}이미 보냈어요</Text>
          <Text style={styles.doneSub}>내일 다시 보낼 수 있어요</Text>
          {state.daily.sentRecord && (
            <Card style={styles.sentCard} padding="lg">
              <Text style={styles.sentCardLabel}>오늘 보낸 곡</Text>
              <Text style={styles.sentSongTitle}>{state.daily.sentRecord.song.title}</Text>
              <Text style={styles.sentSongArtist}>{state.daily.sentRecord.song.artist}</Text>
              {state.daily.sentRecord.song.memo ? (
                <Text style={styles.sentSongMemo}>"{state.daily.sentRecord.song.memo}"</Text>
              ) : null}
            </Card>
          )}
          <Button
            label="홈으로"
            onPress={() => router.back()}
            variant="secondary"
            fullWidth
            style={styles.homeBtn}
          />
        </View>
      </SafeAreaView>
    );
  }

  const canSend = title.trim().length > 0 && artist.trim().length > 0;

  const handleSend = async () => {
    if (!canSend) return;
    setLoading(true);
    try {
      const record: SentRecord = {
        id: uuidv4(),
        song: {
          id: uuidv4(),
          title: title.trim(),
          artist: artist.trim(),
          memo: memo.trim(),
          genres,
          moods,
        },
        sentAt: new Date().toISOString(),
        targetGenres: isRandom ? [] : genres,
        targetMoods: isRandom ? [] : moods,
        isRandom,
      };
      await actions.recordSent(record);
      Alert.alert(
        '보냈어요 🎵',
        '익명의 누군가에게 곡이 전달됐어요.',
        [{ text: '확인', onPress: () => router.back() }],
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <Header title="보내기" showBack />
      <KeyboardAvoidingView
        style={styles.kav}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.sectionLabel}>어떤 곡을 보낼까요?</Text>

          {/* Song info */}
          <Card style={styles.inputCard} padding="lg">
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>곡명 *</Text>
              <TextInput
                style={styles.input}
                placeholder="곡 제목을 입력하세요"
                placeholderTextColor={Colors.textTertiary}
                value={title}
                onChangeText={setTitle}
                returnKeyType="next"
              />
            </View>

            <View style={styles.inputDivider} />

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>아티스트 *</Text>
              <TextInput
                style={styles.input}
                placeholder="아티스트명을 입력하세요"
                placeholderTextColor={Colors.textTertiary}
                value={artist}
                onChangeText={setArtist}
                returnKeyType="next"
              />
            </View>

            <View style={styles.inputDivider} />

            <View style={styles.inputGroup}>
              <View style={styles.memoLabelRow}>
                <Text style={styles.inputLabel}>한마디 메모</Text>
                <Text style={[
                  styles.charCount,
                  memo.length > MEMO_MAX && styles.charCountOver,
                ]}>
                  {memo.length}/{MEMO_MAX}
                </Text>
              </View>
              <TextInput
                style={styles.input}
                placeholder="짧게 이유를 남겨보세요 (최대 20자)"
                placeholderTextColor={Colors.textTertiary}
                value={memo}
                onChangeText={(t) => setMemo(t.slice(0, MEMO_MAX))}
                returnKeyType="done"
              />
              <View style={styles.memoExamples}>
                {['오늘 비 와서 생각났어요', '퇴근길에 딱이에요', '지금 너한테 맞을 곡'].map((ex) => (
                  <TouchableOpacity
                    key={ex}
                    onPress={() => setMemo(ex)}
                    style={styles.exampleChip}
                  >
                    <Text style={styles.exampleText}>{ex}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </Card>

          {/* Target settings */}
          <Text style={styles.sectionLabel}>누구에게 보낼까요?</Text>

          <Card padding="lg">
            <View style={styles.randomRow}>
              <View>
                <Text style={styles.randomLabel}>아무에게나 보내기</Text>
                <Text style={styles.randomSub}>취향과 무관하게 랜덤 발송</Text>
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
              <Card padding="lg" style={styles.preferenceCard}>
                <Text style={styles.preferenceTitle}>장르</Text>
                <Text style={styles.preferenceSub}>이 장르를 좋아하는 사람에게 보내요</Text>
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

              <Card padding="lg" style={styles.preferenceCard}>
                <Text style={styles.preferenceTitle}>분위기</Text>
                <Text style={styles.preferenceSub}>이 분위기를 좋아하는 사람에게 보내요</Text>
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
            label="지금 바로 보내기"
            onPress={handleSend}
            disabled={!canSend || memo.length > MEMO_MAX}
            loading={loading}
            fullWidth
            size="lg"
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  kav: { flex: 1 },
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

  inputCard: {},
  inputGroup: { gap: Spacing.xs },
  inputLabel: {
    fontSize: Typography.sm,
    fontWeight: Typography.medium,
    color: Colors.textSecondary,
  },
  input: {
    fontSize: Typography.base,
    color: Colors.textPrimary,
    paddingVertical: Spacing.xs,
    borderBottomWidth: 0,
  },
  inputDivider: {
    height: 1,
    backgroundColor: Colors.borderLight,
    marginVertical: Spacing.sm,
  },
  memoLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  charCount: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
  },
  charCountOver: { color: Colors.error },
  memoExamples: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    marginTop: Spacing.sm,
  },
  exampleChip: {
    paddingVertical: 4,
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  exampleText: {
    fontSize: Typography.xs,
    color: Colors.textSecondary,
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

  preferenceCard: {},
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
  },
  sentCard: {
    width: '100%',
    marginTop: Spacing.md,
  },
  sentCardLabel: {
    fontSize: Typography.xs,
    color: Colors.textTertiary,
    fontWeight: Typography.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: Spacing.xs,
  },
  sentSongTitle: {
    fontSize: Typography.lg,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  sentSongArtist: {
    fontSize: Typography.base,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  sentSongMemo: {
    fontSize: Typography.sm,
    color: Colors.textTertiary,
    fontStyle: 'italic',
    marginTop: Spacing.xs,
  },
  homeBtn: { marginTop: Spacing.md },
});
