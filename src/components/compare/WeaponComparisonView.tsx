import React, { useState } from 'react';
import { Weapon } from '../../types/military';
import { WEAPONS_DATA } from '../../data';
import { WeaponVisual } from '../common/WeaponVisual';
import { FlagBadge } from '../common/FlagBadge';
import { RadarChart } from '../common/RadarChart';
import { Scale, X, ArrowLeftRight, Plus } from 'lucide-react';

interface WeaponComparisonViewProps {
  comparedWeapons: Weapon[];
  onRemoveWeapon: (weapon: Weapon) => void;
  onAddWeapon: (weapon: Weapon) => void;
  onSelectWeapon: (weapon: Weapon) => void;
  onZoomImage?: (weapon: Weapon) => void;
}

const SERIES_COLORS = [
  { color: '#f59e0b', fill: 'rgba(245, 158, 11, 0.2)' },
  { color: '#38bdf8', fill: 'rgba(56, 189, 248, 0.2)' },
  { color: '#a855f7', fill: 'rgba(168, 85, 247, 0.2)' },
];

export const WeaponComparisonView: React.FC<WeaponComparisonViewProps> = ({
  comparedWeapons,
  onRemoveWeapon,
  onAddWeapon,
  onSelectWeapon,
  onZoomImage,
}) => {
  const [selectedToAdd, setSelectedToAdd] = useState<string>('');

  const handleAdd = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    if (!id) return;
    const target = WEAPONS_DATA.find((w) => w.id === id);
    if (target && !comparedWeapons.some((w) => w.id === target.id)) {
      onAddWeapon(target);
    }
    setSelectedToAdd('');
  };

  const radarSeries = comparedWeapons.map((w, idx) => ({
    name: w.koreanName,
    scores: w.radarScores,
    color: SERIES_COLORS[idx % SERIES_COLORS.length].color,
    fillColor: SERIES_COLORS[idx % SERIES_COLORS.length].fill,
  }));

  const presetMatchups = [
    {
      title: '최후의 중전차 3파전',
      desc: '티거 II vs IS-2 vs M26 퍼싱',
      ids: ['tiger-2', 'is-2', 'm26-pershing'],
    },
    {
      title: '구축전차 vs 중형전차',
      desc: '야크트판터 vs T-34-85 vs M18 헬캣',
      ids: ['jagdpanther', 't-34-85', 'm18-hellcat'],
    },
    {
      title: '차세대 제트 vs 프로펠러',
      desc: 'Me 262 vs 머스탱 vs 스피트파이어',
      ids: ['me-262', 'p-51d-mustang', 'supermarine-spitfire'],
    },
    {
      title: '태평양 함재 전투기 삼총사',
      desc: 'F6F 헬캣 vs F4U 콜세어 vs 제로센',
      ids: ['f6f-hellcat', 'f4u-corsair', 'mitsubishi-a6m-zero'],
    },
    {
      title: '덴마크 해협의 결전',
      desc: '비스마르크 vs HMS 후드 vs 프린츠 오이겐',
      ids: ['bismarck', 'hms-hood', 'prinz-eugen'],
    },
    {
      title: '대양의 항공모함 삼국지',
      desc: '엔터프라이즈 vs 아카기 vs 일러스트리어스',
      ids: ['uss-enterprise-cv6', 'ijn-akagi', 'hms-illustrious'],
    },
  ];

  const loadPreset = (ids: string[]) => {
    const targets = ids.map((id) => WEAPONS_DATA.find((w) => w.id === id)).filter((w): w is Weapon => Boolean(w));
    comparedWeapons.forEach((w) => onRemoveWeapon(w));
    targets.forEach((w) => onAddWeapon(w));
  };

  // Find max scores across compared weapons for highlights
  const maxFirepower = Math.max(...comparedWeapons.map((w) => w.radarScores.firepower), 0);
  const maxMobility = Math.max(...comparedWeapons.map((w) => w.radarScores.mobility), 0);
  const maxArmor = Math.max(...comparedWeapons.map((w) => w.radarScores.armorProtection), 0);
  const maxProd = Math.max(...comparedWeapons.map((w) => w.radarScores.productionCost), 0);

  return (
    <div className="space-y-8">
      {/* Header & Matchup Presets */}
      <div className="military-panel rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold font-cinzel text-slate-100 flex items-center gap-2">
              <Scale className="w-6 h-6 text-amber-400" />
              결전병기 1:1 비교 분석기 (Comparison Matrix)
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              최대 3종의 결전병기를 나란히 배치하여 5축 전투력 레이더 차트 및 정밀 제원을 상호 비교합니다.
            </p>
          </div>

          {/* Add Dropdown */}
          <div className="flex items-center gap-2">
            <select
              value={selectedToAdd}
              onChange={handleAdd}
              disabled={comparedWeapons.length >= 3}
              className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500 font-mono disabled:opacity-50"
            >
              <option value="">+ 비교할 무기 추가 선택 ({comparedWeapons.length}/3)...</option>
              {WEAPONS_DATA.filter((w) => !comparedWeapons.some((cw) => cw.id === w.id)).map((w) => (
                <option key={w.id} value={w.id}>
                  [{w.country}] {w.koreanName} ({w.category})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Presets */}
        <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono text-slate-400 flex items-center gap-1 mr-1">
            <ArrowLeftRight className="w-3.5 h-3.5 text-amber-400" />
            추천 매치업:
          </span>
          {presetMatchups.map((pm, idx) => (
            <button
              key={idx}
              onClick={() => loadPreset(pm.ids)}
              className="px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-xs font-mono text-slate-300 hover:text-amber-300 border border-slate-700/80 transition-colors"
            >
              {pm.title} ({pm.desc})
            </button>
          ))}
        </div>
      </div>

      {comparedWeapons.length === 0 ? (
        <div className="text-center py-20 bg-slate-900/40 border border-dashed border-slate-800 rounded-2xl p-6">
          <Scale className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-300">비교함에 추가된 결전병기가 없습니다.</h3>
          <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
            카탈로그에서 "비교 추가" 버튼을 누르거나 상단의 "추천 매치업" 버튼을 클릭하여 스펙을 비교해보세요.
          </p>
          <button
            onClick={() => loadPreset(['tiger-1', 't-34-85', 'm4a3e8-sherman'])}
            className="mt-4 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs font-mono shadow-lg transition-all"
          >
            기본 3대 전차 매치업 불러오기 (Tiger vs T-34 vs Sherman)
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Radar Capability Matrix Card */}
          <div className="military-panel rounded-2xl p-6 flex flex-col items-center">
            <div className="flex items-center justify-between w-full mb-4">
              <h3 className="text-sm font-bold font-mono text-amber-400 flex items-center gap-2">
                <Scale className="w-4 h-4" />
                오버레이 종합 전투 능력치 비교 (Radar Capability Matrix)
              </h3>
              <span className="text-xs font-mono text-slate-400">
                {comparedWeapons.length}종 비교 중
              </span>
            </div>
            <RadarChart series={radarSeries} size={320} showLegend={true} showValues={false} />
          </div>

          {/* Side-by-Side Comparison Table */}
          <div className="overflow-x-auto pb-4">
            <div className="min-w-[750px] grid grid-cols-4 gap-4">
              {/* Header / Labels Column */}
              <div className="space-y-3 font-mono text-xs text-slate-400 pt-36">
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">국가 / 병과</div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">주무장 (Main Weapon)</div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">방호력 (Armor)</div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">최고 속도 (Speed)</div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">작전 반경 / 항속거리</div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">전투 중량 / 승무원</div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">총 생산 수량</div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">화력 / 기동 / 방호</div>
                <div className="p-3 bg-slate-900/60 rounded-xl border border-slate-800">핵심 전략 의의</div>
              </div>

              {/* Weapon Columns */}
              {comparedWeapons.map((weapon, idx) => {
                const isTopFire = weapon.radarScores.firepower === maxFirepower && comparedWeapons.length > 1;
                const isTopMobility = weapon.radarScores.mobility === maxMobility && comparedWeapons.length > 1;
                const isTopArmor = weapon.radarScores.armorProtection === maxArmor && comparedWeapons.length > 1;
                const isTopProd = weapon.radarScores.productionCost === maxProd && comparedWeapons.length > 1;

                return (
                  <div
                    key={weapon.id}
                    className="military-panel rounded-2xl p-4 flex flex-col justify-between border-t-4 transition-all"
                    style={{ borderTopColor: SERIES_COLORS[idx % SERIES_COLORS.length].color }}
                  >
                    {/* Top Weapon Card */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <FlagBadge country={weapon.country} size="sm" />
                        <button
                          onClick={() => onRemoveWeapon(weapon)}
                          className="p-1 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-800"
                          title="비교함에서 제거"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="cursor-pointer" onClick={() => onSelectWeapon(weapon)}>
                        <WeaponVisual
                          weapon={weapon}
                          aspectRatio="video"
                          showOverlay={false}
                          onZoom={onZoomImage}
                        />
                      </div>

                      <div>
                        <h4
                          onClick={() => onSelectWeapon(weapon)}
                          className="text-sm font-bold text-slate-100 hover:text-amber-300 cursor-pointer"
                        >
                          {weapon.koreanName}
                        </h4>
                        <p className="text-[11px] font-mono text-slate-400 truncate">{weapon.name}</p>
                      </div>

                      {/* Spec Rows */}
                      <div className="space-y-3 font-mono text-xs pt-2">
                        <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-slate-200">
                          {weapon.category}
                        </div>

                        <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-slate-200 truncate">
                          {weapon.spec.caliber || '-'}
                        </div>

                        <div className={`p-3 rounded-xl border font-bold ${
                          isTopArmor
                            ? 'bg-emerald-950/40 border-emerald-500/60 text-emerald-300'
                            : 'bg-slate-900/90 border-slate-800 text-slate-200'
                        } truncate`}>
                          {weapon.spec.armor || '-'}
                          {isTopArmor && <span className="ml-1 text-[10px] text-emerald-400 font-normal">[최고방호]</span>}
                        </div>

                        <div className={`p-3 rounded-xl border font-bold ${
                          isTopMobility
                            ? 'bg-sky-950/40 border-sky-500/60 text-sky-300'
                            : 'bg-slate-900/90 border-slate-800 text-slate-200'
                        }`}>
                          {weapon.spec.speed}
                          {isTopMobility && <span className="ml-1 text-[10px] text-sky-400 font-normal">[최고속]</span>}
                        </div>

                        <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-slate-200">
                          {weapon.spec.range}
                        </div>

                        <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-slate-200">
                          {weapon.spec.weight} ({weapon.spec.crew}명)
                        </div>

                        <div className={`p-3 rounded-xl border font-bold ${
                          isTopProd
                            ? 'bg-purple-950/40 border-purple-500/60 text-purple-300'
                            : 'bg-slate-900/90 border-slate-800 text-amber-400'
                        }`}>
                          {weapon.spec.productionCount}
                          {isTopProd && <span className="ml-1 text-[10px] text-purple-400 font-normal">[대량양산]</span>}
                        </div>

                        <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 flex justify-between text-[11px]">
                          <span className={`${isTopFire ? 'text-amber-300 font-bold' : 'text-amber-400'}`}>
                            화력 {weapon.radarScores.firepower}
                          </span>
                          <span className={`${isTopMobility ? 'text-sky-300 font-bold' : 'text-sky-400'}`}>
                            기동 {weapon.radarScores.mobility}
                          </span>
                          <span className={`${isTopArmor ? 'text-emerald-300 font-bold' : 'text-emerald-400'}`}>
                            방호 {weapon.radarScores.armorProtection}
                          </span>
                        </div>

                        <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-[11px] text-slate-300 font-sans leading-relaxed line-clamp-4">
                          {weapon.summary}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Placeholder Slot if less than 3 */}
              {comparedWeapons.length < 3 && (
                <div className="military-panel rounded-2xl p-6 border-dashed border-slate-800 flex flex-col items-center justify-center text-center">
                  <Plus className="w-8 h-8 text-slate-600 mb-2" />
                  <p className="text-xs font-mono text-slate-500">무기 추가 가능 ({comparedWeapons.length + 1}/3)</p>
                  <p className="text-[11px] text-slate-600 mt-1">상단 드롭다운에서 추가할 병기를 선택하세요.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
