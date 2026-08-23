import React, { useState } from 'react';
import { Battle, Weapon } from '../../types/military';
import { BATTLES_DATA, getWeaponsForBattle } from '../../data';
import { FlagBadge } from '../common/FlagBadge';
import {
  Compass,
  Calendar,
  Crosshair,
  Maximize2,
  ChevronRight,
  Shield,
  Play,
  Pause,
  RotateCcw,
} from 'lucide-react';
import { soundEngine } from '../../utils/sound';

interface TacticalMapViewProps {
  onSelectBattle: (battle: Battle) => void;
  onSelectWeapon: (weapon: Weapon) => void;
}

export const TacticalMapView: React.FC<TacticalMapViewProps> = ({
  onSelectBattle,
  onSelectWeapon,
}) => {
  const [activeTheater, setActiveTheater] = useState<'european' | 'pacific'>('european');
  const [selectedYear, setSelectedYear] = useState<number>(1944);
  const [selectedBattleId, setSelectedBattleId] = useState<string>('normandy');
  const [isPlayingTimeline, setIsPlayingTimeline] = useState<boolean>(false);

  const theaterBattles = BATTLES_DATA.filter((b) => b.theaterId === activeTheater);
  const activeBattle =
    BATTLES_DATA.find((b) => b.id === selectedBattleId) ||
    theaterBattles[0] ||
    BATTLES_DATA[0];

  const deployedWeapons = getWeaponsForBattle(activeBattle);

  // Auto playback timeline
  React.useEffect(() => {
    let interval: any;
    if (isPlayingTimeline) {
      interval = setInterval(() => {
        setSelectedYear((prev) => {
          if (prev >= 1945) {
            setIsPlayingTimeline(false);
            return 1945;
          }
          const next = prev + 1;
          soundEngine.playTacticalBlip(800 + (next - 1939) * 100, 0.03);
          return next;
        });
      }, 1800);
    }
    return () => clearInterval(interval);
  }, [isPlayingTimeline]);

  const handleSelectPin = (battle: Battle) => {
    setSelectedBattleId(battle.id);
    setSelectedYear(battle.year);
    soundEngine.playSonarPing();
  };

  // Strategic Frontline descriptions by year
  const frontStatusByYear: Record<
    number,
    { title: string; desc: string; axisControl: string; alliedMomentum: string }
  > = {
    1939: {
      title: '1939년: 대전의 발발과 폴란드 전격전',
      desc: '독일군의 전격전으로 폴란드가 전격 함락되고 영국과 프랑스가 대독 선전포고를 감행함.',
      axisControl: '폴란드, 체코, 오스트리아',
      alliedMomentum: '서부전선 가짜전쟁(Phoney War) 상태',
    },
    1940: {
      title: '1940년: 프랑스 함락과 영국 본토 항공전',
      desc: '아르덴 숲을 돌파한 독일군이 프랑스를 6주 만에 항복시키고 영국 상공에서 사상 최대의 항공전 개막.',
      axisControl: '프랑스, 벨기에, 네덜란드, 노르웨이',
      alliedMomentum: '영국 공군의 본토 사수 성공',
    },
    1941: {
      title: '1941년: 바르바로사 작전 & 진주만 공습',
      desc: '독소전쟁 개막으로 300만 독일군이 소련을 침공하고, 일본의 진주만 기습으로 미국이 전면 참전.',
      axisControl: '유럽 대륙 80% 장악 & 서태평양/동남아 석권',
      alliedMomentum: '모스크바 방어 성공 & 미국의 총력전 태세 돌입',
    },
    1942: {
      title: '1942년: 대전의 절대적 전환점 (스탈린그라드 & 미드웨이)',
      desc: '태평양에서는 미드웨이 해전으로 일본 항모 4척 격침, 동부전선에서는 스탈린그라드 혈전으로 독일 제6군 포위.',
      axisControl: '스탈린그라드 볼가강선 & 솔로몬 제도',
      alliedMomentum: '연합군의 전략적 공세 전환 시작',
    },
    1943: {
      title: '1943년: 쿠르스크 대전차전 & 연합군 북아프리카/이탈리아 진격',
      desc: '사상 최대의 기갑전인 쿠르스크 전투에서 소련군이 승리하며 독일의 공세 능력이 영구 소멸됨.',
      axisControl: '동부전선 드네프르강 방어선 & 서유럽 대서양 방벽',
      alliedMomentum: '이탈리아 본토 상륙 & 소련군의 대반격',
    },
    1944: {
      title: '1944년: D-Day 노르망디 상륙 & 레이테만 해전',
      desc: '연합군의 노르망디 상륙작전과 소련의 바그라티온 작전으로 독일이 양면 포위되고, 필리핀 레이테만에서 일본 함대 궤멸.',
      axisControl: '독일 본토 방어선 & 일본 본토 방어선 축소',
      alliedMomentum: '프랑스 전역 해방 & 서태평양 제해권 장악',
    },
    1945: {
      title: '1945년: 베를린 함락 & 태평양 종전 (V-E / V-J Day)',
      desc: '소련군의 베를린 함락과 히틀러의 자살로 유럽전 종결, 오키나와 제압 및 원폭 투하로 2차 세계대전 완전 종막.',
      axisControl: '무조건 항복 및 제국 소멸',
      alliedMomentum: '완전한 연합군 승리와 전후 평화 체제 성립',
    },
  };

  const currentYearInfo = frontStatusByYear[selectedYear] || frontStatusByYear[1944];

  return (
    <div className="space-y-6">
      {/* Top Controls: Theater Select & Year Scrubber */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setActiveTheater('european');
                setSelectedBattleId('normandy');
                soundEngine.playClick();
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                activeTheater === 'european'
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>⚔️ 유럽 전선 전술도</span>
            </button>
            <button
              onClick={() => {
                setActiveTheater('pacific');
                setSelectedBattleId('midway');
                soundEngine.playClick();
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-2 ${
                activeTheater === 'pacific'
                  ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-600/30'
                  : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
              }`}
            >
              <span>🌊 태평양 전선 전술도</span>
            </button>
          </div>

          {/* Timeline Playback Controls */}
          <div className="flex items-center gap-3 bg-slate-950/70 px-4 py-2 rounded-xl border border-slate-800">
            <button
              onClick={() => {
                setIsPlayingTimeline(!isPlayingTimeline);
                soundEngine.playClick();
              }}
              className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 hover:bg-amber-500/30 transition-colors"
              title={isPlayingTimeline ? '타임라인 일시정지' : '타임라인 자동 재생'}
            >
              {isPlayingTimeline ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={() => {
                setSelectedYear(1939);
                setIsPlayingTimeline(false);
                soundEngine.playClick();
              }}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-200 transition-colors"
              title="1939년으로 초기화"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-amber-400 font-bold px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">
              {selectedYear}년
            </span>
          </div>
        </div>

        {/* Year Slider */}
        <div className="mt-4 pt-3 border-t border-slate-800/80">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span>전황 타임랩스 연도 선택:</span>
            <span className="text-slate-200 font-bold">{currentYearInfo.title}</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {[1939, 1940, 1941, 1942, 1943, 1944, 1945].map((year) => {
              const isSelected = selectedYear === year;
              return (
                <button
                  key={year}
                  onClick={() => {
                    setSelectedYear(year);
                    soundEngine.playTacticalBlip(700 + (year - 1939) * 80, 0.03);
                  }}
                  className={`py-2 px-1 rounded-xl text-xs font-mono font-bold transition-all ${
                    isSelected
                      ? 'bg-amber-500 text-slate-950 shadow-md scale-105'
                      : 'bg-slate-950 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800/60'
                  }`}
                >
                  {year}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Map Viewport & Tactical Intelligence Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 7 Cols: Interactive SVG Map */}
        <div className="lg:col-span-7 space-y-3">
          <div className="relative aspect-[16/10] sm:aspect-[16/10] bg-[#070b10] border border-slate-700/80 rounded-2xl overflow-hidden shadow-2xl p-4 flex flex-col justify-between select-none">
            {/* Tactical Grid Background */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: `linear-gradient(to right, #0ea5e9 1px, transparent 1px), linear-gradient(to bottom, #0ea5e9 1px, transparent 1px)`,
                backgroundSize: '32px 32px',
              }}
            />

            {/* Radar Circular Sweep Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] border border-sky-500/15 rounded-full pointer-events-none animate-pulse" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] border border-sky-500/10 rounded-full pointer-events-none" />

            {/* Map Header Overlay */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-400 animate-spin-slow" />
                <span className="text-[11px] font-mono text-slate-300 font-bold uppercase tracking-wider">
                  {activeTheater === 'european'
                    ? '유럽-대서양-지중해 전구 작전도'
                    : '태평양-아시아 도서 전구 작전도'}
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900/90 text-sky-400 border border-sky-500/30">
                GRID COORDINATES // ACTIVE
              </span>
            </div>

            {/* Strategic Battle Pin Markers */}
            <div className="relative z-20 w-full h-full my-auto">
              {theaterBattles.map((battle) => {
                const coords = battle.mapCoordinates || { x: 50, y: 50 };
                const isSelected = battle.id === activeBattle.id;
                const isCurrentYear = battle.year === selectedYear;
                const isPastOrPresent = battle.year <= selectedYear;

                return (
                  <div
                    key={battle.id}
                    style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                    onClick={() => handleSelectPin(battle)}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300 group ${
                      !isPastOrPresent ? 'opacity-30 hover:opacity-80' : 'opacity-100'
                    }`}
                  >
                    {/* Pin Pulse Glow */}
                    {isSelected && (
                      <span className="absolute -inset-2 rounded-full bg-amber-400/30 animate-ping" />
                    )}

                    <div
                      className={`relative flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-mono font-bold shadow-lg transition-all ${
                        isSelected
                          ? 'bg-amber-500 text-slate-950 border-amber-300 scale-110 shadow-amber-500/30 z-30'
                          : isCurrentYear
                          ? 'bg-blue-600 text-white border-blue-400 animate-bounce z-20'
                          : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-amber-400/80 hover:bg-slate-800'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isSelected ? 'bg-slate-950' : isCurrentYear ? 'bg-amber-300' : 'bg-sky-400'
                        }`}
                      />
                      <span className="truncate max-w-[100px] sm:max-w-[130px]">
                        {battle.koreanName.split(' ')[0]}
                      </span>
                    </div>

                    {/* Hover Tooltip Box */}
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-48 p-2.5 rounded-xl bg-slate-950/95 border border-slate-700 text-left shadow-2xl pointer-events-none z-40 text-xs">
                      <div className="font-bold text-amber-300 truncate">{battle.koreanName}</div>
                      <div className="text-[10px] text-slate-400 font-mono mt-0.5">{battle.dateRange}</div>
                      <div className="text-[10px] text-slate-300 mt-1 line-clamp-2">{battle.significance}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map Bottom Legend HUD */}
            <div className="relative z-10 flex items-center justify-between pt-2 border-t border-slate-800/80 text-[10px] font-mono text-slate-400">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  선택된 전장
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  해당 연도 결전
                </span>
              </div>
              <div>마커를 클릭하여 전황 브리핑 확인</div>
            </div>
          </div>

          {/* Current Year Frontline Situation Summary Card */}
          <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 text-xs">
            <div className="flex items-center gap-2 text-amber-400 font-mono font-bold mb-1.5">
              <Shield className="w-4 h-4" />
              <span>{selectedYear}년 전황 및 전선 판도 요약</span>
            </div>
            <p className="text-slate-300 leading-relaxed">{currentYearInfo.desc}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3 pt-2.5 border-t border-slate-800/80 text-[11px] font-mono">
              <div className="bg-slate-950/60 p-2 rounded-lg border border-red-900/30 text-red-300">
                <strong>추축군(Axis) 판도:</strong> {currentYearInfo.axisControl}
              </div>
              <div className="bg-slate-950/60 p-2 rounded-lg border border-blue-900/30 text-blue-300">
                <strong>연합군(Allies) 공세:</strong> {currentYearInfo.alliedMomentum}
              </div>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Selected Battle Tactical Intelligence Panel */}
        <div className="lg:col-span-5 space-y-4">
          <div className="military-panel rounded-2xl p-5 sm:p-6 space-y-5 sticky top-20">
            {/* Header */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-mono font-bold">
                  {activeBattle.theaterId === 'european' ? '유럽 전선' : '태평양 전선'} • {activeBattle.year}년
                </span>
                <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  {activeBattle.dateRange}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-100">{activeBattle.koreanName}</h3>
              <div className="text-xs text-slate-400 font-mono">{activeBattle.name}</div>
            </div>

            {/* Participants */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="text-blue-400 font-bold">연합군:</span>
                {activeBattle.participants.allies.map((c) => (
                  <FlagBadge key={c} country={c} size="sm" showName={false} />
                ))}
              </div>
              <span className="text-slate-600 font-bold">VS</span>
              <div className="flex items-center gap-1.5">
                <span className="text-red-400 font-bold">추축군:</span>
                {activeBattle.participants.axis.map((c) => (
                  <FlagBadge key={c} country={c} size="sm" showName={false} />
                ))}
              </div>
            </div>

            {/* Strategic Significance */}
            <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 text-xs text-slate-300 leading-relaxed">
              <strong className="text-amber-400 block mb-1 font-mono">전략적 의의 및 전과:</strong>
              {activeBattle.significance}
            </div>

            {/* Deployed Weapons List */}
            <div>
              <div className="text-xs font-mono text-amber-400 font-bold mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1">
                  <Crosshair className="w-3.5 h-3.5" />
                  실전 투입 결전병기 ({deployedWeapons.length}종)
                </span>
                <span className="text-slate-500 font-normal">클릭하여 스펙 확인</span>
              </div>

              <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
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

            {/* Open Full Report Modal */}
            <button
              onClick={() => {
                onSelectBattle(activeBattle);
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
  );
};
