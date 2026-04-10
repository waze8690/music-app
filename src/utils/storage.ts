import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState, UserProfile, DailyState, SentRecord, ReceivedRecord } from '../types';

const KEYS = {
  PROFILE: '@dailytune:profile',
  DAILY: '@dailytune:daily',
  SENT_HISTORY: '@dailytune:sent_history',
  RECEIVED_HISTORY: '@dailytune:received_history',
} as const;

// ─── Profile ──────────────────────────────────────────────────────────────────

export async function saveProfile(profile: UserProfile): Promise<void> {
  await AsyncStorage.setItem(KEYS.PROFILE, JSON.stringify(profile));
}

export async function loadProfile(): Promise<UserProfile | null> {
  const raw = await AsyncStorage.getItem(KEYS.PROFILE);
  return raw ? JSON.parse(raw) : null;
}

// ─── Daily State ──────────────────────────────────────────────────────────────

function todayString(): string {
  return new Date().toISOString().split('T')[0];
}

export async function loadDailyState(): Promise<DailyState> {
  const today = todayString();
  const raw = await AsyncStorage.getItem(KEYS.DAILY);
  if (!raw) return freshDailyState(today);

  const parsed: DailyState = JSON.parse(raw);
  if (parsed.date !== today) return freshDailyState(today);
  return parsed;
}

function freshDailyState(date: string): DailyState {
  return { date, hasSentToday: false, hasReceivedToday: false };
}

export async function saveDailyState(state: DailyState): Promise<void> {
  await AsyncStorage.setItem(KEYS.DAILY, JSON.stringify(state));
}

export async function markSentToday(record: SentRecord): Promise<void> {
  const state = await loadDailyState();
  await saveDailyState({ ...state, hasSentToday: true, sentRecord: record });
}

export async function markReceivedToday(record: ReceivedRecord): Promise<void> {
  const state = await loadDailyState();
  await saveDailyState({ ...state, hasReceivedToday: true, receivedRecord: record });
}

// ─── History ──────────────────────────────────────────────────────────────────

export async function loadSentHistory(): Promise<SentRecord[]> {
  const raw = await AsyncStorage.getItem(KEYS.SENT_HISTORY);
  return raw ? JSON.parse(raw) : [];
}

export async function addSentRecord(record: SentRecord): Promise<void> {
  const history = await loadSentHistory();
  await AsyncStorage.setItem(KEYS.SENT_HISTORY, JSON.stringify([record, ...history]));
}

export async function loadReceivedHistory(): Promise<ReceivedRecord[]> {
  const raw = await AsyncStorage.getItem(KEYS.RECEIVED_HISTORY);
  return raw ? JSON.parse(raw) : [];
}

export async function addReceivedRecord(record: ReceivedRecord): Promise<void> {
  const history = await loadReceivedHistory();
  await AsyncStorage.setItem(KEYS.RECEIVED_HISTORY, JSON.stringify([record, ...history]));
}

// ─── Full State Loader ─────────────────────────────────────────────────────────

export async function loadAppState(): Promise<AppState> {
  const [profile, daily, sentHistory, receivedHistory] = await Promise.all([
    loadProfile(),
    loadDailyState(),
    loadSentHistory(),
    loadReceivedHistory(),
  ]);
  return { profile, daily, sentHistory, receivedHistory };
}

export async function clearAllData(): Promise<void> {
  await AsyncStorage.multiRemove(Object.values(KEYS));
}
