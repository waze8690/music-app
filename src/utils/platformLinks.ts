import { MusicPlatform } from '../types';

interface PlatformInfo {
  label: string;
  color: string;
  bgColor: string;
  icon: string; // @expo/vector-icons name
}

export const PLATFORM_INFO: Record<MusicPlatform, PlatformInfo> = {
  spotify: {
    label: 'Spotify',
    color: '#1DB954',
    bgColor: '#E8F8EE',
    icon: 'logo-spotify',
  },
  appleMusic: {
    label: 'Apple Music',
    color: '#FC3C44',
    bgColor: '#FEE8E9',
    icon: 'musical-notes',
  },
  youtubeMusic: {
    label: 'YouTube Music',
    color: '#FF0000',
    bgColor: '#FFE8E8',
    icon: 'logo-youtube',
  },
  melon: {
    label: 'Melon',
    color: '#00CD3C',
    bgColor: '#E5FAF0',
    icon: 'musical-note',
  },
};

export function buildPlatformUrl(
  platform: MusicPlatform,
  title: string,
  artist: string,
): string {
  const query = encodeURIComponent(`${title} ${artist}`);

  switch (platform) {
    case 'spotify':
      return `https://open.spotify.com/search/${query}`;
    case 'appleMusic':
      return `https://music.apple.com/search?term=${query}`;
    case 'youtubeMusic':
      return `https://music.youtube.com/search?q=${query}`;
    case 'melon':
      return `https://www.melon.com/search/keyword/index.htm?gnb=Y&searchGnbYn=Y&ipath=srch_form&q=${query}`;
  }
}

export const PLATFORMS: MusicPlatform[] = ['spotify', 'appleMusic', 'youtubeMusic', 'melon'];
