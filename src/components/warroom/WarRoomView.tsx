import React, { useState } from 'react';
import { BATTLES_DATA, WEAPONS_DATA, getWeaponsForBattle } from '../../data';
import { Battle, Weapon, TheaterId } from '../../types/military';
import { FlagBadge } from '../common/FlagBadge';
import { TacticalMapView } from './TacticalMapView';
import {
  Compass,
  Calendar,
  Flame,
  Shield,
  Crosshair,
  ChevronRight,
  Maximize2,
  Map,
  LayoutGrid,
} from 'lucide-react';
import { soundEngine } from '../../utils/sound';

interface WarRoomViewProps {
  onSelectBattle: (battle: Battle) => void;
  onSelectWeapon: (weapon: Weapon) => void;
}

export const WarRoomView: React.FC<WarRoomViewProps> = ({
  onSelectBattle,
  onSelectWeapon,
}) => {
  const [subView, setSubView] = useState<'map' | 'grid'>('map');
  const [selectedTheater, setSelectedTheater] = useState<TheaterId>('all');
  const [activeBattleId, setActiveBattleId] = useState<string>('stalingrad');

  const filteredBattles = BATTLES_DATA.filter((b) =>
    selectedTheater === 'all' ? true : b.theaterId === selectedTheater
  );

  const currentBattle = BATTLES_DATA.find((b) => b.id === activeBattleId) || BATTLES_DATA[0];
  const deployedWeapons = getWeaponsForBattle(currentBattle);

  const totalBattles = BATTLES_DATA.length;
  const totalWeapons = WEAPONS_DATA.length;

  const handleSelectBattleCard = (b: Battle) => {
    setActiveBattleId(b.id);
    soundEngine.playTacticalBlip(750, 0.04);
  };

  return (
    <div className="space-y-8">
      {/* War Room Header */}
      <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs mb-1">
              <Compass className="w-4 h-4 animate-spin-slow" />
              <span>전술 작전 상황실 (WAR ROOM TACTICAL HEADQUARTERS)</span>
            </div>
            <h1 className="text-xl sm:text-3xl font-bold font-cinzel text-slate-100">
              글로벌 전역 인터랙티브 전술 맵 & 전황 분석
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
              1939년부터 1945년까지 서부/동부 유럽, 지중해 및 태평양 전선의 주요 결전 위치와 전황 변화, 투입된 결전병기를 한눈에 조망합니다.
            </p>
          </div>

          {/* Subview Toggle Buttons: Tactical Map vs Grid */}
          <div className="flex items-center gap-2 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800 shrink-0">
            <button
              onClick={() => {
                setSubView('map');
                soundEngine.playClick();
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                subView === 'map'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>전술 지도 모드</span>
            </button>
            <button
              onClick={() => {
                setSubView('grid');
                soundEngine.playClick();
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                subView === 'grid'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>전장 목록 브리핑</span>
            </button>
          </div>
        </div>

        {/* Global Statistics Ticker */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-slate-800/80 font-mono text-xs">
          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-500 text-[10px]">전선 아카이브 전투</div>
            <div className="text-amber-400 font-bold text-base mt-0.5">{totalBattles}개 주요 결전</div>
          </div>
          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-500 text-[10px]">아카이브 결전병기</div>
            <div className="text-sky-400 font-bold text-base mt-0.5">{totalWeapons}종 정밀 고증</div>
          </div>
          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-500 text-[10px]">주요 참전국</div>
            <div className="text-emerald-400 font-bold text-base mt-0.5">5대 열강 (미/독/소/영/일)</div>
          </div>
          <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800">
            <div className="text-slate-500 text-[10px]">전쟁 기간</div>
            <div className="text-purple-400 font-bold text-base mt-0.5">1939 ~ 1945 (6개년)</div>
          </div>
        </div>
      </div>

      {/* Main View Selection: Map View or Grid View */}
      {subView === 'map' ? (
        <TacticalMapView
          onSelectBattle={onSelectBattle}
          onSelectWeapon={onSelectWeapon}
        />
      ) : (
        <div className="space-y-6">
          {/* Theater Filter Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setSelectedTheater('all');
                soundEngine.playClick();
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                selectedTheater === 'all'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-lg shadow-amber-500/20'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              전체 전역 ({BATTLES_DATA.length})
            </button>
            <button
              onClick={() => {
                setSelectedTheater('european');
                soundEngine.playClick();
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                selectedTheater === 'european'
                  ? 'bg-blue-600 text-white font-bold shadow-lg shadow-blue-600/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              ⚔️ 유럽 전선 ({BATTLES_DATA.filter((b) => b.theaterId === 'european').length})
            </button>
            <button
              onClick={() => {
                setSelectedTheater('pacific');
                soundEngine.playClick();
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                selectedTheater === 'pacific'
                  ? 'bg-cyan-600 text-white font-bold shadow-lg shadow-cyan-600/30'
                  : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
              }`}
            >
              🌊 태평양 전선 ({BATTLES_DATA.filter((b) => b.theaterId === 'pacific').length})
            </button>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Strategic Battle Pins Grid (7 Cols) */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-sm font-bold font-mono text-slate-300 flex items-center gap-2">
                  <Flame className="w-4 h-4 text-amber-400" />
                  <span>전장 목록 (클릭하여 전황 및 배치 병기 분석)</span>
                </h3>
                <span className="text-xs font-mono text-slate-500">{filteredBattles.length}개 결전</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[680px] overflow-y-auto pr-1">
                {filteredBattles.map((b) => {
                  const isActive = b.id === activeBattleId;
                  const isEuro = b.theaterId === 'european';
                  return (
                    <div
                      key={b.id}
                      onClick={() => handleSelectBattleCard(b)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        isActive
                          ? 'bg-slate-900/95 border-amber-500/80 shadow-lg shadow-amber-500/10 scale-[1.02]'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/40'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-md border ${
                            isEuro
                              ? 'bg-blue-950/50 text-blue-300 border-blue-800/40'
                              : 'bg-cyan-950/50 text-cyan-300 border-cyan-800/40'
                          }`}
                        >
                          {isEuro ? '유럽' : '태평양'} • {b.year}년
                        </span>
                        <span className="text-xs font-mono text-slate-500">{b.month}월</span>
                      </div>

                      <h4 className="text-sm font-bold text-slate-100 truncate">{b.koreanName}</h4>
                      <div className="text-[11px] font-mono text-slate-400 truncate mt-0.5">{b.location}</div>

                      <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-800/60 text-[11px] font-mono">
                        <div className="flex items-center gap-1">
                          {b.participants.allies.slice(0, 2).map((c) => (
                            <FlagBadge key={c} country={c} size="sm" showName={false} />
                          ))}
                          <span className="text-slate-600">vs</span>
                          {b.participants.axis.slice(0, 2).map((c) => (
                            <FlagBadge key={c} country={c} size="sm" showName={false} />
                          ))}
                        </div>
                        <span className="text-amber-400 flex items-center gap-0.5">
                          병기 {b.keyWeaponIds.length}종
                          <ChevronRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Focused Battle Details Panel (5 Cols) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="military-panel rounded-2xl p-5 sm:p-6 space-y-5 sticky top-20">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-mono font-bold">
                      {currentBattle.theaterId === 'european' ? '유럽 전선' : '태평양 전선'}
                    </span>
                    <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" />
                      {currentBattle.dateRange}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-100">{currentBattle.koreanName}</h3>
                  <div className="text-xs text-slate-400 font-mono">{currentBattle.name}</div>
                </div>

                <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed">
                  <strong className="text-amber-400 block mb-1 font-mono">전략적 의의:</strong>
                  {currentBattle.significance}
                </div>

                <div className="bg-red-950/20 p-3.5 rounded-xl border border-red-900/30 text-xs text-slate-300 font-mono">
                  <div className="flex items-center gap-1.5 text-red-400 font-bold mb-1">
                    <Shield className="w-3.5 h-3.5" />
                    사상자 및 전력 손실
                  </div>
                  <p className="text-[11px] text-slate-300 leading-relaxed">{currentBattle.casualties}</p>
                </div>

                <div>
                  <div className="text-xs font-mono text-amber-400 font-bold mb-2 flex items-center justify-between">
                    <span className="flex items-center gap-1">
                      <Crosshair className="w-3.5 h-3.5" />
                      실전 투입 결전병기 ({deployedWeapons.length}종)
                    </span>
                    <span className="text-slate-500 font-normal">클릭하여 스펙 확인</span>
                  </div>

                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {deployedWeapons.map((weapon) => (
                      <div
                        key={weapon.id}
                        onClick={() => {
                          onSelectWeapon(weapon);
                          soundEngine.playSonarPing();
                        }}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/70 hover:bg-slate-800 text-xs text-slate-300 hover:text-amber-300 cursor-pointer border border-slate-800 transition-all group"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <FlagBadge country={weapon.country} size="sm" showName={false} />
                          <span className="truncate font-bold text-slate-200 group-hover:text-amber-300">
                            {weapon.koreanName}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400 shrink-0">
                          <span>{weapon.category.split(' ')[0]}</span>
                          <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 text-slate-500 group-hover:text-amber-400 transition-transform" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    onSelectBattle(currentBattle);
                    soundEngine.playClick();
                  }}
                  className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold font-mono text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 transition-all"
                >
                  <Maximize2 className="w-4 h-4" />
                  <span>전투 전황 상세 보고서 열기</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
