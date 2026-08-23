import React, { useState, useRef, useEffect } from 'react';
import {
  Shield,
  Clock,
  BookOpen,
  Scale,
  Search,
  Compass,
  X,
  Volume2,
  VolumeX,
  GitFork,
  Bot,
  Award,
  Palette,
  Check,
} from 'lucide-react';
import { soundEngine } from '../utils/sound';
import { useTacticalTheme, TacticalTheme } from '../utils/theme';

export type ActiveTab = 'timeline' | 'warroom' | 'catalog' | 'techtree' | 'compare';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  compareCount: number;
  onOpenCommandPalette: () => void;
  onOpenAiAnalyst: () => void;
  onOpenQuiz: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  compareCount,
  onOpenCommandPalette,
  onOpenAiAnalyst,
  onOpenQuiz,
}) => {
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(soundEngine.isEnabled());
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);

  const { theme, changeTheme, allThemes } = useTacticalTheme();

  // Close theme menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setShowThemeMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleToggleSound = () => {
    const newState = soundEngine.toggle();
    setSoundEnabled(newState);
  };

  const handleTabClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    soundEngine.playClick();
  };

  const handleSelectTheme = (themeId: TacticalTheme) => {
    changeTheme(themeId);
    setShowThemeMenu(false);
    soundEngine.playTacticalBlip(900, 0.04);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0b0f14]/95 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
          {/* Logo and Brand */}
          <div
            onClick={() => handleTabClick('timeline')}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-900/30 group-hover:scale-105 transition-transform">
              <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="font-cinzel text-base sm:text-xl font-bold tracking-wider text-slate-100 flex items-center gap-1.5">
                WWII <span className="text-amber-400">ARCHIVE</span>
              </div>
              <div className="text-[10px] font-mono text-slate-400 hidden sm:block tracking-wide">
                2차 세계대전 타임라인 & 결전병기 카탈로그
              </div>
            </div>
          </div>

          {/* Center Navigation Tabs */}
          <nav className="flex items-center p-1 rounded-xl bg-slate-900/90 border border-slate-800 shrink-0 overflow-x-auto max-w-full">
            <button
              onClick={() => handleTabClick('timeline')}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all shrink-0 ${
                activeTab === 'timeline'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>연표</span>
            </button>

            <button
              onClick={() => handleTabClick('warroom')}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all shrink-0 ${
                activeTab === 'warroom'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>상황실</span>
            </button>

            <button
              onClick={() => handleTabClick('catalog')}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all shrink-0 ${
                activeTab === 'catalog'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>병기 도감</span>
            </button>

            <button
              onClick={() => handleTabClick('techtree')}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all shrink-0 ${
                activeTab === 'techtree'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <GitFork className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>기술 계통도</span>
            </button>

            <button
              onClick={() => handleTabClick('compare')}
              className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all relative shrink-0 ${
                activeTab === 'compare'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Scale className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>비교실</span>
              {compareCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-amber-400 text-slate-950 text-[10px] font-bold flex items-center justify-center font-mono">
                  {compareCount}
                </span>
              )}
            </button>
          </nav>

          {/* Right Action Tools: AI What-If + Quiz + Theme + Sound + Command Palette */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* AI War Analyst Button */}
            <button
              onClick={() => {
                onOpenAiAnalyst();
                soundEngine.playSonarPing();
              }}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/40 text-amber-400 hover:bg-amber-500/20 text-xs font-mono font-bold transition-all shadow-sm"
              title="AI 전술 사관 & What-If 시뮬레이터"
            >
              <Bot className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">AI 전술관</span>
            </button>

            {/* Military Trivia Quiz Button */}
            <button
              onClick={() => {
                onOpenQuiz();
                soundEngine.playClick();
              }}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-300 hover:text-amber-300 hover:border-amber-500/50 text-xs font-mono transition-all"
              title="밀리터리 고증 퀴즈 & 계급 인증"
            >
              <Award className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden lg:inline">고증 퀴즈</span>
            </button>

            {/* Tactical Visual Theme Mode Switcher Popover */}
            <div className="relative" ref={themeMenuRef}>
              <button
                onClick={() => {
                  setShowThemeMenu(!showThemeMenu);
                  soundEngine.playClick();
                }}
                className={`p-2 rounded-xl border text-xs font-mono flex items-center gap-1 transition-all ${
                  showThemeMenu
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-amber-300 hover:border-slate-700'
                }`}
                title="전술 비주얼 테마 변경"
              >
                <Palette className="w-4 h-4" />
              </button>

              {/* Theme Menu Dropdown */}
              {showThemeMenu && (
                <div className="absolute right-0 top-full mt-2 w-56 p-2 rounded-2xl bg-slate-950/95 border border-slate-700 shadow-2xl backdrop-blur-xl z-50 animate-in fade-in zoom-in-95 duration-150 space-y-1">
                  <div className="px-2.5 py-1.5 text-[10px] font-mono text-slate-400 font-bold border-b border-slate-800 uppercase tracking-wider">
                    전술 비주얼 테마
                  </div>
                  {allThemes.map((t) => {
                    const isCurrent = theme === t.id;
                    return (
                      <button
                        key={t.id}
                        onClick={() => handleSelectTheme(t.id)}
                        className={`w-full text-left p-2 rounded-xl text-xs font-mono flex items-center justify-between transition-all ${
                          isCurrent
                            ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40'
                            : 'text-slate-300 hover:bg-slate-900 hover:text-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{t.badge}</span>
                          <div>
                            <div>{t.name}</div>
                            <div className="text-[10px] text-slate-500 truncate font-normal">
                              {t.description.split(' ')[0]}
                            </div>
                          </div>
                        </div>
                        {isCurrent && <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick Command Palette Button (Cmd+K) */}
            <button
              onClick={() => {
                onOpenCommandPalette();
                soundEngine.playClick();
              }}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 text-xs font-mono text-slate-400 hover:text-amber-300 hover:border-amber-500/50 transition-all shadow-inner"
              title="빠른 검색 (Cmd+K / Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-amber-400" />
              <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] text-slate-300 border border-slate-700">⌘K</kbd>
            </button>

            {/* Sound FX Toggle Button */}
            <button
              onClick={handleToggleSound}
              className={`p-2 rounded-xl border transition-all ${
                soundEnabled
                  ? 'bg-amber-500/10 border-amber-500/40 text-amber-400 shadow-sm'
                  : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
              }`}
              title={soundEnabled ? '전술 음향 활성화 (클릭하여 음소거)' : '전술 음향 비활성화 (클릭하여 켜기)'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Mobile Search Button */}
            <button
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="md:hidden p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200"
            >
              {showMobileSearch ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Expandable Bar */}
        {showMobileSearch && (
          <div className="md:hidden py-3 border-t border-slate-800/80 animate-in slide-in-from-top-2 duration-200">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="결전병기 또는 전투 검색..."
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-9 pr-8 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 font-mono"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
