import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { UserProfile, DailyState, SentRecord, ReceivedRecord, Genre, Mood } from '../types';
import {
  loadProfile, saveProfile,
  loadDailyState, saveDailyState,
  loadSentHistory, addSentRecord,
  loadReceivedHistory, addReceivedRecord,
} from '../utils/storage';
import { getDeviceId } from '../utils/deviceId';

// ─── State ────────────────────────────────────────────────────────────────────

interface AppState {
  initialized: boolean;
  profile: UserProfile | null;
  daily: DailyState;
  sentHistory: SentRecord[];
  receivedHistory: ReceivedRecord[];
}

const todayString = () => new Date().toISOString().split('T')[0];

const initialState: AppState = {
  initialized: false,
  profile: null,
  daily: { date: todayString(), hasSentToday: false, hasReceivedToday: false },
  sentHistory: [],
  receivedHistory: [],
};

// ─── Actions ──────────────────────────────────────────────────────────────────

type Action =
  | { type: 'INIT'; payload: Omit<AppState, 'initialized'> }
  | { type: 'SET_PROFILE'; payload: UserProfile }
  | { type: 'SET_DAILY'; payload: DailyState }
  | { type: 'ADD_SENT'; payload: SentRecord }
  | { type: 'ADD_RECEIVED'; payload: ReceivedRecord };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'INIT':
      return { ...state, ...action.payload, initialized: true };
    case 'SET_PROFILE':
      return { ...state, profile: action.payload };
    case 'SET_DAILY':
      return { ...state, daily: action.payload };
    case 'ADD_SENT':
      return { ...state, sentHistory: [action.payload, ...state.sentHistory] };
    case 'ADD_RECEIVED':
      return { ...state, receivedHistory: [action.payload, ...state.receivedHistory] };
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

interface AppContextValue {
  state: AppState;
  actions: {
    completeOnboarding: (data: {
      genres: Genre[];
      moods: Mood[];
      artists: string[];
      receiveTime: string;
    }) => Promise<void>;
    updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
    recordSent: (record: SentRecord) => Promise<void>;
    recordReceived: (record: ReceivedRecord) => Promise<void>;
  };
}

const AppContext = createContext<AppContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    (async () => {
      const [profile, daily, sentHistory, receivedHistory] = await Promise.all([
        loadProfile(),
        loadDailyState(),
        loadSentHistory(),
        loadReceivedHistory(),
      ]);
      dispatch({ type: 'INIT', payload: { profile, daily, sentHistory, receivedHistory } });
    })();
  }, []);

  const completeOnboarding = useCallback(async (data: {
    genres: Genre[];
    moods: Mood[];
    artists: string[];
    receiveTime: string;
  }) => {
    const deviceId = await getDeviceId();
    const profile: UserProfile = {
      deviceId,
      onboardingCompleted: true,
      preferredGenres: data.genres,
      preferredMoods: data.moods,
      preferredArtists: data.artists,
      receiveTime: data.receiveTime,
      notificationsEnabled: false,
      createdAt: new Date().toISOString(),
    };
    await saveProfile(profile);
    dispatch({ type: 'SET_PROFILE', payload: profile });
  }, []);

  const updateProfile = useCallback(async (updates: Partial<UserProfile>) => {
    if (!state.profile) return;
    const updated = { ...state.profile, ...updates };
    await saveProfile(updated);
    dispatch({ type: 'SET_PROFILE', payload: updated });
  }, [state.profile]);

  const recordSent = useCallback(async (record: SentRecord) => {
    await addSentRecord(record);
    const daily = { ...state.daily, hasSentToday: true, sentRecord: record };
    await saveDailyState(daily);
    dispatch({ type: 'SET_DAILY', payload: daily });
    dispatch({ type: 'ADD_SENT', payload: record });
  }, [state.daily]);

  const recordReceived = useCallback(async (record: ReceivedRecord) => {
    await addReceivedRecord(record);
    const daily = { ...state.daily, hasReceivedToday: true, receivedRecord: record };
    await saveDailyState(daily);
    dispatch({ type: 'SET_DAILY', payload: daily });
    dispatch({ type: 'ADD_RECEIVED', payload: record });
  }, [state.daily]);

  return (
    <AppContext.Provider value={{
      state,
      actions: { completeOnboarding, updateProfile, recordSent, recordReceived },
    }}>
      {children}
    </AppContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
