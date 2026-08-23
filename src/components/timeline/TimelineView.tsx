import React, { useState } from 'react';
import { Battle, TheaterId, Weapon } from '../../types/military';
import { filterBattles, THEATERS_DATA, getWeaponsForBattle, BATTLES_DATA } from '../../data';
import { BattleDetailModal } from './BattleDetailModal';
import { FlagBadge } from '../common/FlagBadge';
import {
  Calendar,
  MapPin,
  ChevronRight,
  Globe2,
  Crosshair,
  Flame,
  Shield,
} from 'lucide-react';

interface TimelineViewProps {
  selectedTheater: TheaterId;
  setSelectedTheater: (theater: TheaterId) => void;
  searchQuery: string;
  onSelectWeapon?: (weapon: Weapon) => void;
}

export const TimelineView: React.FC<TimelineViewProps> = ({
  selectedTheater,
  setSelectedTheater,
  searchQuery,
  onSelectWeapon,
}) => {
  const [activeBattleModal, setActiveBattleModal] = useState<Battle | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | 'all'>('all');

  const battles = filterBattles(selectedTheater, searchQuery);
  const years = [1939, 1940, 1941, 1942, 1943, 1944, 1945];

  const displayedBattles = selectedYear === 'all'
    ? battles
    : battles.filter((b) => b.year === selectedYear);

  const theaterMeta = THEATERS_DATA.find((t) => t.id === selectedTheater);

  const outcomeColors = {
    decisive_allied_victory: 'border-emerald-500/50 text-emerald-300 bg-emerald-950/40',
    allied_victory: 'border-blue-500/50 text-blue-300 bg-blue-950/40',
    axis_victory: 'border-red-500/50 text-red-300 bg-red-950/40',
    stalemate: 'border-amber-500/50 text-amber-300 bg-amber-950/40',
  };

  const euroCount = BATTLES_DATA.filter((b) => b.theaterId === 'european').length;
  const pacificCount = BATTLES_DATA.filter((b) => b.theaterId === 'pacific').length;

  return (
    <div className="space-y-8">
      {/* Theater Selection & Description Hero Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8 backdrop-blur-xl">
        <div className="relative z-10 space-y-5">
          {/* Theater Switcher Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setSelectedTheater('all')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-medium transition-all ${
                selectedTheater === 'all'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Globe2 className="w-4 h-4" />
              <span>전체 전역 ({BATTLES_DATA.length}개 결전)</span>
            </button>

            <button
              onClick={() => setSelectedTheater('european')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-medium transition-all ${
                selectedTheater === 'european'
                  ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-600/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span>⚔️ 유럽 전선 ({euroCount}개 전투)</span>
            </button>

            <button
              onClick={() => setSelectedTheater('pacific')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-mono font-medium transition-all ${
                selectedTheater === 'pacific'
                  ? 'bg-cyan-600 text-white font-bold shadow-lg shadow-cyan-600/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span>🌊 태평양 전선 ({pacificCount}개 해전/상륙전)</span>
            </button>
          </div>

          {/* Current Theater Details */}
          {theaterMeta ? (
            <div className="space-y-2.5 pt-1">
              <div className="flex items-center gap-3">
                <h1 className="text-xl sm:text-2xl font-bold font-cinzel text-slate-100">
                  {theaterMeta.koreanName}
                </h1>
                <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-slate-800 text-amber-400 border border-slate-700">
                  {theaterMeta.timeframe}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                {theaterMeta.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {theaterMeta.keyFronts.map((front, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-800/90 text-slate-300 border border-slate-700/80"
                  >
                    • {front}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-1.5 pt-1">
              <h1 className="text-xl sm:text-2xl font-bold font-cinzel text-slate-100">
                2차 세계대전 주요 전투 연대기 (1939 ~ 1945)
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
                인류 역사상 최대의 총력전이었던 2차 세계대전의 서부/동부 유럽 전선과 태평양 도서 해전을 아우르는 핵심 결전 연표입니다. 전투를 클릭하여 투입된 무기 및 전황 분석을 확인하세요.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Year Filter Quick Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        <button
          onClick={() => setSelectedYear('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium shrink-0 transition-all ${
            selectedYear === 'all'
              ? 'bg-slate-700 text-amber-300 font-bold border border-amber-500/50'
              : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          전체 연도 ({displayedBattles.length})
        </button>
        {years.map((yr) => {
          const countInYear = battles.filter((b) => b.year === yr).length;
          return (
            <button
              key={yr}
              onClick={() => setSelectedYear(yr)}
              disabled={countInYear === 0}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium shrink-0 transition-all ${
                selectedYear === yr
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md'
                  : countInYear > 0
                  ? 'bg-slate-900/60 text-slate-300 hover:text-slate-100 border border-slate-800'
                  : 'bg-slate-900/30 text-slate-600 border border-slate-900 opacity-50 cursor-not-allowed'
              }`}
            >
              {yr}년 ({countInYear})
            </button>
          );
        })}
      </div>

      {/* Chronological Timeline Container */}
      {displayedBattles.length > 0 ? (
        <div className="relative border-l-2 border-slate-800/80 ml-3 sm:ml-8 pl-5 sm:pl-10 space-y-8">
          {displayedBattles.map((battle) => {
            const weapons = getWeaponsForBattle(battle);
            return (
              <div key={battle.id} className="relative group">
                {/* Timeline Pin/Dot */}
                <div className="absolute -left-[27px] sm:-left-[47px] top-6 w-5 h-5 rounded-full bg-slate-950 border-2 border-amber-500 flex items-center justify-center group-hover:scale-125 group-hover:bg-amber-500 transition-all shadow-md">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 group-hover:bg-slate-950" />
                </div>

                {/* Battle Card */}
                <div className="military-panel rounded-2xl p-5 sm:p-6 transition-all duration-300 group-hover:border-amber-500/40 group-hover:shadow-xl group-hover:shadow-amber-500/5">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
                    {/* Left Main Content */}
                    <div className="space-y-3 flex-1">
                      {/* Meta Top Line */}
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold">
                          {battle.theaterId === 'european' ? '유럽 전선' : '태평양 전선'}
                        </span>
                        <span className="flex items-center gap-1 text-slate-400">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                          {battle.dateRange}
                        </span>
                        <span className="flex items-center gap-1 text-slate-400">
                          <MapPin className="w-3.5 h-3.5 text-slate-500" />
                          {battle.location}
                        </span>
                      </div>

                      {/* Battle Title */}
                      <div>
                        <h3
                          onClick={() => setActiveBattleModal(battle)}
                          className="text-lg sm:text-xl font-bold text-slate-100 group-hover:text-amber-300 transition-colors cursor-pointer"
                        >
                          {battle.koreanName}
                        </h3>
                        <div className="text-xs text-slate-400 font-mono">{battle.name}</div>
                      </div>

                      {/* Significance & Description */}
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                        {battle.significance}
                      </p>

                      {/* Combatants and Outcome */}
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-mono text-blue-400">연합:</span>
                          <div className="flex gap-1">
                            {battle.participants.allies.map((c) => (
                              <FlagBadge key={c} country={c} size="sm" showName={false} />
                            ))}
                          </div>
                        </div>

                        <span className="text-slate-600 text-xs">vs</span>

                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-mono text-red-400">추축:</span>
                          <div className="flex gap-1">
                            {battle.participants.axis.map((c) => (
                              <FlagBadge key={c} country={c} size="sm" showName={false} />
                            ))}
                          </div>
                        </div>

                        <span className={`text-xs font-mono px-2.5 py-0.5 rounded-md border ml-auto ${outcomeColors[battle.outcome]}`}>
                          {battle.outcomeTitle}
                        </span>
                      </div>
                    </div>

                    {/* Right: Key Weapons Mini-panel */}
                    <div className="lg:w-72 shrink-0 bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between">
                      <div>
                        <div className="text-xs font-mono text-amber-400 font-bold mb-2 flex items-center justify-between">
                          <span className="flex items-center gap-1">
                            <Crosshair className="w-3.5 h-3.5" />
                            투입 결전병기
                          </span>
                          <span className="text-[11px] text-slate-400 font-normal">{weapons.length}종</span>
                        </div>
                        <div className="space-y-1.5">
                          {weapons.map((w) => (
                            <div
                              key={w.id}
                              onClick={() => onSelectWeapon && onSelectWeapon(w)}
                              className="flex items-center justify-between p-2 rounded-lg bg-slate-800/50 hover:bg-slate-800 text-xs text-slate-300 hover:text-amber-300 cursor-pointer transition-colors group/w"
                            >
                              <div className="flex items-center gap-1.5 truncate">
                                <FlagBadge country={w.country} size="sm" showName={false} />
                                <span className="truncate font-medium">{w.koreanName}</span>
                              </div>
                              <span className="text-[10px] font-mono text-slate-400 ml-1 shrink-0 group-hover/w:text-amber-400">
                                {w.category.split(' ')[0]}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        onClick={() => setActiveBattleModal(battle)}
                        className="mt-4 flex items-center justify-center gap-1 w-full py-2 rounded-lg bg-slate-800/90 hover:bg-amber-500 hover:text-slate-950 text-xs font-mono text-slate-300 transition-all font-bold"
                      >
                        <Flame className="w-3.5 h-3.5 text-amber-400 group-hover:text-slate-950" />
                        <span>전투 상세 분석</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-16 bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl">
          <Shield className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-400 text-sm font-mono">검색 조건에 일치하는 전투가 없습니다.</p>
          <button
            onClick={() => {
              setSelectedTheater('all');
              setSelectedYear('all');
            }}
            className="mt-3 text-xs text-amber-400 underline font-mono"
          >
            필터 초기화
          </button>
        </div>
      )}

      {/* Battle Detail Modal */}
      <BattleDetailModal
        battle={activeBattleModal}
        onClose={() => setActiveBattleModal(null)}
        onSelectWeapon={(w) => {
          setActiveBattleModal(null);
          if (onSelectWeapon) onSelectWeapon(w);
        }}
      />
    </div>
  );
};
