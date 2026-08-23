import { useState, useEffect } from 'react';

export type TacticalTheme = 'command' | 'olive' | 'nightvision';

const THEME_STORAGE_KEY = 'ww2_archive_tactical_theme';

export interface ThemeConfig {
  id: TacticalTheme;
  name: string;
  badge: string;
  accentColor: string;
  description: string;
}

export const THEME_CONFIGS: Record<TacticalTheme, ThemeConfig> = {
  command: {
    id: 'command',
    name: '사령부 앰버',
    badge: '🏛️',
    accentColor: '#f59e0b',
    description: '클래식 최고 사령부의 골드 앰버 전술 HUD',
  },
  olive: {
    id: 'olive',
    name: '전술 올리브',
    badge: '🌲',
    accentColor: '#22c55e',
    description: '야전 기갑 부대의 올리브 드랩 & 카키 위장 테마',
  },
  nightvision: {
    id: 'nightvision',
    name: '나이트비전 CRT',
    badge: '📟',
    accentColor: '#4ade80',
    description: '소나실 및 레이더 관제 모니터의 야간 인광 그린',
  },
};

export function useTacticalTheme() {
  const [theme, setTheme] = useState<TacticalTheme>(() => {
    if (typeof window === 'undefined') return 'command';
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as TacticalTheme;
      return (saved && THEME_CONFIGS[saved]) ? saved : 'command';
    } catch {
      return 'command';
    }
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
      } catch {}
    }
  }, [theme]);

  const changeTheme = (newTheme: TacticalTheme) => {
    setTheme(newTheme);
  };

  return {
    theme,
    changeTheme,
    currentConfig: THEME_CONFIGS[theme],
    allThemes: Object.values(THEME_CONFIGS),
  };
}
