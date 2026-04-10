// ─── Domain Types ────────────────────────────────────────────────────────────

export type Genre =
  | '팝' | '록' | '인디' | '재즈' | '알앤비' | '소울'
  | '클래식' | '케이팝' | '제이팝' | '영화음악' | '포크'
  | '일렉트로닉' | '힙합' | '시티팝' | '월드뮤직';

export type Mood =
  | '새벽' | '비 오는 날' | '산책' | '드라이브' | '벅찬'
  | '쓸쓸한' | '몽환적인' | '따뜻한' | '차분한' | '도시적인'
  | '사랑' | '이별' | '여름밤' | '겨울감성' | '혼자 있고 싶은 날';

export type MusicPlatform = 'spotify' | 'appleMusic' | 'youtubeMusic' | 'melon';

export interface Artist {
  id: string;
  name: string;
  genres: Genre[];
  imageUrl?: string;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  memo: string; // max 20 chars
  genres?: Genre[];
  moods?: Mood[];
}

export interface SentRecord {
  id: string;
  song: Song;
  sentAt: string; // ISO date string
  targetGenres: Genre[];
  targetMoods: Mood[];
  isRandom: boolean;
}

export interface ReceivedRecord {
  id: string;
  song: Song;
  receivedAt: string; // ISO date string
  fromGenres: Genre[];
  fromMoods: Mood[];
}

// ─── User Profile ─────────────────────────────────────────────────────────────

export interface UserProfile {
  deviceId: string;
  onboardingCompleted: boolean;
  preferredGenres: Genre[];
  preferredMoods: Mood[];
  preferredArtists: string[]; // artist names
  receiveTime: string; // "HH:MM" format, e.g. "20:00"
  notificationsEnabled: boolean;
  createdAt: string;
}

// ─── Daily State ──────────────────────────────────────────────────────────────

export interface DailyState {
  date: string; // "YYYY-MM-DD"
  hasSentToday: boolean;
  hasReceivedToday: boolean;
  sentRecord?: SentRecord;
  receivedRecord?: ReceivedRecord;
}

// ─── App State ────────────────────────────────────────────────────────────────

export interface AppState {
  profile: UserProfile | null;
  daily: DailyState;
  sentHistory: SentRecord[];
  receivedHistory: ReceivedRecord[];
}

// ─── Receive Settings ─────────────────────────────────────────────────────────

export interface ReceiveSettings {
  receiveTime: string;
  genres: Genre[];
  moods: Mood[];
  isRandom: boolean;
}

// ─── Send Form ────────────────────────────────────────────────────────────────

export interface SendForm {
  title: string;
  artist: string;
  memo: string;
  targetGenres: Genre[];
  targetMoods: Mood[];
  isRandom: boolean;
  scheduledTime: string | null; // null = send now
}
