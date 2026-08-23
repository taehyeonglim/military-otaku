import React from 'react';
import { Shield, Clock, BookOpen, Scale, Search, Compass } from 'lucide-react';
import { TheaterId } from '../types/military';

export type ActiveTab = 'timeline' | 'catalog' | 'compare';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  selectedTheater: TheaterId;
  setSelectedTheater: (theater: TheaterId) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  compareCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedTheater,
  setSelectedTheater,
  searchQuery,
  setSearchQuery,
  compareCount,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0b0f14]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* Logo and Brand */}
          <div
            onClick={() => setActiveTab('timeline')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-900/30 group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="font-cinzel text-lg sm:text-xl font-bold tracking-wider text-slate-100 flex items-center gap-2">
                WWII <span className="text-amber-400">ARCHIVE</span>
              </div>
              <div className="text-[10px] font-mono text-slate-400 hidden sm:block tracking-wide">
                2차 세계대전 타임라인 & 결전병기 카탈로그
              </div>
            </div>
          </div>

          {/* Center Navigation Tabs */}
          <nav className="flex items-center p-1 rounded-xl bg-slate-900/90 border border-slate-800">
            <button
              onClick={() => setActiveTab('timeline')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'timeline'
                  ? 'bg-amber-500 text-slate-950 font-semibold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>전투 타임라인</span>
            </button>

            <button
              onClick={() => setActiveTab('catalog')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all ${
                activeTab === 'catalog'
                  ? 'bg-amber-500 text-slate-950 font-semibold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>결전병기 카탈로그</span>
            </button>

            <button
              onClick={() => setActiveTab('compare')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all relative ${
                activeTab === 'compare'
                  ? 'bg-amber-500 text-slate-950 font-semibold shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }`}
            >
              <Scale className="w-4 h-4" />
              <span>1:1 비교 분석</span>
              {compareCount > 0 && (
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full font-bold ${
                    activeTab === 'compare'
                      ? 'bg-slate-950 text-amber-400'
                      : 'bg-amber-500 text-slate-950'
                  }`}
                >
                  {compareCount}
                </span>
              )}
            </button>
          </nav>

          {/* Right Action / Search Bar */}
          <div className="flex items-center gap-3">
            <div className="relative hidden md:block w-48 lg:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="전투, 무기, 국가 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-900/80 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500/60 focus:ring-1 focus:ring-amber-500/50 transition-all font-mono"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-200"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Quick Theater Filter Dropdown in Navbar */}
            <div className="hidden lg:flex items-center p-1 rounded-lg bg-slate-900 border border-slate-800 text-xs">
              <span className="flex items-center gap-1 text-slate-400 px-2">
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                전선:
              </span>
              <button
                onClick={() => setSelectedTheater('all')}
                className={`px-2 py-1 rounded transition-colors ${
                  selectedTheater === 'all'
                    ? 'bg-slate-800 text-amber-300 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                전체
              </button>
              <button
                onClick={() => setSelectedTheater('european')}
                className={`px-2 py-1 rounded transition-colors ${
                  selectedTheater === 'european'
                    ? 'bg-blue-950/80 text-blue-300 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                유럽
              </button>
              <button
                onClick={() => setSelectedTheater('pacific')}
                className={`px-2 py-1 rounded transition-colors ${
                  selectedTheater === 'pacific'
                    ? 'bg-cyan-950/80 text-cyan-300 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                태평양
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
