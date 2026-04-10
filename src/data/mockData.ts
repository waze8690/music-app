import { Artist, Genre, Song, ReceivedRecord, SentRecord } from '../types';

// ─── Artist Pool by Genre ─────────────────────────────────────────────────────

export const ARTISTS_BY_GENRE: Record<Genre, Artist[]> = {
  '팝': [
    { id: 'pop-1', name: 'Taylor Swift', genres: ['팝'] },
    { id: 'pop-2', name: 'Ed Sheeran', genres: ['팝'] },
    { id: 'pop-3', name: 'Billie Eilish', genres: ['팝', '인디'] },
    { id: 'pop-4', name: 'Harry Styles', genres: ['팝', '록'] },
    { id: 'pop-5', name: 'Dua Lipa', genres: ['팝'] },
    { id: 'pop-6', name: 'Olivia Rodrigo', genres: ['팝', '인디'] },
    { id: 'pop-7', name: 'The Weeknd', genres: ['팝', '알앤비'] },
  ],
  '록': [
    { id: 'rock-1', name: 'Radiohead', genres: ['록', '인디'] },
    { id: 'rock-2', name: 'Arctic Monkeys', genres: ['록', '인디'] },
    { id: 'rock-3', name: 'Nirvana', genres: ['록'] },
    { id: 'rock-4', name: 'The Strokes', genres: ['록', '인디'] },
    { id: 'rock-5', name: 'Tame Impala', genres: ['록', '인디', '일렉트로닉'] },
    { id: 'rock-6', name: 'Queens of the Stone Age', genres: ['록'] },
    { id: 'rock-7', name: '장기하와 얼굴들', genres: ['록', '인디'] },
  ],
  '인디': [
    { id: 'indie-1', name: 'Bon Iver', genres: ['인디', '포크'] },
    { id: 'indie-2', name: 'Phoebe Bridgers', genres: ['인디', '포크'] },
    { id: 'indie-3', name: '혁오', genres: ['인디', '록'] },
    { id: 'indie-4', name: '이소라', genres: ['인디', '포크'] },
    { id: 'indie-5', name: 'Beach House', genres: ['인디'] },
    { id: 'indie-6', name: 'Sufjan Stevens', genres: ['인디', '포크', '클래식'] },
    { id: 'indie-7', name: '새소년', genres: ['인디', '록'] },
  ],
  '재즈': [
    { id: 'jazz-1', name: 'Miles Davis', genres: ['재즈'] },
    { id: 'jazz-2', name: 'John Coltrane', genres: ['재즈'] },
    { id: 'jazz-3', name: 'Norah Jones', genres: ['재즈', '팝'] },
    { id: 'jazz-4', name: 'Bill Evans', genres: ['재즈'] },
    { id: 'jazz-5', name: 'Chet Baker', genres: ['재즈'] },
    { id: 'jazz-6', name: 'Diana Krall', genres: ['재즈'] },
    { id: 'jazz-7', name: 'Esperanza Spalding', genres: ['재즈', '알앤비'] },
  ],
  '알앤비': [
    { id: 'rnb-1', name: 'Frank Ocean', genres: ['알앤비', '소울'] },
    { id: 'rnb-2', name: 'SZA', genres: ['알앤비'] },
    { id: 'rnb-3', name: 'Daniel Caesar', genres: ['알앤비', '소울'] },
    { id: 'rnb-4', name: 'H.E.R.', genres: ['알앤비'] },
    { id: 'rnb-5', name: 'Lucky Daye', genres: ['알앤비', '소울'] },
    { id: 'rnb-6', name: '적재', genres: ['알앤비', '인디'] },
    { id: 'rnb-7', name: 'dvsn', genres: ['알앤비'] },
  ],
  '소울': [
    { id: 'soul-1', name: 'Aretha Franklin', genres: ['소울'] },
    { id: 'soul-2', name: 'Sam Cooke', genres: ['소울'] },
    { id: 'soul-3', name: 'Marvin Gaye', genres: ['소울', '알앤비'] },
    { id: 'soul-4', name: 'Amy Winehouse', genres: ['소울', '재즈'] },
    { id: 'soul-5', name: 'Leon Bridges', genres: ['소울', '포크'] },
    { id: 'soul-6', name: 'Solange', genres: ['소울', '알앤비'] },
    { id: 'soul-7', name: 'Gary Clark Jr.', genres: ['소울', '블루스'] },
  ],
  '클래식': [
    { id: 'cls-1', name: 'Ludovico Einaudi', genres: ['클래식'] },
    { id: 'cls-2', name: 'Max Richter', genres: ['클래식'] },
    { id: 'cls-3', name: 'Yiruma', genres: ['클래식'] },
    { id: 'cls-4', name: 'Johann Sebastian Bach', genres: ['클래식'] },
    { id: 'cls-5', name: 'Frédéric Chopin', genres: ['클래식'] },
    { id: 'cls-6', name: 'Ólafur Arnalds', genres: ['클래식', '인디'] },
    { id: 'cls-7', name: 'Nils Frahm', genres: ['클래식', '일렉트로닉'] },
  ],
  '케이팝': [
    { id: 'kpop-1', name: 'BTS', genres: ['케이팝'] },
    { id: 'kpop-2', name: 'aespa', genres: ['케이팝'] },
    { id: 'kpop-3', name: 'NewJeans', genres: ['케이팝'] },
    { id: 'kpop-4', name: 'IU', genres: ['케이팝', '인디'] },
    { id: 'kpop-5', name: 'BLACKPINK', genres: ['케이팝'] },
    { id: 'kpop-6', name: 'EXO', genres: ['케이팝'] },
    { id: 'kpop-7', name: 'SHINee', genres: ['케이팝'] },
  ],
  '제이팝': [
    { id: 'jpop-1', name: 'YOASOBI', genres: ['제이팝'] },
    { id: 'jpop-2', name: 'Kenshi Yonezu', genres: ['제이팝'] },
    { id: 'jpop-3', name: 'Yorushika', genres: ['제이팝', '인디'] },
    { id: 'jpop-4', name: 'Fujii Kaze', genres: ['제이팝', '소울'] },
    { id: 'jpop-5', name: 'Aimyon', genres: ['제이팝', '포크'] },
    { id: 'jpop-6', name: 'Official髭男dism', genres: ['제이팝'] },
    { id: 'jpop-7', name: 'King Gnu', genres: ['제이팝', '록'] },
  ],
  '영화음악': [
    { id: 'ost-1', name: 'Hans Zimmer', genres: ['영화음악'] },
    { id: 'ost-2', name: 'John Williams', genres: ['영화음악'] },
    { id: 'ost-3', name: 'Ennio Morricone', genres: ['영화음악'] },
    { id: 'ost-4', name: '조성우', genres: ['영화음악'] },
    { id: 'ost-5', name: 'Carter Burwell', genres: ['영화음악'] },
    { id: 'ost-6', name: 'Jonny Greenwood', genres: ['영화음악', '클래식'] },
    { id: 'ost-7', name: 'Alexandre Desplat', genres: ['영화음악'] },
  ],
  '포크': [
    { id: 'folk-1', name: 'Bob Dylan', genres: ['포크'] },
    { id: 'folk-2', name: 'Joni Mitchell', genres: ['포크'] },
    { id: 'folk-3', name: 'Nick Drake', genres: ['포크', '인디'] },
    { id: 'folk-4', name: 'Iron & Wine', genres: ['포크', '인디'] },
    { id: 'folk-5', name: 'Fleet Foxes', genres: ['포크', '인디'] },
    { id: 'folk-6', name: '김광석', genres: ['포크'] },
    { id: 'folk-7', name: '강아솔', genres: ['포크', '인디'] },
  ],
  '일렉트로닉': [
    { id: 'elec-1', name: 'Daft Punk', genres: ['일렉트로닉'] },
    { id: 'elec-2', name: 'Four Tet', genres: ['일렉트로닉', '인디'] },
    { id: 'elec-3', name: 'Bonobo', genres: ['일렉트로닉', '재즈'] },
    { id: 'elec-4', name: 'Nicolas Jaar', genres: ['일렉트로닉', '인디'] },
    { id: 'elec-5', name: 'Jon Hopkins', genres: ['일렉트로닉'] },
    { id: 'elec-6', name: 'Bicep', genres: ['일렉트로닉'] },
    { id: 'elec-7', name: 'Floating Points', genres: ['일렉트로닉', '재즈'] },
  ],
  '힙합': [
    { id: 'hiphop-1', name: 'Kendrick Lamar', genres: ['힙합'] },
    { id: 'hiphop-2', name: 'Frank Ocean', genres: ['힙합', '알앤비'] },
    { id: 'hiphop-3', name: 'Tyler, the Creator', genres: ['힙합'] },
    { id: 'hiphop-4', name: '기리보이', genres: ['힙합'] },
    { id: 'hiphop-5', name: 'J. Cole', genres: ['힙합'] },
    { id: 'hiphop-6', name: '빈지노', genres: ['힙합'] },
    { id: 'hiphop-7', name: 'Sik-K', genres: ['힙합', '알앤비'] },
  ],
  '시티팝': [
    { id: 'citypop-1', name: '山下達郎 (Tatsuro Yamashita)', genres: ['시티팝'] },
    { id: 'citypop-2', name: '竹内まりや (Mariya Takeuchi)', genres: ['시티팝'] },
    { id: 'citypop-3', name: '松原みき (Miki Matsubara)', genres: ['시티팝'] },
    { id: 'citypop-4', name: '大貫妙子 (Taeko Ohnuki)', genres: ['시티팝'] },
    { id: 'citypop-5', name: '杏里 (Anri)', genres: ['시티팝'] },
    { id: 'citypop-6', name: '吉田美奈子 (Minako Yoshida)', genres: ['시티팝'] },
    { id: 'citypop-7', name: 'MAMAMOO', genres: ['시티팝', '케이팝'] },
  ],
  '월드뮤직': [
    { id: 'world-1', name: 'Cesária Évora', genres: ['월드뮤직'] },
    { id: 'world-2', name: 'Buena Vista Social Club', genres: ['월드뮤직'] },
    { id: 'world-3', name: 'Youssou N\'Dour', genres: ['월드뮤직'] },
    { id: 'world-4', name: 'Caetano Veloso', genres: ['월드뮤직'] },
    { id: 'world-5', name: 'Nusrat Fateh Ali Khan', genres: ['월드뮤직'] },
    { id: 'world-6', name: 'Tinariwen', genres: ['월드뮤직'] },
    { id: 'world-7', name: 'Sour Soul', genres: ['월드뮤직'] },
  ],
};

// ─── Mock Songs for Matching ──────────────────────────────────────────────────

export const MOCK_SONGS: Song[] = [
  { id: 's1', title: 'Blinding Lights', artist: 'The Weeknd', memo: '야간 드라이브에 딱이에요', genres: ['팝', '알앤비'], moods: ['드라이브', '도시적인'] },
  { id: 's2', title: 'Bohemian Rhapsody', artist: 'Queen', memo: '인생의 명곡', genres: ['록'], moods: ['벅찬'] },
  { id: 's3', title: 'Ivy', artist: 'Frank Ocean', memo: '새벽에 혼자 듣기 좋아요', genres: ['알앤비', '인디'], moods: ['새벽', '쓸쓸한'] },
  { id: 's4', title: 'Re: Stacks', artist: 'Bon Iver', memo: '겨울에 어울리는 곡', genres: ['인디', '포크'], moods: ['겨울감성', '쓸쓸한'] },
  { id: 's5', title: 'Neon Gravestones', artist: 'twenty one pilots', memo: '깊이 있어요', genres: ['인디', '록'], moods: ['혼자 있고 싶은 날'] },
  { id: 's6', title: 'Pink + White', artist: 'Frank Ocean', memo: '따뜻한 느낌', genres: ['알앤비', '인디'], moods: ['따뜻한', '여름밤'] },
  { id: 's7', title: 'Plastic Love', artist: '竹内まりや', memo: '시티팝의 정석', genres: ['시티팝'], moods: ['도시적인', '드라이브'] },
  { id: 's8', title: 'Rainy Day', artist: 'IU', memo: '비 오는 날 딱', genres: ['케이팝', '인디'], moods: ['비 오는 날', '차분한'] },
  { id: 's9', title: 'Fly Me to the Moon', artist: 'Frank Sinatra', memo: '클래식 재즈', genres: ['재즈'], moods: ['차분한', '따뜻한'] },
  { id: 's10', title: 'Experience', artist: 'Ludovico Einaudi', memo: '감정이 차오를 때', genres: ['클래식'], moods: ['벅찬', '몽환적인'] },
  { id: 's11', title: 'Snowman', artist: 'Sia', memo: '겨울 감성 가득', genres: ['팝'], moods: ['겨울감성', '사랑'] },
  { id: 's12', title: 'Feels Like Summer', artist: 'Childish Gambino', memo: '여름밤 산책할 때', genres: ['힙합', '알앤비'], moods: ['여름밤', '산책'] },
];

// ─── Matching Logic ───────────────────────────────────────────────────────────

import { Genre as G, Mood } from '../types';

export function matchSong(
  preferredGenres: G[],
  preferredMoods: Mood[],
  isRandom: boolean,
): Song {
  if (isRandom || (preferredGenres.length === 0 && preferredMoods.length === 0)) {
    return MOCK_SONGS[Math.floor(Math.random() * MOCK_SONGS.length)];
  }

  const scored = MOCK_SONGS.map((song) => {
    let score = 0;
    (song.genres ?? []).forEach((g) => { if (preferredGenres.includes(g)) score += 2; });
    (song.moods ?? []).forEach((m) => { if (preferredMoods.includes(m)) score += 1; });
    return { song, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((s) => s.score === scored[0].score);
  return top[Math.floor(Math.random() * top.length)].song;
}

// ─── Artist List Helpers ──────────────────────────────────────────────────────

export function getArtistsForGenres(genres: G[]): Artist[] {
  if (genres.length === 0) {
    return Object.values(ARTISTS_BY_GENRE).flat();
  }
  const seen = new Set<string>();
  const result: Artist[] = [];
  genres.forEach((g) => {
    (ARTISTS_BY_GENRE[g] ?? []).forEach((a) => {
      if (!seen.has(a.id)) {
        seen.add(a.id);
        result.push(a);
      }
    });
  });
  return result;
}
